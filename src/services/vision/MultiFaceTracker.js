/**
 * MultiFaceTracker
 * 
 * Manages spatial identity, centroid matching, presence hysteresis (2.5s spawn buffer),
 * coordinate smoothing, and browser performance safeguards for multi-person tracking.
 */

export const PERSON_PALETTES = [
    {
        id: 'palette-violet',
        name: 'Violet',
        stops: ['#a855f7', '#7c3aed', '#6366f1'],
        iris: '#7c3aed',
        glow: 'rgba(168, 85, 247, 0.6)'
    },
    {
        id: 'palette-magenta',
        name: 'Magenta',
        stops: ['#fb7185', '#E70084', '#e11d48'],
        iris: '#E70084',
        glow: 'rgba(231, 0, 132, 0.6)'
    },
    {
        id: 'palette-mint',
        name: 'Mint',
        stops: ['#34d399', '#09FF88', '#059669'],
        iris: '#09FF88',
        glow: 'rgba(9, 255, 136, 0.6)'
    },
    {
        id: 'palette-amber',
        name: 'Amber',
        stops: ['#fbbf24', '#f59e0b', '#d97706'],
        iris: '#f59e0b',
        glow: 'rgba(245, 158, 11, 0.6)'
    }
];

export class MultiFaceTracker {
    constructor(options = {}) {
        this.enabled = options.enabled !== undefined ? options.enabled : true;
        this.spawnDelayMs = options.spawnDelayMs || 2500; // 2.5s visibility required to spawn
        this.despawnDelayMs = options.despawnDelayMs || 2000; // 2s before track removal
        this.minFaceArea = options.minFaceArea || 0.025; // Filter faces < 2.5% of frame
        this.maxMatchDistance = options.maxMatchDistance || 0.35; // Max normalized distance for same person
        this.maxFaces = options.maxFaces || 4;

        this.tracks = new Map(); // trackId -> TrackObject
        this.nextTrackIndex = 0;

        // Dynamic Performance Limiter
        this.latencyHistory = [];
        this.maxLatencyHistory = 30;
        this.effectiveMaxFaces = this.maxFaces;
        this.isThrottled = false;
    }

    /**
     * Enable or disable multi-person tracking and spawning dynamically
     * @param {boolean} enabled 
     */
    setEnabled(enabled) {
        this.enabled = Boolean(enabled);
        if (!this.enabled && this.tracks.size > 0) {
            this.tracks.clear();
        }
    }

    /**
     * Measure frame compute latency and dynamically adjust limits if browser struggles
     * @param {number} frameDurationMs - Time taken for vision inference + analysis
     */
    recordPerformance(frameDurationMs) {
        this.latencyHistory.push(frameDurationMs);
        if (this.latencyHistory.length > this.maxLatencyHistory) {
            this.latencyHistory.shift();
        }

        const avgLatency = this.latencyHistory.reduce((a, b) => a + b, 0) / this.latencyHistory.length;

        // If average frame time exceeds thresholds, throttle active tracking
        if (avgLatency >= 45 && this.effectiveMaxFaces > 1) {
            this.effectiveMaxFaces = 1;
            this.isThrottled = true;
            console.warn(`[MultiFaceTracker] Critical frame compute latency (${avgLatency.toFixed(1)}ms). Dynamically capping to 1 face.`);
        } else if (avgLatency >= 30 && this.effectiveMaxFaces > 2) {
            this.effectiveMaxFaces = 2;
            this.isThrottled = true;
            console.warn(`[MultiFaceTracker] High frame compute latency (${avgLatency.toFixed(1)}ms). Dynamically capping to 2 faces.`);
        } else if (avgLatency <= 18 && this.effectiveMaxFaces < this.maxFaces) {
            // Recover when performance stabilizes
            this.effectiveMaxFaces = this.maxFaces;
            this.isThrottled = false;
        }
    }

