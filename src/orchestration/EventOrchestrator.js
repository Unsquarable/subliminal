import { Subject, merge, bufferTime, filter } from 'rxjs';
import { layerConfig, getAllLayerIds } from '../config/layerBehaviorConfig.js';
import { orchestratorConfig } from '../config/layerBehaviorConfig.js';
import { debugLog, debugWarn } from '../utils/debug';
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
            // Use centralized defaults from layerBehaviorConfig, allow per-instance override
            timeWindow: config.timeWindow || orchestratorConfig.timeWindowMs,
            priorityOrder: config.priorityOrder || orchestratorConfig.priorityOrder,
            enableBlending: config.enableBlending !== false && orchestratorConfig.enableBlending,
            maxEventAgeMs: config.maxEventAgeMs || 500 // TTL for events to prevent backlogs
        };

        // Event streams
        this.analyzerStreams = new Map();
        this.combinedStream = new Subject();
        this.synthesizedStream = new Subject();

        // Subscriptions
        this.subscriptions = [];

        // Context (video element, canvas, etc.)
        this.context = null;

        // Layer enablement state - initialized from layerConfig
        this.layersEnabled = {};
        getAllLayerIds().forEach(layerId => {
            this.layersEnabled[layerId] = true; // All layers enabled by default
        });

        // Filtered stream (filters events based on layer enablement)
        this.filteredStream = new Subject();
        this.filteringSubscription = null;
    }

    /**
     * Check if an event should be allowed based on layer enablement
     * Uses dynamic layer configuration (not hardcoded)
     * @param {Object} event
     * @returns {boolean}
     */
    shouldAllowEvent(event) {
        const eventType = event.type;

        // Dynamically check which layers this event type belongs to (from layerConfig)
        // An event is allowed if it belongs to at least ONE enabled layer.
        // This prevents events that are shared across layers (e.g. blink in layer0+layer4)
        // from being dropped just because another owning layer is disabled.
        let belongsToAnyLayer = false;
        let allowedByAtLeastOneLayer = false;

        for (const layerId of getAllLayerIds()) {
            const layer = layerConfig[layerId];
            if (layer && layer.eventTypes.includes(eventType)) {
                belongsToAnyLayer = true;
                if (this.layersEnabled[layerId]) {
                    allowedByAtLeastOneLayer = true;
                }
            }
        }

        // If event is not mapped to any layer, let it pass.
        if (!belongsToAnyLayer) {
            return true;
        }

        // If mapped, allow only if at least one owning layer is enabled.
        return allowedByAtLeastOneLayer;
    }

    /**
     * Set layer enablement (filters events from RxJS streams)
     * @param {string} layerId - 'layer0', 'layer1', 'layer3', 'layer4'
     * @param {boolean} enabled
     */
    setLayerEnabled(layerId, enabled) {
        this.layersEnabled[layerId] = enabled;
        debugLog('EventOrchestrator', ` Layer ${layerId} ${enabled ? 'enabled' : 'disabled'}`);
    }

    /**
     * Register an analyzer to the orchestrator
     * @param {import('../analyzers/base/Analyzer.js').Analyzer} analyzer
     */
    registerAnalyzer(analyzer) {
        if (this.analyzerStreams.has(analyzer.getId())) {
            debugWarn('EventOrchestrator', ` Analyzer ${analyzer.getId()} already registered`);
            return;
        }

        const stream = analyzer.getEventStream();
        this.analyzerStreams.set(analyzer.getId(), stream);

        // Subscribe to analyzer events and forward to combined stream
        const subscription = stream.subscribe(event => {
            if (event.type === 'meaning') {
                debugLog('App', '[EventOrchestrator] Received meaning event from analyzer:', {
                    analyzerId: analyzer.getId(),
                    eventType: event.type,
                    meaning: event.data?.meaning
                });
            }
            this.combinedStream.next(event);
        });

        this.subscriptions.push(subscription);
        debugLog('EventOrchestrator', ` Registered analyzer: ${analyzer.getId()}`);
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
            debugLog('EventOrchestrator', ` Unregistered analyzer: ${analyzerId}`);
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
        // Set up filtering subscription (if not already set up)
        if (!this.filteringSubscription) {
            this.filteringSubscription = this.combinedStream.subscribe(event => {
                if (event.type === 'meaning') {
                    debugLog('App', '[EventOrchestrator] Processing meaning event in combined stream:', {
                        eventType: event.type,
                        meaning: event.data?.meaning,
                        allowed: this.shouldAllowEvent(event)
                    });
                }
                if (this.shouldAllowEvent(event)) {
                    if (event.type === 'meaning') {
                        debugLog('EventOrchestrator', ' Meaning event passed filter, forwarding to buffered stream');
                    }
                    this.filteredStream.next(event);
                } else {
                    if (event.type === 'meaning') {
                        debugLog('EventOrchestrator', ' Meaning event filtered out (layer disabled)');
                    }
                }
            });
            this.subscriptions.push(this.filteringSubscription);
        }

        // Buffer filtered events in time windows
        const bufferedStream = this.filteredStream.pipe(
            bufferTime(this.config.timeWindow)
        );

        // Subscribe to buffered events
        const subscription = bufferedStream.subscribe(rawEvents => {
            if (rawEvents.length === 0) return;

            const now = performance.now();

            // Apply TTL filtering to drop stale events (prevents non-responsive latency/backlogs)
            const events = rawEvents.filter(event => {
                const age = now - event.timestamp;
                if (age > this.config.maxEventAgeMs) {
                    debugWarn('EventOrchestrator', ` Dropped stale event: ${event.type} (age: ${age}ms > TTL: ${this.config.maxEventAgeMs}ms)`);
                    return false;
                }
                return true;
            });

            if (events.length === 0) return;

            // Check if there are meaning events
            const meaningEvents = events.filter(e => e.type === 'meaning');
            if (meaningEvents.length > 0) {
                debugLog('App', '[EventOrchestrator] Buffered meaning events:', {
                    count: meaningEvents.length,
                    meanings: meaningEvents.map(e => e.data?.meaning)
                });
            }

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
            if (meaningEvents.length > 0) {
                debugLog('EventOrchestrator', ' Emitting synthesized event with meaning events');
            }
            this.synthesizedStream.next(synthesized);
        });

        this.subscriptions.push(subscription);
        debugLog('EventOrchestrator', ' Started orchestrating events');
    }

    /**
     * Stop orchestrating events
     */
    stop() {
        this.subscriptions.forEach(sub => sub.unsubscribe());
        this.subscriptions = [];
        debugLog('EventOrchestrator', ' Stopped orchestrating events');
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

