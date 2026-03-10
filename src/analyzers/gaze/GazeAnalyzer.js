import { Analyzer } from '../base/Analyzer.js';
import { layer0Config } from '../../config/layerBehaviorConfig.js';
import { signalStore } from '../../orchestration/SignalStore.js';

/**
 * Gaze Analyzer
 * Estimates gaze position from iris landmarks and handles calibration
 */
export class GazeAnalyzer extends Analyzer {
    constructor(options = {}) {
        super('gaze', {
            enabled: options.enabled !== false,
            priority: options.priority || 30 // Lower priority - continuous tracking
        });

        // Centralized gaze behavior for Layer 0 (Mirroring)
        this.sensitivity = options.sensitivity || layer0Config.gaze.sensitivity;
        this.centerX = options.centerX || layer0Config.gaze.centerX;
        this.centerY = options.centerY || layer0Config.gaze.centerY;
        this.smoothingAlpha = options.smoothingAlpha || layer0Config.gaze.smoothingAlpha;
        this.gazeX = 0.5;
        this.gazeY = 0.5;
        this.rawGazeX = 0.5;
        this.rawGazeY = 0.5;
        this.calibrationMapping = null; // {minX, maxX, minY, maxY}
        this.lastLogTime = 0;

        // Eye tracking preference: 'both'(avg), 'left', 'right'
        this.eyePreference = options.eyePreference || 'both';
    }

    /**
     * Set calibration mapping
     * @param {Object} mapping - Calibration mapping {minX, maxX, minY, maxY}
     */
    setCalibrationMapping(mapping) {
        this.calibrationMapping = mapping;
    }

    /**
     * Clear calibration mapping
     */
    clearCalibration() {
        this.calibrationMapping = null;
    }

    /**
     * Process face result and estimate gaze
     * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @returns {Promise<void>}
     */
    async process(faceResult, timestamp) {
        if (!faceResult.faceLandmarks || faceResult.faceLandmarks.length === 0) {
            return;
        }

        const landmarks = faceResult.faceLandmarks[0];

        // Check for iris landmarks
        const now = Date.now();
        if (!this.lastLogTime || now - this.lastLogTime > this.logInterval) {
            this.lastLogTime = now;

            if (landmarks.length < 478) {
                console.warn('[GazeAnalyzer] Iris landmarks missing! refineLandmarks might be off.');
            }
        }

        // Simple gaze estimation using iris landmarks
        // Left iris: 468-473, Right iris: 473-478
        if (landmarks[468] && landmarks[473]) {
            const leftIris = landmarks[468];
            const rightIris = landmarks[473];

            // Select iris based on eyePreference
            let avgX, avgY;
            if (this.eyePreference === 'left') {
                avgX = leftIris.x;
                avgY = leftIris.y;
            } else if (this.eyePreference === 'right') {
                avgX = rightIris.x;
                avgY = rightIris.y;
            } else {
                // Average the two iris centers
                avgX = (leftIris.x + rightIris.x) / 2;
                avgY = (leftIris.y + rightIris.y) / 2;
            }

            // Map normalized coordinates (0-1) to screen coordinates
            // Inverting X because webcam is usually mirrored
            // Scaling to make the movement more pronounced
            let gazeX = this.centerX - (avgX - this.centerX) * this.sensitivity;
            let gazeY = this.centerY + (avgY - this.centerY) * this.sensitivity * 0.8; // Y sensitivity slightly lower

            // Clamp to 0-1
            gazeX = Math.max(0, Math.min(1, gazeX));
            gazeY = Math.max(0, Math.min(1, gazeY));

            // Store raw normalized values (needed for calibration)
            this.rawGazeX = this.rawGazeX + (gazeX - this.rawGazeX) * this.smoothingAlpha;
            this.rawGazeY = this.rawGazeY + (gazeY - this.rawGazeY) * this.smoothingAlpha;

            // Apply calibration if available
            let calibratedGazeX = this.rawGazeX;
            let calibratedGazeY = this.rawGazeY;

            if (this.calibrationMapping) {
                const normX = (this.rawGazeX - this.calibrationMapping.minX) /
                    (this.calibrationMapping.maxX - this.calibrationMapping.minX);
                const normY = (this.rawGazeY - this.calibrationMapping.minY) /
                    (this.calibrationMapping.maxY - this.calibrationMapping.minY);
                calibratedGazeX = normX;
                calibratedGazeY = normY;
            }

            // Convert to pixel coordinates with smoothing
            const pixelX = calibratedGazeX * (window.innerWidth || 1920);
            const pixelY = calibratedGazeY * (window.innerHeight || 1080);
            this.gazeX = this.gazeX + (pixelX - this.gazeX) * this.smoothingAlpha;
            this.gazeY = this.gazeY + (pixelY - this.gazeY) * this.smoothingAlpha;

            // Normalize for eye component (0-1)
            const normalizedGazeX = Math.max(0, Math.min(1, calibratedGazeX));
            const normalizedGazeY = Math.max(0, Math.min(1, calibratedGazeY));

            // Write high-frequency continuous signals directly to SignalStore
            signalStore.update({
                gazeX: normalizedGazeX,
                gazeY: normalizedGazeY,
                rawGazeX: this.rawGazeX,
                rawGazeY: this.rawGazeY
            });

            // Emit gaze event
            this.emitEvent({
                type: 'gaze',
                timestamp,
                data: {
                    gazeX: normalizedGazeX,
                    gazeY: normalizedGazeY,
                    rawGazeX: this.rawGazeX,
                    rawGazeY: this.rawGazeY,
                    pixelX: this.gazeX,
                    pixelY: this.gazeY,
                    calibrated: this.calibrationMapping !== null
                },
                confidence: 1.0,
                priority: this.defaultPriority
            });
        } else {
            if (now === this.lastLogTime) {
                console.warn('[GazeAnalyzer] Iris landmarks (468, 473) not detected.');
            }
        }
    }

    /**
     * Get current gaze position
     * @returns {{x: number, y: number}}
     */
    getGazePosition() {
        return { x: this.gazeX, y: this.gazeY };
    }

    /**
     * Get raw gaze position (normalized 0-1)
     * @returns {{x: number, y: number}}
     */
    getRawGazePosition() {
        return { x: this.rawGazeX, y: this.rawGazeY };
    }

    /**
     * Reset analyzer state
     */
    reset() {
        this.rawGazeX = 0.5;
        this.rawGazeY = 0.5;
        this.gazeX = 0.5;
        this.gazeY = 0.5;
        this.calibrationMapping = null;
        this.lastLogTime = 0;
        super.reset();
    }
}