    /**
     * Compute bounding box, centroid, and area for landmarks
     * @param {Array} landmarks - 478 MediaPipe points
     * @returns {{ cx: number, cy: number, width: number, height: number, area: number }}
     */
    computeFaceMetrics(landmarks) {
        let minX = 1, minY = 1, maxX = 0, maxY = 0;
        for (let i = 0; i < landmarks.length; i++) {
            const p = landmarks[i];
            if (p.x < minX) minX = p.x;
            if (p.x > maxX) maxX = p.x;
            if (p.y < minY) minY = p.y;
            if (p.y > maxY) maxY = p.y;
        }

        const width = maxX - minX;
        const height = maxY - minY;
        const cx = minX + width / 2;
        const cy = minY + height / 2;
        const area = width * height;

        return { cx, cy, width, height, area };
    }

    /**
     * Process multi-face landmarks detected in a frame
     * @param {Object} detectionResult - MediaPipe detectForVideo result
     * @param {number} timestamp - Current timestamp in ms
     * @returns {Array} List of active, rendered tracked people
     */
    update(detectionResult, timestamp = Date.now()) {
        if (!this.enabled) {
            if (this.tracks.size > 0) this.tracks.clear();
            return [];
        }

        const rawLandmarks = detectionResult?.faceLandmarks || [];
        const rawBlendshapes = detectionResult?.faceBlendshapes || [];
        const rawMatrices = detectionResult?.facialTransformationMatrix || [];

        // 1. Extract valid faces meeting area threshold
        const detections = [];
        for (let i = 0; i < rawLandmarks.length && i < this.effectiveMaxFaces; i++) {
            const landmarks = rawLandmarks[i];
            const metrics = this.computeFaceMetrics(landmarks);
            if (metrics.area >= this.minFaceArea) {
                detections.push({
                    landmarks,
                    blendshapes: rawBlendshapes[i],
                    matrix: rawMatrices[i],
                    metrics
                });
            }
        }

        // 2. Match detections to existing tracks using Euclidean distance
        const unmatchedTracks = new Set(this.tracks.keys());
        const unmatchedDetections = new Set(detections.map((_, idx) => idx));

        // Greedy closest-distance matching
        for (const [trackId, track] of this.tracks.entries()) {
            let closestDist = Infinity;
            let closestDetIdx = -1;

            for (const detIdx of unmatchedDetections) {
                const det = detections[detIdx];
                const dx = det.metrics.cx - track.cx;
                const dy = det.metrics.cy - track.cy;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < closestDist && dist <= this.maxMatchDistance) {
                    closestDist = dist;
                    closestDetIdx = detIdx;
                }
            }

            if (closestDetIdx !== -1) {
                // Update matched track
                const det = detections[closestDetIdx];
                track.lastSeen = timestamp;
                track.cx = det.metrics.cx;
                track.cy = det.metrics.cy;
                track.width = det.metrics.width;
                track.height = det.metrics.height;
                track.landmarks = det.landmarks;
                track.blendshapes = det.blendshapes;
                track.matrix = det.matrix;

                // Smooth coordinates with high inertia
                const posAlpha = 0.12; 
                track.smoothedX += (det.metrics.cx - track.smoothedX) * posAlpha;
                track.smoothedY += (det.metrics.cy - track.smoothedY) * posAlpha;

                unmatchedTracks.delete(trackId);
                unmatchedDetections.delete(closestDetIdx);
            }
        }

        // 3. Create new track candidates for unmatched detections
        for (const detIdx of unmatchedDetections) {
            const det = detections[detIdx];
            const trackId = `person_${this.nextTrackIndex++}`;
            const paletteIndex = this.tracks.size % PERSON_PALETTES.length;

            this.tracks.set(trackId, {
                id: trackId,
                firstSeen: timestamp,
                lastSeen: timestamp,
                cx: det.metrics.cx,
                cy: det.metrics.cy,
                smoothedX: det.metrics.cx,
                smoothedY: det.metrics.cy,
                repulseX: 0,
                repulseY: 0,
                width: det.metrics.width,
                height: det.metrics.height,
                smoothedScale: 1.0, // Defaults to 1.0 baseline
                slotIndex: null,
                landmarks: det.landmarks,
                blendshapes: det.blendshapes,
                matrix: det.matrix,
                palette: PERSON_PALETTES[paletteIndex],
                opacity: 0
            });
        }

