import { Subject } from 'rxjs';
import { AnalyzerInterface } from '../../types/analyzer.js';

/**
 * Base class for all analyzers
 * Provides event emission, error handling, and lifecycle management
 */
export class Analyzer extends AnalyzerInterface {
    /**
     * @param {string} id - Unique identifier for this analyzer
     * @param {Object} [options] - Analyzer options
     * @param {boolean} [options.enabled=true] - Whether analyzer is enabled
     * @param {number} [options.priority=50] - Default priority for events
     */
    constructor(id, options = {}) {
        super();
        this.id = id;
        this.enabled = options.enabled !== false;
        this.defaultPriority = options.priority || 50;
        this.eventSubject = new Subject();
        this.errorCount = 0;
        this.maxErrors = 10;
    }

    /**
     * Get the unique identifier for this analyzer
     * @returns {string}
     */
    getId() {
        return this.id;
    }

    /**
     * Check if the analyzer is enabled
     * @returns {boolean}
     */
    isEnabled() {
        return this.enabled;
    }

    /**
     * Enable or disable the analyzer
     * @param {boolean} enabled
     */
    setEnabled(enabled) {
        this.enabled = enabled;
    }

    /**
     * Get the event stream as an Observable
     * @returns {import('rxjs').Observable}
     */
    getEventStream() {
        return this.eventSubject.asObservable();
    }

    /**
     * Emit an analyzer event
     * @param {import('../../types/analyzer.js').AnalyzerEvent} event
     */
    emitEvent(event) {
        if (!this.enabled) return;

        const enrichedEvent = {
            ...event,
            analyzerId: this.id,
            timestamp: event.timestamp || Date.now(),
            priority: event.priority || this.defaultPriority
        };

        try {
            this.eventSubject.next(enrichedEvent);
            this.errorCount = 0; // Reset error count on success
        } catch (error) {
            console.error(`[${this.id}] Error emitting event:`, error);
            this.handleError(error);
        }
    }

    /**
     * Analyze face result and emit events
     * Must be implemented by subclasses
     * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @returns {Promise<void>}
     */
    async analyze(faceResult, timestamp) {
        if (!this.enabled) return;

        try {
            await this.process(faceResult, timestamp);
        } catch (error) {
            this.handleError(error);
        }
    }

    /**
     * Process face result - to be implemented by subclasses
     * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @returns {Promise<void>}
     */
    async process(faceResult, timestamp) {
        throw new Error('process() must be implemented by subclass');
    }

    /**
     * Handle errors gracefully
     * @param {Error} error
     */
    handleError(error) {
        this.errorCount++;
        console.error(`[${this.id}] Error (${this.errorCount}/${this.maxErrors}):`, error);

        // Disable analyzer after too many errors
        if (this.errorCount >= this.maxErrors) {
            console.warn(`[${this.id}] Too many errors, disabling analyzer`);
            this.enabled = false;
        }
    }

    /**
     * Reset error count and re-enable if disabled
     */
    reset() {
        this.errorCount = 0;
        if (!this.enabled && this.errorCount === 0) {
            this.enabled = true;
        }
    }

    /**
     * Cleanup resources
     */
    dispose() {
        this.eventSubject.complete();
        this.enabled = false;
    }
}

