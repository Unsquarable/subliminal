import { Subject, merge, bufferTime } from 'rxjs';
// Note: JSDoc types are used instead of TypeScript type imports

/**
 * Event Orchestrator
 * Combines events from multiple analyzers using RxJS time-window buffering
 */
export class EventOrchestrator {
    /**
     * @param {OrchestratorConfig} config
     */
    constructor(config = {}) {
        this.config = {
            timeWindow: config.timeWindow || 50, // ms - Reduced for faster mirroring (Layer 0)
            priorityOrder: config.priorityOrder || ['blink', 'emotion', 'gaze', 'breathing', 'pupil'],
            enableBlending: config.enableBlending !== false
        };

        // Event streams
        this.analyzerStreams = new Map();
        this.combinedStream = new Subject();
        this.synthesizedStream = new Subject();

        // Subscriptions
        this.subscriptions = [];

        // Context (video element, canvas, etc.)
        this.context = null;
    }

    /**
     * Register an analyzer to the orchestrator
     * @param {import('../analyzers/base/Analyzer.js').Analyzer} analyzer
     */
    registerAnalyzer(analyzer) {
        if (this.analyzerStreams.has(analyzer.getId())) {
            console.warn(`[EventOrchestrator] Analyzer ${analyzer.getId()} already registered`);
            return;
        }

        const stream = analyzer.getEventStream();
        this.analyzerStreams.set(analyzer.getId(), stream);

        // Subscribe to analyzer events and forward to combined stream
        const subscription = stream.subscribe(event => {
            this.combinedStream.next(event);
        });

        this.subscriptions.push(subscription);
        console.log(`[EventOrchestrator] Registered analyzer: ${analyzer.getId()}`);
    }

    /**
     * Unregister an analyzer
     * @param {string} analyzerId
     */
    unregisterAnalyzer(analyzerId) {
        const stream = this.analyzerStreams.get(analyzerId);
        if (stream) {
            // Find and unsubscribe
            const index = this.subscriptions.findIndex(sub => {
                // Note: RxJS subscriptions don't have a direct way to identify which analyzer they're from
                // In a production system, you'd want to track this better
                return true; // Simplified - would need better tracking
            });
            if (index !== -1) {
                this.subscriptions[index].unsubscribe();
                this.subscriptions.splice(index, 1);
            }
            this.analyzerStreams.delete(analyzerId);
            console.log(`[EventOrchestrator] Unregistered analyzer: ${analyzerId}`);
        }
    }

    /**
     * Set context (video element, canvas, etc.)
     * @param {Object} context
     */
    setContext(context) {
        this.context = context;
    }

    /**
     * Start orchestrating events
     * Buffers events in time windows and emits synthesized events
     */
    start() {
        // Buffer events in time windows
        const bufferedStream = this.combinedStream.pipe(
            bufferTime(this.config.timeWindow)
        );

        // Subscribe to buffered events
        const subscription = bufferedStream.subscribe(events => {
            if (events.length === 0) return;

            // Create synthesized event
            const synthesized = {
                events: events,
                timestamp: Date.now(),
                context: this.context
            };

            // Sort events by priority (higher priority first)
            synthesized.events.sort((a, b) => {
                const priorityA = a.priority || 0;
                const priorityB = b.priority || 0;
                return priorityB - priorityA;
            });

            // Emit synthesized event
            this.synthesizedStream.next(synthesized);
        });

        this.subscriptions.push(subscription);
        console.log('[EventOrchestrator] Started orchestrating events');
    }

    /**
     * Stop orchestrating events
     */
    stop() {
        this.subscriptions.forEach(sub => sub.unsubscribe());
        this.subscriptions = [];
        console.log('[EventOrchestrator] Stopped orchestrating events');
    }

    /**
     * Get the synthesized event stream
     * @returns {import('rxjs').Observable<SynthesizedEvent>}
     */
    getSynthesizedStream() {
        return this.synthesizedStream.asObservable();
    }

    /**
     * Get the combined event stream (unbuffered)
     * @returns {import('rxjs').Observable<AnalyzerEvent>}
     */
    getCombinedStream() {
        return this.combinedStream.asObservable();
    }

    /**
     * Dispose of all resources
     */
    dispose() {
        this.stop();
        this.combinedStream.complete();
        this.synthesizedStream.complete();
        this.analyzerStreams.clear();
    }
}

