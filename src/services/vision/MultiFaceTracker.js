import {
    computeExtendedFaceSignature,
    compareExtendedSignatures,
    updateAverageSignature
} from './faceSignature.js';

/**
 * MultiFaceTracker
 * 
 * Manages spatial identity, centroid matching, presence hysteresis (2.5s spawn buffer),
 * coordinate smoothing, palette leasing, 3D geometric face re-identification,
 * ghost memory (60s retention), and browser performance safeguards for multi-person tracking.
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

/**
 * Extract a 5-dimensional scale- and pose-invariant 3D facial geometry signature
 * @param {Array} landmarks - 478 MediaPipe landmark points
 * @param {Object} metrics - Face bounding metrics
 * @returns {number[]} Normalized facial proportion vector
 */
export function computeFaceSignature(landmarks, metrics) {
    if (!landmarks || landmarks.length < 10) {
        const aspect = (metrics && metrics.width > 0) ? (metrics.height / metrics.width) : 1.0;
        return [aspect, 0.5, 0.5, 0.5, 0.5];
    }

    const getPt = (idx) => landmarks[idx] || landmarks[0];
    const dist3D = (i1, i2) => {
        const p1 = getPt(i1);
        const p2 = getPt(i2);
        const dx = (p1.x - p2.x);
        const dy = (p1.y - p2.y);
        const dz = ((p1.z || 0) - (p2.z || 0));
        return Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.001;
    };

    // Face height: Top forehead (10) to chin (152)
    const faceHeight = dist3D(10, 152);
    // Face width: Left jaw/cheek contour (234) to right jaw/cheek contour (454)
    const faceWidth = dist3D(234, 454);

    if (faceHeight <= 0.001 || faceWidth <= 0.001) {
        return [1.0, 0.5, 0.5, 0.5, 0.5];
    }

    // 1. Inter-pupillary distance / face height (iris landmarks 468, 473 or eye corners 33, 263)
    const pupilDist = landmarks.length >= 474 ? dist3D(468, 473) : dist3D(33, 263);
    const r1 = pupilDist / faceHeight;

    // 2. Nose length / face width (glabella 168 to nose tip 1)
    const noseLength = dist3D(168, 1);
    const r2 = noseLength / faceWidth;

    // 3. Nose width / inter-pupillary distance (nostril left 98 to nostril right 327)
    const noseWidth = dist3D(98, 327);
    const r3 = noseWidth / (pupilDist || 0.001);

    // 4. Upper face (forehead to nose tip) / lower face (nose tip to chin)
    const upperFace = dist3D(10, 1);
    const lowerFace = dist3D(1, 152);
    const r4 = upperFace / (lowerFace || 0.001);

    // 5. Face aspect ratio (height / width)
    const r5 = faceHeight / faceWidth;

    return [r1, r2, r3, r4, r5];
}

/**
 * Compute cosine similarity between two facial proportion signatures
 * @param {number[]} sigA 
 * @param {number[]} sigB 
 * @returns {number} Cosine similarity between 0.0 and 1.0
 */
export function computeSignatureSimilarity(sigA, sigB) {
    if (!sigA || !sigB || sigA.length !== sigB.length) return 0;
    let dot = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < sigA.length; i++) {
        dot += sigA[i] * sigB[i];
        normA += sigA[i] * sigA[i];
        normB += sigB[i] * sigB[i];
    }
    if (normA <= 0 || normB <= 0) return 0;
    const sim = dot / (Math.sqrt(normA) * Math.sqrt(normB));
    return Math.max(0, Math.min(1, sim));
}

export class MultiFaceTracker {
    constructor(options = {}) {
        this.enabled = options.enabled !== undefined ? options.enabled : true;
        this.enableReIdentification = options.enableReIdentification !== undefined ? options.enableReIdentification : true;
        this.spawnDelayMs = options.spawnDelayMs || 2500; // 2.5s visibility required to spawn
        this.despawnDelayMs = options.despawnDelayMs || 2000; // 2s before track removal from active map
        this.ghostTtlMs = options.ghostTtlMs || 60000; // 60s ghost memory for person re-identification
        this.minFaceArea = options.minFaceArea || 0.025; // Filter faces < 2.5% of frame
        this.maxMatchDistance = options.maxMatchDistance || 0.35; // Max normalized distance for same person
        this.maxFaces = options.maxFaces || 4;
        this.onPersonChange = options.onPersonChange || null;

        this.tracks = new Map(); // trackId -> TrackObject
        this.ghostTracks = new Map(); // trackId -> GhostTrackObject (re-ID memory)
        this.nextTrackIndex = 0;
        this.previousMainPersonId = null;
        this.spawnedTrackIds = new Set(); // tracks that have triggered a spawn event

        // Dynamic Performance Limiter
        this.latencyHistory = [];
        this.maxLatencyHistory = 30;
        this.effectiveMaxFaces = this.maxFaces;
        this.isThrottled = false;
    }

