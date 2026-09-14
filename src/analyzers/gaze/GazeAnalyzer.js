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

        // Relative gaze estimation using eye-socket landmark anchors (Parallax-Invariant)
        // Left eye landmarks: 33 (outer), 133 (inner), 159 (upper), 145 (lower), 468 (iris)
        // Right eye landmarks: 263 (outer), 362 (inner), 386 (upper), 374 (lower), 473 (iris)
        if (landmarks[468] && landmarks[473] && landmarks[33] && landmarks[133] && landmarks[263] && landmarks[362]) {
            // Left eye socket metrics
            const leftSocketX = (landmarks[33].x + landmarks[133].x) / 2;
            const leftSocketY = (landmarks[159].y + landmarks[145].y) / 2;
            const leftEyeWidth = Math.max(0.01, Math.abs(landmarks[133].x - landmarks[33].x));
            const relLeftX = (landmarks[468].x - leftSocketX) / leftEyeWidth;
            const relLeftY = (landmarks[468].y - leftSocketY) / leftEyeWidth;

            // Right eye socket metrics
            const rightSocketX = (landmarks[263].x + landmarks[362].x) / 2;
            const rightSocketY = (landmarks[386].y + landmarks[374].y) / 2;
            const rightEyeWidth = Math.max(0.01, Math.abs(landmarks[263].x - landmarks[362].x));
            const relRightX = (landmarks[473].x - rightSocketX) / rightEyeWidth;
            const relRightY = (landmarks[473].y - rightSocketY) / rightEyeWidth;

            // Select relative displacement based on eyePreference
            let relX, relY;
            if (this.eyePreference === 'left') {
                relX = relLeftX;
                relY = relLeftY;
            } else if (this.eyePreference === 'right') {
                relX = relRightX;
                relY = relRightY;
            } else {
                relX = (relLeftX + relRightX) / 2;
                relY = (relLeftY + relRightY) / 2;
            }

            // Map relative iris displacement inside eye socket to normalized gaze (0-1)
            // Neutral look is centered around (0.5, 0.5)
            // Inverting X because webcam is mirrored
            const gain = 3.2;
            let gazeX = 0.5 - (relX * gain);
            let gazeY = 0.5 + (relY * gain * 1.2); // Vertical gain adjusted for natural eye socket aspect

            // Clamp to 0-1
            gazeX = Math.max(0, Math.min(1, gazeX));
            gazeY = Math.max(0, Math.min(1, gazeY));

            // Fixation deadband: filter out iris landmark tremor / noise
            const dx = Math.abs(gazeX - this.rawGazeX);
            const dy = Math.abs(gazeY - this.rawGazeY);
            const deadband = 0.012;

            const alpha = this.smoothingAlpha || 0.08;
            if (dx > deadband) {
                this.rawGazeX = this.rawGazeX + (gazeX - this.rawGazeX) * alpha;
            }
            if (dy > deadband) {
                this.rawGazeY = this.rawGazeY + (gazeY - this.rawGazeY) * alpha;
            }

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

