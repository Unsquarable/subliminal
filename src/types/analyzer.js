/**
 * @typedef {Object} AnalyzerEvent
 * @property {string} type - Event type identifier (e.g., 'emotion', 'blink', 'gaze')
 * @property {string} analyzerId - Unique identifier for the analyzer
 * @property {number} timestamp - Timestamp when the event was generated
 * @property {*} data - Event-specific data payload
 * @property {number} [confidence] - Optional confidence score (0-1)
 * @property {number} [priority] - Optional priority for event synthesis (higher = more important)
 */

/**
 * @typedef {Object} FaceAnalysisResult
 * @property {Array} faceLandmarks - MediaPipe face landmarks
 * @property {Array} [faceBlendshapes] - MediaPipe face blendshapes
 * @property {Object} [facialTransformationMatrix] - MediaPipe transformation matrix
 */

/**
 * Base interface for all analyzers
 * @interface
 */
export class AnalyzerInterface {
    /**
     * @param {FaceAnalysisResult} faceResult - Face detection result from MediaPipe
     * @param {number} timestamp - Current timestamp in milliseconds
     * @returns {Promise<AnalyzerEvent|null>} - Analyzer event or null if no event
     */
    async analyze(faceResult, timestamp) {
        throw new Error('analyze() must be implemented by subclass');
    }

    /**
     * Get the unique identifier for this analyzer
     * @returns {string}
     */
    getId() {
        throw new Error('getId() must be implemented by subclass');
    }

    /**
     * Check if the analyzer is enabled
     * @returns {boolean}
     */
    isEnabled() {
        throw new Error('isEnabled() must be implemented by subclass');
    }

    /**
     * Enable or disable the analyzer
     * @param {boolean} enabled
     */
    setEnabled(enabled) {
        throw new Error('setEnabled() must be implemented by subclass');
    }
}

