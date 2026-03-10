/**
 * Geometric Pupil Detector
 * Uses MediaPipe Iris Landmarks to estimate pupil dilation
 * 
 * Approach:
 * 1. Calculate Iris Diameter (distance between landmarks 469-471 and 474-476)
 * 2. Calculate Eye Opening (distance between eyelids)
 * 3. Estimate Dilation based on ratio of Iris Area visible vs Eye Opening
 * 
 * Note: MediaPipe doesn't provide a direct "pupil size" landmark.
 * We use the iris diameter as a baseline and modulate it by eye openness
 * and squinting (constriction) to simulate pupil dynamics.
 */

export class GeometricPupilDetector {
    constructor() {
        this.initialized = true;
        this.history = [];
        this.HISTORY_SIZE = 10; // Smoothing window
    }

    /**
     * Initialize (no-op for geometric, but keeps API consistent)
     */
    async initialize() {
        return Promise.resolve();
    }

    /**
     * Detect pupil dilation from both eyes
     * @param {Array} faceLandmarks - 478 face landmarks
     * @param {string} eyePreference - 'left', 'right', or 'both'
     * @returns {number|null} - Estimated pupil dilation ratio (0-1)
     */
    detectPupil(faceLandmarks, eyePreference = 'both') {
        if (!faceLandmarks || faceLandmarks.length < 478) {
            return null;
        }

        // MediaPipe Iris Landmarks:
        // Left Iris: 468 (center), 469 (right), 470 (top), 471 (left), 472 (bottom)
        // Right Iris: 473 (center), 474 (right), 475 (top), 476 (left), 477 (bottom)

        const leftDilation = this.estimateEyeDilation(faceLandmarks, 468, 469, 471, 470, 472);
        const rightDilation = this.estimateEyeDilation(faceLandmarks, 473, 474, 476, 475, 477);

        if (leftDilation === null && rightDilation === null) return null;

        let avgDilation = 0;

        // Return specific eye if requested
        if (eyePreference === 'left') {
            if (leftDilation === null) return null;
            avgDilation = leftDilation;
        } else if (eyePreference === 'right') {
            if (rightDilation === null) return null;
            avgDilation = rightDilation;
        } else {
            // Average valid eyes if 'both'
            if (leftDilation !== null && rightDilation !== null) {
                avgDilation = (leftDilation + rightDilation) / 2;
            } else {
                avgDilation = leftDilation !== null ? leftDilation : rightDilation;
            }
        }

        // Smooth the result
        this.history.push(avgDilation);
        if (this.history.length > this.HISTORY_SIZE) {
            this.history.shift();
        }

        const smoothed = this.history.reduce((a, b) => a + b, 0) / this.history.length;
        return smoothed;
    }

    /**
     * Estimate dilation for a single eye
     */
    estimateEyeDilation(landmarks, centerIdx, rightIdx, leftIdx, topIdx, bottomIdx) {
        const right = landmarks[rightIdx];
        const left = landmarks[leftIdx];
        const top = landmarks[topIdx];
        const bottom = landmarks[bottomIdx];

        if (!right || !left || !top || !bottom) return null;

        // 1. Iris Width (Horizontal Diameter)
        const irisWidth = Math.hypot(right.x - left.x, right.y - left.y);

        // 2. Iris Height (Vertical Diameter)
        const irisHeight = Math.hypot(top.x - bottom.x, top.y - bottom.y);

        // 3. Average Iris Diameter (normalized to face size roughly)
        // We use width primarily as it's less affected by eyelids
        const irisSize = irisWidth;

        // 4. Heuristic: Dilation Estimation
        // Since we can't see the actual pupil, we simulate it based on "focus"
        // Squinting (small vertical iris visible) -> Constriction (Focus)
        // Wide eyes (full iris visible) -> Dilation (Surprise/Interest)

        // Ratio of visible height to width (1.0 = full circle visible)
        const opennessRatio = irisHeight / irisWidth;

        // Map openness to dilation:
        // 0.4 (squint) -> 0.3 (constricted)
        // 0.9+ (wide) -> 0.7 (dilated)

        // Clamp openness 0.4 - 1.0
        const clampedOpenness = Math.min(1.0, Math.max(0.4, opennessRatio));

        // Normalize to 0-1 range
        const normalizedOpenness = (clampedOpenness - 0.4) / 0.6;

        // Map to pupil ratio (0.3 to 0.7 typical range)
        const estimatedPupilRatio = 0.3 + (normalizedOpenness * 0.4);

        return estimatedPupilRatio;
    }
}
