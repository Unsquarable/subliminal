// Note: JSDoc types are used instead of TypeScript type imports

/**
 * Event Synthesizer
 * Prioritizes and combines events into unified animation parameters
 */
export class EventSynthesizer {
    /**
     * @param {Object} config
     * @param {Array<string>} config.priorityOrder - Priority order for event types
     * @param {boolean} config.enableBlending - Whether to blend concurrent animations
     */
    constructor(config = {}) {
        this.priorityOrder = config.priorityOrder || ['blink', 'emotion', 'gaze', 'breathing', 'pupil'];
        this.enableBlending = config.enableBlending !== false;

        // Create priority map for quick lookup
        this.priorityMap = new Map();
        this.priorityOrder.forEach((type, index) => {
            this.priorityMap.set(type, this.priorityOrder.length - index);
        });
    }

    /**
     * Synthesize events into unified animation parameters
     * @param {SynthesizedEvent} synthesizedEvent
     * @returns {Object} Unified animation parameters
     */
    synthesize(synthesizedEvent) {
        const { events, timestamp } = synthesizedEvent;

        if (events.length === 0) {
            return this.getDefaultState();
        }

        // Group events by type
        const eventsByType = new Map();
        events.forEach(event => {
            const type = event.type;
            if (!eventsByType.has(type)) {
                eventsByType.set(type, []);
            }
            eventsByType.get(type).push(event);
        });

        // Process events in priority order
        const result = this.getDefaultState();
        const activeAnimations = [];

        // Process each event type in priority order
        for (const eventType of this.priorityOrder) {
            // For blink, check both 'blink' and 'blink_state' event types
            let typeEvents = eventsByType.get(eventType);
            if (eventType === 'blink') {
                // Also check for 'blink_state' events
                const blinkStateEvents = eventsByType.get('blink_state') || [];
                if (blinkStateEvents.length > 0) {
                    // Combine both types, prioritizing blink_state for current state
                    typeEvents = typeEvents ? [...blinkStateEvents, ...typeEvents] : blinkStateEvents;
                }
            }
            
            if (!typeEvents || typeEvents.length === 0) continue;

            // Get highest priority event of this type (already sorted by orchestrator)
            const primaryEvent = typeEvents[0];

            switch (eventType) {
                case 'blink':
                    this.applyBlinkEvent(result, primaryEvent, typeEvents);
                    // Only add to activeAnimations if actually blinking
                    if (result.isBlinking) {
                        activeAnimations.push('blink');
                    }
                    break;
                case 'emotion':
                    this.applyEmotionEvent(result, primaryEvent, typeEvents);
                    if (primaryEvent.data?.emotion && primaryEvent.data.emotion !== 'neutral') {
                        activeAnimations.push(`emotion:${primaryEvent.data.emotion}`);
                    }
                    break;
                case 'gaze':
                    this.applyGazeEvent(result, primaryEvent, typeEvents);
                    activeAnimations.push('gaze');
                    break;
                case 'breathing':
                    this.applyBreathingEvent(result, primaryEvent, typeEvents);
                    activeAnimations.push('breathing');
                    break;
                case 'pupil':
                    this.applyPupilEvent(result, primaryEvent, typeEvents);
                    activeAnimations.push('pupil');
                    break;
            }
        }

        return {
            parameters: result,
            activeAnimations,
            timestamp
        };
    }

    /**
     * Get default animation state
     * @returns {Object}
     */
    getDefaultState() {
        return {
            upperEyelid: 0.65,
            lowerEyelid: 0.65,
            eyelidOpenness: 0.8,
            pupilScale: 1.0,
            gazeX: 0.5,
            gazeY: 0.5,
            rawGazeX: 0.5,
            rawGazeY: 0.5,
            isBlinking: false,
            breathingPhase: 0.5,
            emotion: 'neutral',
            emotionConfidence: 0,
            emotionActive: false
        };
    }

    /**
     * Apply blink event to result
     * @param {Object} result
     * @param {AnalyzerEvent} primaryEvent
     * @param {Array<AnalyzerEvent>} allEvents
     */
    applyBlinkEvent(result, primaryEvent, allEvents) {
        // Find the most recent blink_state event for current state
        // (blink_state events are more frequent and contain current state)
        const blinkStateEvent = allEvents.find(e => e.type === 'blink_state');
        const blinkCompleteEvent = allEvents.find(e => e.type === 'blink');
        
        // Use blink_state for current isBlinking status (most up-to-date)
        if (blinkStateEvent) {
            result.isBlinking = blinkStateEvent.data?.isBlinking || false;
            result.eyelidOpenness = blinkStateEvent.data?.eyelidOpenness || result.eyelidOpenness;
        } else if (blinkCompleteEvent) {
            // Fallback: if we only have a completion event, blink is done
            result.isBlinking = false;
        }

        // If blinking, override eyelid openness and positions
        if (result.isBlinking) {
            result.eyelidOpenness = 0.0;
            result.upperEyelid = 0.5;
            result.lowerEyelid = 0.5;
        }
    }

    /**
     * Apply emotion event to result
     * @param {Object} result
     * @param {AnalyzerEvent} primaryEvent
     * @param {Array<AnalyzerEvent>} allEvents
     */
    applyEmotionEvent(result, primaryEvent, allEvents) {
        const emotionData = primaryEvent.data;
        if (!emotionData) return;

        result.emotion = emotionData.emotion || 'neutral';
        result.emotionConfidence = emotionData.confidence || 0;

        // Check if emotion should be active (high confidence + sustained duration)
        // Changed to 1 second minimum as per requirements
        const emotionDuration = emotionData.startTime > 0 ? 
            (primaryEvent.timestamp - emotionData.startTime) : 0;
        const minConfidence = 0.6;
        const minDuration = 1000; // 1 second minimum

        result.emotionActive = result.emotionConfidence > minConfidence && 
                              emotionDuration >= minDuration;

        // Emotion-based eyelid positions will be applied by AnimationSynthesizer
        // based on animation config
    }

    /**
     * Apply gaze event to result
     * @param {Object} result
     * @param {AnalyzerEvent} primaryEvent
     * @param {Array<AnalyzerEvent>} allEvents
     */
    applyGazeEvent(result, primaryEvent, allEvents) {
        const gazeData = primaryEvent.data;
        if (gazeData) {
            result.gazeX = gazeData.gazeX || result.gazeX;
            result.gazeY = gazeData.gazeY || result.gazeY;
            // Also include raw gaze for calibration
            result.rawGazeX = gazeData.rawGazeX || result.rawGazeX;
            result.rawGazeY = gazeData.rawGazeY || result.rawGazeY;
        }
    }

    /**
     * Apply breathing event to result
     * @param {Object} result
     * @param {AnalyzerEvent} primaryEvent
     * @param {Array<AnalyzerEvent>} allEvents
     */
    applyBreathingEvent(result, primaryEvent, allEvents) {
        const breathingData = primaryEvent.data;
        if (breathingData) {
            result.breathingPhase = breathingData.breathingPhase || result.breathingPhase;
        }
    }

    /**
     * Apply pupil event to result
     * @param {Object} result
     * @param {AnalyzerEvent} primaryEvent
     * @param {Array<AnalyzerEvent>} allEvents
     */
    applyPupilEvent(result, primaryEvent, allEvents) {
        const pupilData = primaryEvent.data;
        if (pupilData) {
            // Pupil dilation affects scale
            // Map 0-1 dilation to scale multiplier (0.7-1.3)
            const dilation = pupilData.pupilDilation || 0.5;
            result.pupilScale = 0.7 + (dilation * 0.6);
        }
    }
}