    /**
     * Get all active and recently departed (ghost) people
     * @returns {Array} Array of person identity records
     */
    getKnownPeople() {
        const active = Array.from(this.tracks.values()).map(t => ({
            id: t.id,
            status: 'active',
            palette: t.palette,
            signature: t.signature,
            lastSeen: t.lastSeen
        }));
        const ghosts = Array.from(this.ghostTracks.values()).map(g => ({
            id: g.id,
            status: 'ghost',
            palette: g.palette,
            signature: g.signature,
            despawnTimestamp: g.despawnTimestamp
        }));
        return [...active, ...ghosts];
    }

    /**
     * Get all currently archived ghost tracks (within 60s retention)
     * @returns {Array}
     */
    getGhostTracks() {
        return Array.from(this.ghostTracks.values());
    }

    /**
     * Explicitly forget a person's identity and remove from ghost memory
     * @param {string} trackId 
     */
    forgetPerson(trackId) {
        let removed = false;
        if (this.tracks.has(trackId)) {
            this.tracks.delete(trackId);
            this.spawnedTrackIds.delete(trackId);
            removed = true;
        }
        if (this.ghostTracks.has(trackId)) {
            this.ghostTracks.delete(trackId);
            removed = true;
        }
        return removed;
    }

    /**
     * Clear all ghost memory
     */
    clearGhostMemory() {
        this.ghostTracks.clear();
    }

    /**
     * Dispatch person lifecycle events
     * @private
     */
    emitEvent(type, person, extra = {}) {
        if (typeof this.onPersonChange === 'function') {
            try {
                this.onPersonChange({
                    type,
                    person,
                    timestamp: Date.now(),
                    ...extra
                });
            } catch (err) {
                console.error('[MultiFaceTracker] Error in onPersonChange callback:', err);
            }
        }
    }

