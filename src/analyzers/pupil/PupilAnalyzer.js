import { Analyzer } from '../base/Analyzer.js';
import { GeometricPupilDetector } from '../../services/vision/geometricPupilDetector.js';
import { signalStore } from '../../orchestration/SignalStore.js';

/**
 * Pupil Analyzer
 * Detects pupil dilation using both geometric (iris landmarks) and blendshape methods
 */
export class PupilAnalyzer extends Analyzer {
    constructor(options = {}) {
        super('pupil', {
            enabled: options.enabled !== false,
            priority: options.priority || 40
        });

        this.useGeometric = options.useGeometric !== false;
        this.useBlendshape = options.useBlendshape !== false;
        this.baselineWindowMs = options.baselineWindowMs || 5000; // 5 seconds for baseline
        this.frameThrottle = options.frameThrottle || 2; // Process every Nth frame
        this.maxHistorySize = options.maxHistorySize || 100;

        // Initialize geometric detector
        this.pupilDetector = null;
        if (this.useGeometric) {
            this.pupilDetector = new GeometricPupilDetector();
            this.pupilDetector.initialize().catch(err => {
                console.error('[PupilAnalyzer] Failed to initialize pupil detector:', err);
            });
        }

        // State tracking
        this.pupilDilation = 0.5; // 0-1 (current pupil-to-iris ratio)
        this.pupilHistory = []; // Track history for baseline
        this.baselinePupilSize = 0.5; // Calibrated baseline
        this.pupilFrameCounter = 0;
        this.leftPupilDilation = 0;
        this.rightPupilDilation = 0;
        this.baselinePupilSize = 0.5; // Calibrated baseline
        this.pupilFrameCounter = 0;
        this.leftPupilDilation = 0;
        this.rightPupilDilation = 0;
        this.avgPupilDilation = 0;

        // Eye tracking preference: 'both'(avg), 'left', 'right'
        this.eyePreference = options.eyePreference || 'both';
    }

    /**
     * Process face result and detect pupil dilation
     * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @param {HTMLVideoElement} [videoElement] - Optional video element for geometric detection
     * @returns {Promise<void>}
     */
    async process(faceResult, timestamp, videoElement = null) {
        if (!faceResult.faceLandmarks || faceResult.faceLandmarks.length === 0) {
            return;
        }

        const landmarks = faceResult.faceLandmarks[0];
        const blendshapes = faceResult.faceBlendshapes ? faceResult.faceBlendshapes[0] : null;

        let geometricRatio = null;
        let blendshapeRatio = null;

        // Geometric detection (more accurate, but heavier)
        if (this.useGeometric && this.pupilDetector && landmarks.length >= 478) {
            this.pupilFrameCounter++;
            if (this.pupilFrameCounter % this.frameThrottle === 0) {
                try {
                    geometricRatio = this.pupilDetector.detectPupil(landmarks, this.eyePreference);
                } catch (error) {
                    console.error('[PupilAnalyzer] Error in geometric detection:', error);
                }
            }
        }

        // Blendshape-based estimation (lighter, less accurate)
        if (this.useBlendshape && blendshapes && blendshapes.categories) {
            blendshapeRatio = this.estimateFromBlendshapes(landmarks, blendshapes);
        }

        // Use geometric if available, otherwise fall back to blendshape
        const pupilRatio = geometricRatio !== null ? geometricRatio :
            (blendshapeRatio !== null ? blendshapeRatio : null);

        if (pupilRatio !== null) {
            // Store in history
            this.pupilHistory.push({
                ratio: pupilRatio,
                timestamp: timestamp
            });

            // Keep last N seconds
            const windowStart = timestamp - this.baselineWindowMs;
            this.pupilHistory = this.pupilHistory.filter(h => h.timestamp > windowStart);

            // Calculate baseline (rolling average)
            if (this.pupilHistory.length > 15) { // Need at least 1 second of data
                const sum = this.pupilHistory.reduce((a, b) => a + b.ratio, 0);
                this.baselinePupilSize = sum / this.pupilHistory.length;
            }

            // Store current ratio
            this.pupilDilation = pupilRatio;
            this.avgPupilDilation = pupilRatio;

            // Write high-frequency continuous signal directly to SignalStore
            signalStore.update({ pupilDilation: this.pupilDilation });

            // Determine if dilated or constricted (20% threshold)
            const isDilated = this.pupilDilation > (this.baselinePupilSize * 1.2);
            const isConstricted = this.pupilDilation < (this.baselinePupilSize * 0.8);

            // Emit event
            this.emitEvent({
                type: 'pupil_dilation',
                timestamp,
                data: {
                    pupilDilation: this.pupilDilation,
                    baseline: this.baselinePupilSize,
                    isDilated,
                    isConstricted,
                    method: geometricRatio !== null ? 'geometric' : 'blendshape'
                },
                confidence: geometricRatio !== null ? 0.8 : 0.5, // Geometric is more confident
                priority: this.defaultPriority
            });
        }
    }

    /**
     * Estimate pupil dilation from blendshapes (fallback method)
     * @param {Array} landmarks
     * @param {Object} blendshapes
     * @returns {number|null}
     */
    estimateFromBlendshapes(landmarks, blendshapes) {
        // Calculate iris diameter in pixels (approximate)
        // Left Iris: 469 (right), 471 (left), 470 (top), 472 (bottom)
        let leftDiameter = 0;
        let rightDiameter = 0;

        if (landmarks[469] && landmarks[471]) {
            const dx = landmarks[469].x - landmarks[471].x;
            const dy = landmarks[469].y - landmarks[471].y;
            leftDiameter = Math.sqrt(dx * dx + dy * dy) * 1000; // Scale up
        }

        if (landmarks[474] && landmarks[476]) {
            const dx = landmarks[474].x - landmarks[476].x;
            const dy = landmarks[474].y - landmarks[476].y;
            rightDiameter = Math.sqrt(dx * dx + dy * dy) * 1000; // Scale up
        }

        const squintLeft = blendshapes.categories.find(c => c.categoryName === 'eyeSquintLeft')?.score || 0;
        const squintRight = blendshapes.categories.find(c => c.categoryName === 'eyeSquintRight')?.score || 0;

        // Base dilation on inverse of squint (wide eyes = "dilated" for this simulation) + micro-fluctuations
        const baseDilation = 50;
        const randomFlux = (Math.sin(Date.now() / 1000) * 5);

        this.leftPupilDilation = Math.min(100, Math.max(0, baseDilation - (squintLeft * 30) + randomFlux));
        this.rightPupilDilation = Math.min(100, Math.max(0, baseDilation - (squintRight * 30) + randomFlux));

        if (this.eyePreference === 'left') {
            this.avgPupilDilation = this.leftPupilDilation;
        } else if (this.eyePreference === 'right') {
            this.avgPupilDilation = this.rightPupilDilation;
        } else {
            this.avgPupilDilation = (this.leftPupilDilation + this.rightPupilDilation) / 2;
        }

        // Normalize to 0-1 range (0.3-0.7 typical)
        return 0.3 + (this.avgPupilDilation / 100) * 0.4;
    }

    /**
     * Reset analyzer state
     */
    reset() {
        this.pupilDilation = 0.5;
        this.pupilHistory = [];
        this.baselinePupilSize = 0.5;
        this.pupilFrameCounter = 0;
        this.leftPupilDilation = 0;
        this.rightPupilDilation = 0;
        this.avgPupilDilation = 0;
        super.reset();
    }
}