        // 4. Relative Depth Scale Calculation (Closest person sets 1.0 baseline)
        const allTrackList = Array.from(this.tracks.values());
        const maxDetectedWidth = Math.max(...allTrackList.map(t => t.width || 0.2), 0.01);

        for (const track of allTrackList) {
            // Relative scale: ratio of this person's face width to the closest person's face width
            // Clamped between 0.72 and 1.0. For the closest person (or single user), this is exactly 1.0!
            const targetRelativeScale = Math.max(0.72, Math.min(1.0, (track.width || maxDetectedWidth) / maxDetectedWidth));
            // Ultra-slow adaptation (0.02) so size changes are slow, subtle, and never abrupt
            track.smoothedScale += (targetRelativeScale - track.smoothedScale) * 0.02;
        }

        // 4. Collision Prevention Pass
        this.resolveCollisions();

        // 5. Update lifecycle states (Pending, Active, Despawning, Pruning)
        const activePeople = [];

        for (const [trackId, track] of this.tracks.entries()) {
            const presenceDuration = timestamp - track.firstSeen;
            const timeSinceSeen = timestamp - track.lastSeen;

            if (timeSinceSeen > this.despawnDelayMs) {
                // Remove expired track
                this.tracks.delete(trackId);
                continue;
            }

            // Presence threshold check: must be seen continuously for spawnDelayMs
            const isSpawned = presenceDuration >= this.spawnDelayMs;

            if (isSpawned) {
                // Calculate fade in / fade out opacity
                if (timeSinceSeen > 0) {
                    // Fading out during departure hysteresis
                    track.opacity = Math.max(0, 1 - (timeSinceSeen / this.despawnDelayMs));
                } else {
                    // Smoothly fade in
                    track.opacity = Math.min(1, track.opacity + 0.05);
                }

                activePeople.push(track);
            }
        }

        // 6. Stage Slot Allocation with Swap Deadband Hysteresis
        // Eyes remain still at their allocated stage slots until audience spawns, despawns, or clearly crosses.
        const count = activePeople.length;

        // Sort people left-to-right based on mirrored webcam coordinate: (1 - smoothedX)
        // Apply a deadband threshold so micro-movements do not swap slots
        const sortedByPosition = [...activePeople].sort((a, b) => {
            const posA = 1 - a.smoothedX;
            const posB = 1 - b.smoothedX;

            // If tracks already had assigned slots, require a clear 0.10 distance separation to swap
            if (a.slotIndex !== null && b.slotIndex !== null && a.slotIndex !== b.slotIndex) {
                const diff = posA - posB;
                const deadband = 0.10;
                if (a.slotIndex < b.slotIndex) {
                    return diff > deadband ? 1 : -1;
                } else {
                    return diff < -deadband ? -1 : 1;
                }
            }
            return posA - posB;
        });

        // Assign discrete slots based on count with generous zero-overlap separation
        sortedByPosition.forEach((track, slotIndex) => {
            let slotX = 0.5;
            let slotY = 0.5;

            if (count === 1) {
                // Single person: center stage
                slotX = 0.5;
                slotY = 0.5;
            } else if (count === 2) {
                // Two people: generous non-overlapping left (24%) and right (76%) stage
                slotX = slotIndex === 0 ? 0.24 : 0.76;
                slotY = 0.5;
            } else if (count === 3) {
                // Three people: spacious left (18%), center (50%), right (82%)
                if (slotIndex === 0) { slotX = 0.18; slotY = 0.50; }
                else if (slotIndex === 1) { slotX = 0.50; slotY = 0.48; }
                else { slotX = 0.82; slotY = 0.50; }
            } else if (count >= 4) {
                // Four people: balanced non-overlapping distribution
                const slots = [
                    { x: 0.14, y: 0.50 },
                    { x: 0.38, y: 0.48 },
                    { x: 0.62, y: 0.48 },
                    { x: 0.86, y: 0.50 }
                ];
                const slot = slots[Math.min(slotIndex, slots.length - 1)];
                slotX = slot.x;
                slotY = slot.y;
            }

            track.slotX = slotX;
            track.slotY = slotY;
            track.slotIndex = slotIndex;
        });