    /**
     * Enable or disable multi-person tracking and spawning dynamically
     * @param {boolean} enabled 
     */
    setEnabled(enabled) {
        this.enabled = Boolean(enabled);
        if (!this.enabled) {
            this.tracks.clear();
            this.ghostTracks.clear();
            this.spawnedTrackIds.clear();
            this.previousMainPersonId = null;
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
     * Lease a distinct palette from the pool that is not currently in use by any active track
     * @returns {Object} Palette object
     */
    leasePalette() {
        const activePaletteIds = new Set(
            Array.from(this.tracks.values()).map(t => t.palette?.id).filter(Boolean)
        );

        // Find available palettes not held by any active track
        const availablePalettes = PERSON_PALETTES.filter(p => !activePaletteIds.has(p.id));

        if (availablePalettes.length > 0) {
            // Prefer palettes that are also not held by recent ghost tracks
            const ghostPaletteIds = new Set(
                Array.from(this.ghostTracks.values()).map(g => g.palette?.id).filter(Boolean)
            );
            const freshPalettes = availablePalettes.filter(p => !ghostPaletteIds.has(p.id));
            return freshPalettes.length > 0 ? freshPalettes[0] : availablePalettes[0];
        }

        // If all 4 are occupied by active tracks (rare max crowd), fallback to modulo
        return PERSON_PALETTES[this.tracks.size % PERSON_PALETTES.length];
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
            if (this.ghostTracks.size > 0) this.ghostTracks.clear();
            return [];
        }

        // 0. Clean up expired ghost memory
        for (const [ghostId, ghost] of this.ghostTracks.entries()) {
            if (timestamp - ghost.despawnTimestamp > this.ghostTtlMs) {
                this.ghostTracks.delete(ghostId);
            }
        }

        const rawLandmarks = detectionResult?.faceLandmarks || [];
        const rawBlendshapes = detectionResult?.faceBlendshapes || [];
        const rawMatrices = detectionResult?.facialTransformationMatrix || [];

        // 1. Extract valid faces meeting area threshold & compute signatures (18D when full mesh available)
        const detections = [];
        for (let i = 0; i < rawLandmarks.length && i < this.effectiveMaxFaces; i++) {
            const landmarks = rawLandmarks[i];
            const metrics = this.computeFaceMetrics(landmarks);
            if (metrics.area >= this.minFaceArea) {
                const signature = computeFaceSignature(landmarks, metrics);
                const extendedSignature = computeExtendedFaceSignature(landmarks);
                detections.push({
                    landmarks,
                    blendshapes: rawBlendshapes[i],
                    matrix: rawMatrices[i],
                    metrics,
                    signature,
                    extendedSignature
                });
            }
        }

        const unmatchedTracks = new Set(this.tracks.keys());
        const unmatchedDetections = new Set(detections.map((_, idx) => idx));

        // 2. Global Distance-Sorted Bipartite Matching for Active Tracks
        const candidateMatches = [];
        for (const [trackId, track] of this.tracks.entries()) {
            for (const detIdx of unmatchedDetections) {
                const det = detections[detIdx];
                const dx = det.metrics.cx - track.cx;
                const dy = det.metrics.cy - track.cy;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist <= this.maxMatchDistance) {
                    const similarity = computeSignatureSimilarity(track.signature, det.signature);
                    // Combine spatial distance with facial signature consistency
                    const cost = dist - (similarity >= 0.90 ? 0.06 : 0);
                    candidateMatches.push({ trackId, detIdx, dist, similarity, cost });
                }
            }
        }

        // Sort candidates by lowest cost first
        candidateMatches.sort((a, b) => a.cost - b.cost);

        for (const match of candidateMatches) {
            if (unmatchedTracks.has(match.trackId) && unmatchedDetections.has(match.detIdx)) {
                const track = this.tracks.get(match.trackId);
                const det = detections[match.detIdx];

                track.lastSeen = timestamp;
                track.cx = det.metrics.cx;
                track.cy = det.metrics.cy;
                track.width = det.metrics.width;
                track.height = det.metrics.height;
                track.landmarks = det.landmarks;
                track.blendshapes = det.blendshapes;
                track.matrix = det.matrix;

                // Smooth coordinates with inertia
                const posAlpha = 0.15;
                track.smoothedX += (det.metrics.cx - track.smoothedX) * posAlpha;
                track.smoothedY += (det.metrics.cy - track.smoothedY) * posAlpha;

                // Smooth facial signatures with EMA
                if (track.signature && det.signature) {
                    track.signature = track.signature.map((val, idx) => val * 0.90 + (det.signature[idx] || val) * 0.10);
                } else {
                    track.signature = det.signature;
                }
                if (det.extendedSignature) {
                    track.extSampleCount = (track.extSampleCount || 0) + 1;
                    track.extendedSignature = updateAverageSignature(
                        track.extendedSignature,
                        det.extendedSignature,
                        track.extSampleCount
                    );
                }

                unmatchedTracks.delete(match.trackId);
                unmatchedDetections.delete(match.detIdx);
            }
        }

        // 3. Person Re-Identification from Ghost Memory for Unmatched Detections
        if (this.enableReIdentification) {
            for (const detIdx of Array.from(unmatchedDetections)) {
                const det = detections[detIdx];
                let bestGhost = null;
                let bestScore = -Infinity;

                for (const [ghostId, ghost] of this.ghostTracks.entries()) {
                    const dx = det.metrics.cx - ghost.lastSmoothedX;
                    const dy = det.metrics.cy - ghost.lastSmoothedY;
                    const spatialDist = Math.sqrt(dx * dx + dy * dy);

                    let isMatch = false;
                    let score = -Infinity;

                    if (det.extendedSignature && ghost.extendedSignature) {
                        // High-precision 18D RMS distance matching (prevents false-positive stranger swaps)
                        const cmp = compareExtendedSignatures(ghost.extendedSignature, det.extendedSignature, 0.115);
                        isMatch = cmp.isMatch;
                        score = cmp.similarity - spatialDist * 0.25;
                    } else {
                        // Fallback for minimal landmark sets (e.g. unit test mocks): require spatial proximity + similarity
                        const similarity = computeSignatureSimilarity(ghost.signature, det.signature);
                        isMatch = spatialDist <= this.maxMatchDistance && similarity >= 0.92;
                        score = similarity - spatialDist * 0.6;
                    }

                    if (isMatch && score > bestScore) {
                        bestScore = score;
                        bestGhost = { id: ghostId, ghost };
                    }
                }

                if (bestGhost) {
                    const restoredTrackId = bestGhost.id;
                    const ghost = bestGhost.ghost;

                    const restoredTrack = {
                        id: restoredTrackId,
                        firstSeen: timestamp - this.spawnDelayMs,
                        lastSeen: timestamp,
                        cx: det.metrics.cx,
                        cy: det.metrics.cy,
                        smoothedX: det.metrics.cx,
                        smoothedY: det.metrics.cy,
                        repulseX: 0,
                        repulseY: 0,
                        width: det.metrics.width,
                        height: det.metrics.height,
                        smoothedScale: 1.0,
                        slotIndex: null,
                        landmarks: det.landmarks,
                        blendshapes: det.blendshapes,
                        matrix: det.matrix,
                        signature: det.signature,
                        extendedSignature: ghost.extendedSignature || det.extendedSignature || null,
                        extSampleCount: ghost.extSampleCount || 1,
                        palette: ghost.palette,
                        opacity: 0.2,
                        isReidentified: true,
                        reidentifiedAt: timestamp
                    };

                    this.tracks.set(restoredTrackId, restoredTrack);
                    this.ghostTracks.delete(restoredTrackId);
                    this.spawnedTrackIds.add(restoredTrackId);
                    unmatchedDetections.delete(detIdx);

                    this.emitEvent('reidentified', restoredTrack);
                }
            }
        }

        // 4. Create new track candidates for genuinely new detections with guaranteed unique palette
        for (const detIdx of unmatchedDetections) {
            const det = detections[detIdx];
            const trackId = `person_${this.nextTrackIndex++}`;
            const leasedPalette = this.leasePalette();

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
                smoothedScale: 1.0,
                slotIndex: null,
                landmarks: det.landmarks,
                blendshapes: det.blendshapes,
                matrix: det.matrix,
                signature: det.signature,
                extendedSignature: det.extendedSignature || null,
                extSampleCount: det.extendedSignature ? 1 : 0,
                palette: leasedPalette,
                opacity: 0,
                isReidentified: false
            });
        }

        // 5. Relative Depth Scale Calculation (Closest person sets 1.0 baseline)
        const allTrackList = Array.from(this.tracks.values());
        const maxDetectedWidth = Math.max(...allTrackList.map(t => t.width || 0.2), 0.01);

        for (const track of allTrackList) {
            const targetRelativeScale = Math.max(0.72, Math.min(1.0, (track.width || maxDetectedWidth) / maxDetectedWidth));
            track.smoothedScale += (targetRelativeScale - track.smoothedScale) * 0.04;
        }

        // 6. Collision Prevention Pass
        this.resolveCollisions();

        // 7. Update lifecycle states (Active, Despawning, Pruning to Ghost Memory)
        const activePeople = [];

        for (const [trackId, track] of this.tracks.entries()) {
            const presenceDuration = timestamp - track.firstSeen;
            const timeSinceSeen = timestamp - track.lastSeen;

            if (timeSinceSeen > this.despawnDelayMs) {
                const wasSpawned = this.spawnedTrackIds.has(trackId);

                // Only archive genuinely confirmed (spawned) people into Ghost Memory;
                // fleeting passersby that never spawned are pruned silently.
                if (wasSpawned) {
                    this.ghostTracks.set(trackId, {
                        id: trackId,
                        palette: track.palette,
                        signature: track.signature,
                        extendedSignature: track.extendedSignature || null,
                        extSampleCount: track.extSampleCount || 0,
                        lastSmoothedX: track.smoothedX,
                        lastSmoothedY: track.smoothedY,
                        despawnTimestamp: timestamp
                    });
                    this.emitEvent('despawned', track);
                }

                this.tracks.delete(trackId);
                this.spawnedTrackIds.delete(trackId);
                continue;
            }

            const isSpawned = presenceDuration >= this.spawnDelayMs;

            if (isSpawned) {
                if (!this.spawnedTrackIds.has(trackId)) {
                    this.spawnedTrackIds.add(trackId);
                    this.emitEvent('spawned', track);
                }

                if (timeSinceSeen > 0) {
                    track.opacity = Math.max(0, 1 - (timeSinceSeen / this.despawnDelayMs));
                } else {
                    track.opacity = Math.min(1, track.opacity + 0.08);
                }
                activePeople.push(track);
            }
        }

        // 8. Stage Slot Allocation with Stabilized Left-to-Right Ordering
        const count = activePeople.length;

        // Sort people left-to-right based on mirrored position + subtle collision offset
        const sortedByPosition = [...activePeople].sort((a, b) => {
            const posA = 1 - (a.smoothedX + (a.repulseX || 0));
            const posB = 1 - (b.smoothedX + (b.repulseX || 0));
            return posA - posB;
        });

        sortedByPosition.forEach((track, slotIndex) => {
            let baseSlotX = 0.5;
            let baseSlotY = 0.5;

            if (count === 1) {
                baseSlotX = 0.5;
                baseSlotY = 0.5;
            } else if (count === 2) {
                baseSlotX = slotIndex === 0 ? 0.24 : 0.76;
                baseSlotY = 0.5;
            } else if (count === 3) {
                if (slotIndex === 0) { baseSlotX = 0.18; baseSlotY = 0.50; }
                else if (slotIndex === 1) { baseSlotX = 0.50; baseSlotY = 0.48; }
                else { baseSlotX = 0.82; baseSlotY = 0.50; }
            } else if (count >= 4) {
                const slots = [
                    { x: 0.14, y: 0.50 },
                    { x: 0.38, y: 0.48 },
                    { x: 0.62, y: 0.48 },
                    { x: 0.86, y: 0.50 }
                ];
                const slot = slots[Math.min(slotIndex, slots.length - 1)];
                baseSlotX = slot.x;
                baseSlotY = slot.y;
            }

            // Apply soft mirrored repulsion clearance to the slot coordinate (repulseX is camera-space)
            const clearanceX = -(track.repulseX || 0) * 0.35;
            track.slotX = Math.max(0.08, Math.min(0.92, baseSlotX + clearanceX));
            track.slotY = baseSlotY;
            track.slotIndex = slotIndex;
        });

        // 9. Depth Hierarchy (Foreground vs Background)
        const sortedByDepth = [...activePeople].sort((a, b) => b.smoothedScale - a.smoothedScale);
        const countScaleMultiplier = count <= 1 ? 1.0 : (count === 2 ? 0.75 : (count === 3 ? 0.58 : 0.46));

        const mappedPeople = activePeople.map((track) => {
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
                signature: track.signature,
                isReidentified: Boolean(track.isReidentified),
                // Strictly one main user (the foremost/closest person)
                isMainUser: isForemost
            };
        });

        // 10. Main / Focus Person Change Detection
        const currentMainPerson = mappedPeople.find(p => p.isMainUser) || mappedPeople[0] || null;
        const currentMainId = currentMainPerson?.id || null;
        if (currentMainId !== this.previousMainPersonId) {
            const prevId = this.previousMainPersonId;
            this.previousMainPersonId = currentMainId;
            this.emitEvent('main_changed', currentMainPerson, {
                previousPerson: prevId ? (this.tracks.get(prevId) || this.ghostTracks.get(prevId) || null) : null,
                trackedPeople: mappedPeople
            });
        }

        return mappedPeople;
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

                    const overlap = (requiredClearance - dist) / 2;
                    const nx = dx / dist;
                    const ny = dy / dist;

                    const springK = 0.15;
                    t1.repulseX = (t1.repulseX || 0) + nx * overlap * springK;
                    t1.repulseY = (t1.repulseY || 0) + ny * overlap * springK;
                    t2.repulseX = (t2.repulseX || 0) - nx * overlap * springK;
                    t2.repulseY = (t2.repulseY || 0) - ny * overlap * springK;
                } else {
                    t1.repulseX = (t1.repulseX || 0) * 0.9;
                    t1.repulseY = (t1.repulseY || 0) * 0.9;
                    t2.repulseX = (t2.repulseX || 0) * 0.9;
                    t2.repulseY = (t2.repulseY || 0) * 0.9;
                }
            }
        }
    }

    /**
     * Clear all active tracks and ghost memory
     */
    reset() {
        this.tracks.clear();
        this.ghostTracks.clear();
        this.spawnedTrackIds.clear();
        this.previousMainPersonId = null;
        this.nextTrackIndex = 0;
    }
}
