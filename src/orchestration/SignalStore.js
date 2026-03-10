/**
 * SignalStore
 * 
 * A high-performance, mutable singleton store for continuous tracking signals.
 * This bypasses React's render cycle completely, allowing 60FPS updates
 * to parameters like gaze, pupil dilation, and breathing without causing
 * expensive DOM re-renders of the Subliminal app or SVG eye components.
 * 
 * Analyzers write directly to this store.
 * DynamicEyeLogo reads directly from this store via requestAnimationFrame.
 */

class SignalStore {
    constructor() {
        this.signals = {
            gazeX: 0.5,
            gazeY: 0.5,
            rawGazeX: 0.5,
            rawGazeY: 0.5,
            pupilDilation: 0.5,
            breathingPhase: 0.5,
            breathingRate: 15,
            eyelidOpenness: 0.8
        };

        // Timestamp of last update to help sync animations if needed
        this.lastUpdated = performance.now();
    }

    /**
     * Batch update multiple signals
     * @param {Object} updates - Key-value pair of signals to update
     */
    update(updates) {
        let changed = false;

        for (const [key, value] of Object.entries(updates)) {
            if (this.signals[key] !== undefined && this.signals[key] !== value) {
                this.signals[key] = value;
                changed = true;
            }
        }

        if (changed) {
            this.lastUpdated = performance.now();
        }
    }

    /**
     * Get a specific signal value
     * @param {string} key 
     * @returns {number|null}
     */
    get(key) {
        return this.signals[key] !== undefined ? this.signals[key] : null;
    }

    /**
     * Get all current signals
     * @returns {Object}
     */
    getAll() {
        return { ...this.signals };
    }
}

// Export a singleton instance
export const signalStore = new SignalStore();