        // 7. Depth Hierarchy (Foreground vs Background)
        const sortedByDepth = [...activePeople].sort((a, b) => b.smoothedScale - a.smoothedScale);

        // Crowd scale damping: single person = 1.0 (full size), multiple people adapt scale subtly
        const countScaleMultiplier = count <= 1 ? 1.0 : (count === 2 ? 0.75 : (count === 3 ? 0.58 : 0.46));

        return activePeople.map((track) => {
            const depthRank = sortedByDepth.indexOf(track);
            const isForemost = depthRank === 0;
            const depthFactor = Math.max(0.78, 1.0 - (depthRank * 0.10));

            return {
                id: track.id,
                x: track.slotX,
                y: track.slotY,
                slotX: track.slotX,
                slotY: track.slotY,
                slotIndex: track.slotIndex,
                scale: track.smoothedScale * countScaleMultiplier * depthFactor,
                rawScale: track.smoothedScale,
                depthRank,
                isForeground: isForemost,
                depthFactor,
                palette: track.palette,
                opacity: track.opacity,
                landmarks: track.landmarks,
                blendshapes: track.blendshapes,
                matrix: track.matrix,
                isMainUser: track.id === 'person_0' || isForemost
            };
        });
    }

    /**
     * Overlap Prevention / Soft Spring Repulsion
     * Repels eyes that get too close to guarantee non-overlapping layout
     */
    resolveCollisions() {
        const trackList = Array.from(this.tracks.values());
        if (trackList.length < 2) {
            trackList.forEach(t => {
                t.repulseX = (t.repulseX || 0) * 0.85;
                t.repulseY = (t.repulseY || 0) * 0.85;
            });
            return;
        }

        // Base minimum clearance in normalized coordinates (~22% screen width)
        const baseClearance = 0.22;

        for (let i = 0; i < trackList.length; i++) {
            for (let j = i + 1; j < trackList.length; j++) {
                const t1 = trackList[i];
                const t2 = trackList[j];

                const p1x = t1.smoothedX + (t1.repulseX || 0);
                const p1y = t1.smoothedY + (t1.repulseY || 0);
                const p2x = t2.smoothedX + (t2.repulseX || 0);
                const p2y = t2.smoothedY + (t2.repulseY || 0);

                let dx = p1x - p2x;
                let dy = p1y - p2y;
                let dist = Math.sqrt(dx * dx + dy * dy);

                const requiredClearance = baseClearance * ((t1.smoothedScale + t2.smoothedScale) / 2);

                if (dist < requiredClearance) {
                    if (dist === 0) {
                        dx = 0.01;
                        dy = 0.01;
                        dist = 0.014;
                    }

                    // Calculate overlap delta
                    const overlap = (requiredClearance - dist) / 2;
                    const nx = dx / dist;
                    const ny = dy / dist;

                    // Elastic repulsion spring
                    const springK = 0.15;
                    t1.repulseX = (t1.repulseX || 0) + nx * overlap * springK;
                    t1.repulseY = (t1.repulseY || 0) + ny * overlap * springK;
                    t2.repulseX = (t2.repulseX || 0) - nx * overlap * springK;
                    t2.repulseY = (t2.repulseY || 0) - ny * overlap * springK;
                } else {
                    // Smoothly decay repulsion when clearance is restored
                    t1.repulseX = (t1.repulseX || 0) * 0.9;
                    t1.repulseY = (t1.repulseY || 0) * 0.9;
                    t2.repulseX = (t2.repulseX || 0) * 0.9;
                    t2.repulseY = (t2.repulseY || 0) * 0.9;
                }
            }
        }
    }

    /**
     * Clear all active tracks
     */
    reset() {
        this.tracks.clear();
        this.nextTrackIndex = 0;
    }
}
