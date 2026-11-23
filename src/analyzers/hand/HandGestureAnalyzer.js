/**
 * HandGestureAnalyzer — Aware & Unaware Non-Verbal Hand Communication
 *
 * Distinguishes two non-verbal hand channels:
 *
 * 1. UNAWARE / REACTIVE MOVEMENTS (subconscious, uncontrolled):
 *    - `hand_to_chin`:       Hand resting steadily near the chin / lower jaw -> pensive deliberation.
 *    - `face_touch_comfort`: Hand touching cheek, mouth, or forehead -> self-soothing / cognitive load / skepticism.
 *    - `reactive_hold`:      Sudden open palm raised toward the camera -> instinctive "wait / slow down".
 *    - `enthusiasm_motion`:  High-velocity expressive hand motion burst -> excitement / engagement.
 *
 * 2. AWARE / INTENTIONAL GESTURES (deliberate, sustained):
 *    - `thumb_up`:   Clear affirmation (after stability hold).
 *    - `thumb_down`: Clear disagreement / correction.
 *    - `open_palm`:  Intentional "pause / hold on".
 *
 * Also computes `isOccludingFace` so the vision pipeline can freeze facial blendshape
 * deltas whenever a hand overlaps the face (preventing false smiles/frowns).
 */

import { DEFAULT_ORACLE_CONFIG } from '../../services/oracle/oracleConfig.js';

const AWARE_GESTURE_MAP = {
    Thumb_Up: { id: 'thumb_up', meaning: 'Affirmation (Aware)' },
    Thumb_Down: { id: 'thumb_down', meaning: 'Disagreement (Aware)' },
    Open_Palm: { id: 'open_palm', meaning: 'Pause / Hold (Aware)' }
};

/**
 * Compute bounding box + chin anchor from 478 MediaPipe face landmarks.
 */
export function computeFaceBounds(faceLandmarks) {
    if (!faceLandmarks || faceLandmarks.length < 455) return null;
    // Key perimeter landmarks: forehead (10), chin (152), left cheek (234), right cheek (454)
    const forehead = faceLandmarks[10];
    const chin = faceLandmarks[152];
    const leftCheek = faceLandmarks[234];
    const rightCheek = faceLandmarks[454];
    if (!forehead || !chin || !leftCheek || !rightCheek) return null;

    const minX = Math.min(leftCheek.x, rightCheek.x);
    const maxX = Math.max(leftCheek.x, rightCheek.x);
    const minY = Math.min(forehead.y, chin.y);
    const maxY = Math.max(forehead.y, chin.y);

    return {
        minX,
        maxX,
        minY,
        maxY,
        centerX: (minX + maxX) / 2,
        centerY: (minY + maxY) / 2,
        width: Math.max(0.05, maxX - minX),
        height: Math.max(0.05, maxY - minY),
        chin: { x: chin.x, y: chin.y }
    };
}

/**
 * Compute centroid of 21 MediaPipe hand landmarks.
 */
function computeHandCentroid(handLandmarks) {
    if (!handLandmarks || handLandmarks.length === 0) return null;
    let sx = 0;
    let sy = 0;
    for (let i = 0; i < handLandmarks.length; i++) {
        sx += handLandmarks[i].x;
        sy += handLandmarks[i].y;
    }
    return { x: sx / handLandmarks.length, y: sy / handLandmarks.length };
}

export class HandGestureAnalyzer {
    constructor(options = {}) {
        this.configure(options);
        this.reset();
    }

    configure(options = {}) {
        const defaults = DEFAULT_ORACLE_CONFIG.handGestures || {};
        this.minConfidence = options.minConfidence ?? defaults.minConfidence ?? 0.7;
        this.holdMs = options.holdMs ?? defaults.holdMs ?? 450;
        this.occlusionGuard = options.occlusionGuard ?? defaults.occlusionGuard ?? true;
        this.faceProximityThreshold = options.faceProximityThreshold ?? defaults.faceProximityThreshold ?? 0.14;
        this.chinTouchHoldMs = options.chinTouchHoldMs ?? defaults.chinTouchHoldMs ?? 600;
        this.enthusiasmVelocityThreshold = options.enthusiasmVelocityThreshold ?? defaults.enthusiasmVelocityThreshold ?? 0.85;
        this.reactiveHoldVelocityMin = options.reactiveHoldVelocityMin ?? defaults.reactiveHoldVelocityMin ?? 0.55;
    }

    reset() {
        this.history = []; // { x, y, timestamp }
        this.lastTimestamp = 0;
        this.awareCandidate = null;
        this.awareHoldMs = 0;
        this.chinProximityMs = 0;
        this.faceTouchMs = 0;
        this.peakRecentVelocity = 0;
    }

    /**
     * Analyze a single hand recognition result alongside current face landmarks.
     * @param {{
     *   handResult?: Object | null,
     *   faceLandmarks?: Array | null,
     *   timestamp?: number
     * }} input
     */
    analyze({ handResult = null, faceLandmarks = null, timestamp = performance.now() } = {}) {
        const dtMs = this.lastTimestamp > 0
            ? Math.max(0, Math.min(400, timestamp - this.lastTimestamp))
            : 0;
        this.lastTimestamp = timestamp;

        const handLandmarks = handResult?.landmarks?.[0] || null;
        const topGesture = handResult?.gestures?.[0]?.[0] || null;

        if (!handLandmarks || handLandmarks.length === 0) {
            this.awareCandidate = null;
            this.awareHoldMs = 0;
            this.chinProximityMs = Math.max(0, this.chinProximityMs - dtMs * 1.5);
            this.faceTouchMs = Math.max(0, this.faceTouchMs - dtMs * 1.5);
            this.peakRecentVelocity *= 0.7;
            return {
                hasHand: false,
                isOccludingFace: false,
                velocity: 0,
                channel: 'none', // 'none' | 'aware' | 'unaware'
                cue: null,
                meaning: null,
                confidence: 0,
                rawGesture: null
            };
        }

        const centroid = computeHandCentroid(handLandmarks);
        this.history.push({ x: centroid.x, y: centroid.y, timestamp });
        const cutoff = timestamp - 900;
        while (this.history.length > 0 && this.history[0].timestamp < cutoff) {
            this.history.shift();
        }

        // Compute rolling hand velocity (normalized screen units / sec)
        let dist = 0;
        let durSec = 0;
        for (let i = 1; i < this.history.length; i++) {
            const a = this.history[i - 1];
            const b = this.history[i];
            dist += Math.hypot(b.x - a.x, b.y - a.y);
            durSec += Math.max(0.001, (b.timestamp - a.timestamp) / 1000);
        }
        const velocity = durSec > 0.05 ? dist / durSec : 0;
        this.peakRecentVelocity = Math.max(velocity, this.peakRecentVelocity * 0.85);

        // Face proximity & occlusion analysis
        const face = computeFaceBounds(faceLandmarks);
        let isOccludingFace = false;
        let nearChin = false;
        let touchingUpperOrMidFace = false;

        if (face) {
            const padX = face.width * 0.15;
            const padY = face.height * 0.12;
            const chinYThreshold = face.minY + face.height * 0.72;

            for (let i = 0; i < handLandmarks.length; i++) {
                const pt = handLandmarks[i];
                const insideFaceBox =
                    pt.x >= face.minX - padX && pt.x <= face.maxX + padX
                    && pt.y >= face.minY - padY && pt.y <= face.maxY + padY;

                if (insideFaceBox) {
                    isOccludingFace = true;
                    if (pt.y < chinYThreshold) {
                        touchingUpperOrMidFace = true;
                    }
                }

                const distToChin = Math.hypot(pt.x - face.chin.x, pt.y - face.chin.y);
                if (distToChin <= this.faceProximityThreshold) {
                    nearChin = true;
                }
            }
        }

        if (nearChin && velocity < 0.35) {
            this.chinProximityMs += dtMs;
        } else {
            this.chinProximityMs = Math.max(0, this.chinProximityMs - dtMs);
        }

        if (touchingUpperOrMidFace && velocity < 0.45) {
            this.faceTouchMs += dtMs;
        } else {
            this.faceTouchMs = Math.max(0, this.faceTouchMs - dtMs);
        }

        // Aware gesture stability tracking
        const rawCategory = topGesture?.categoryName || null;
        const rawScore = Number(topGesture?.score ?? 0);
        const mappedAware = rawCategory && rawScore >= this.minConfidence
            ? AWARE_GESTURE_MAP[rawCategory] || null
            : null;

        if (mappedAware && !isOccludingFace) {
            if (this.awareCandidate === mappedAware.id) {
                this.awareHoldMs += dtMs;
            } else {
                this.awareCandidate = mappedAware.id;
                this.awareHoldMs = dtMs;
            }
        } else {
            this.awareCandidate = null;
            this.awareHoldMs = 0;
        }

        // Priority classification:
        // 1) Unaware reactive_hold: sudden Open_Palm raised quickly toward camera
        if (
            rawCategory === 'Open_Palm'
            && rawScore >= this.minConfidence * 0.9
            && this.peakRecentVelocity >= this.reactiveHoldVelocityMin
            && this.awareHoldMs < this.holdMs
        ) {
            return {
                hasHand: true,
                isOccludingFace: this.occlusionGuard && isOccludingFace,
                velocity: Number(velocity.toFixed(2)),
                channel: 'unaware',
                cue: 'reactive_hold',
                meaning: 'Instinctive "wait / slow down" palm raise',
                confidence: Number(rawScore.toFixed(2)),
                rawGesture: rawCategory
            };
        }

        // 2) Aware intentional gesture (sustained >= holdMs, not occluding face)
        if (mappedAware && this.awareHoldMs >= this.holdMs) {
            return {
                hasHand: true,
                isOccludingFace: this.occlusionGuard && isOccludingFace,
                velocity: Number(velocity.toFixed(2)),
                channel: 'aware',
                cue: mappedAware.id,
                meaning: mappedAware.meaning,
                confidence: Number(rawScore.toFixed(2)),
                rawGesture: rawCategory
            };
        }

        // 3) Unaware hand_to_chin (pensive thinking / deliberation)
        if (this.chinProximityMs >= this.chinTouchHoldMs && !touchingUpperOrMidFace) {
            return {
                hasHand: true,
                isOccludingFace: this.occlusionGuard && isOccludingFace,
                velocity: Number(velocity.toFixed(2)),
                channel: 'unaware',
                cue: 'hand_to_chin',
                meaning: 'Pensive chin rest — deliberating / deep thought',
                confidence: 0.82,
                rawGesture: rawCategory
            };
        }

        // 4) Unaware face_touch_comfort (self-soothing / cognitive load / skepticism)
        if (this.faceTouchMs >= this.chinTouchHoldMs * 0.75) {
            return {
                hasHand: true,
                isOccludingFace: this.occlusionGuard && isOccludingFace,
                velocity: Number(velocity.toFixed(2)),
                channel: 'unaware',
                cue: 'face_touch_comfort',
                meaning: 'Self-soothing face touch — cognitive load or hesitation',
                confidence: 0.8,
                rawGesture: rawCategory
            };
        }

        // 5) Unaware enthusiasm_motion (expressive hand burst)
        if (velocity >= this.enthusiasmVelocityThreshold && !isOccludingFace) {
            return {
                hasHand: true,
                isOccludingFace: false,
                velocity: Number(velocity.toFixed(2)),
                channel: 'unaware',
                cue: 'enthusiasm_motion',
                meaning: 'Expressive hand movement — enthusiasm / high engagement',
                confidence: Math.min(0.95, Number((0.65 + (velocity - this.enthusiasmVelocityThreshold) * 0.3).toFixed(2))),
                rawGesture: rawCategory
            };
        }

        return {
            hasHand: true,
            isOccludingFace: this.occlusionGuard && isOccludingFace,
            velocity: Number(velocity.toFixed(2)),
            channel: 'none',
            cue: null,
            meaning: null,
            confidence: rawScore ? Number(rawScore.toFixed(2)) : 0,
            rawGesture: rawCategory
        };
    }
}
