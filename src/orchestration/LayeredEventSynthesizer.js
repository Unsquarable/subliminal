import { layer1Config } from '../config/layerBehaviorConfig.js';

/**
 * Layered Event Synthesizer
 * Implements hierarchical animation layers:
 * - Layer 0: Mirroring (base) - eye landmarks, pupil, gaze, breathing
 * - Layer 1: Emotions - only when sustained 1s+
 * - Layer 3: Meaning - future implementation
 * - Layer 4: States - engaged/disengaged/blinking (disengaged = wandering, blinking = eye closure)
 */
export class LayeredEventSynthesizer {
    constructor(config = {}) {
        // Use centralized emotion gating thresholds, allow per-instance overrides
        this.emotionMinDuration = config.emotionMinDuration || layer1Config.emotions.minDurationMs;
        this.emotionMinConfidence = config.emotionMinConfidence || layer1Config.emotions.minConfidence;
    }

    /**
     * Synthesize events into layered animation parameters
     * @param {Object} synthesizedEvent - From EventOrchestrator
     * @returns {Object} Layered animation parameters
     */
    synthesize(synthesizedEvent) {
        const { events, timestamp } = synthesizedEvent;

        if (events.length === 0) {
            return this.getDefaultLayeredState();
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

        // Initialize layered state
        // Note: states layer needs layers object, so we initialize it after creating the object
        const layers = {
            mirroring: this.getMirroringLayer(eventsByType, timestamp),
            emotions: this.getEmotionsLayer(eventsByType, timestamp),
            meaning: this.getMeaningLayer(eventsByType, timestamp)
        };
        
        // Add states layer after layers object is created (it needs reference to layers)
        layers.states = this.getStatesLayer(eventsByType, timestamp, layers);

        // Combine layers into final parameters
        const finalParams = this.combineLayers(layers, timestamp);

        return {
            parameters: finalParams,
            layers: layers,
            activeAnimations: this.getActiveAnimations(layers),
            timestamp
        };
    }

    /**
     * Layer 0: Mirroring (Base)
     * Eye landmarks, pupil dilation, gaze, breathing
     * Always active - provides foundation for all other layers
     * Note: Blinking is handled in Layer 4 (States)
     */
    getMirroringLayer(eventsByType, timestamp) {
        const layer = {
            eyelidOpenness: 0.8, // Default (from blendshapes, excluding blink)
            pupilDilation: 0.5,  // Default
            gazeX: 0.5,
            gazeY: 0.5,
            rawGazeX: 0.5,
            rawGazeY: 0.5,
            breathingRate: 15,   // Default BPM
            breathingPhase: 0.5, // Default phase (0-1)
            active: true // Mirroring is always active
        };

        // Eyelid openness from blendshapes (but not blink state - that's in Layer 4)
        const blinkStateEvents = eventsByType.get('blink_state') || [];
        if (blinkStateEvents.length > 0) {
            const latestBlink = blinkStateEvents[blinkStateEvents.length - 1];
            // Only extract eyelidOpenness when NOT blinking (blink handled in Layer 4)
            if (!latestBlink.data?.isBlinking) {
                layer.eyelidOpenness = latestBlink.data?.eyelidOpenness || layer.eyelidOpenness;
            }
        }

        // Gaze (mirroring)
        const gazeEvents = eventsByType.get('gaze') || [];
        if (gazeEvents.length > 0) {
            const latestGaze = gazeEvents[gazeEvents.length - 1];
            const gazeData = latestGaze.data;
            if (gazeData) {
                layer.gazeX = gazeData.gazeX || layer.gazeX;
                layer.gazeY = gazeData.gazeY || layer.gazeY;
                layer.rawGazeX = gazeData.rawGazeX || layer.rawGazeX;
                layer.rawGazeY = gazeData.rawGazeY || layer.rawGazeY;
            }
        }

        // Pupil dilation (mirroring)
        const pupilEvents = eventsByType.get('pupil_dilation') || [];
        if (pupilEvents.length > 0) {
            const latestPupil = pupilEvents[pupilEvents.length - 1];
            const pupilData = latestPupil.data;
            if (pupilData) {
                layer.pupilDilation = pupilData.pupilDilation || layer.pupilDilation;
            }
        }

        // Breathing rate and phase (mirroring - for pulsing animation)
        const breathingEvents = eventsByType.get('breathing') || [];
        if (breathingEvents.length > 0) {
            const latestBreathing = breathingEvents[breathingEvents.length - 1];
            const breathingData = latestBreathing.data;
            if (breathingData) {
                layer.breathingRate = breathingData.breathingRate || layer.breathingRate;
                layer.breathingPhase = breathingData.breathingPhase || layer.breathingPhase;
            }
        }

        return layer;
    }

    /**
     * Layer 1: Emotions
     * Only active when consistently recorded for 1s+
     */
    getEmotionsLayer(eventsByType, timestamp) {
        const layer = {
            emotion: 'neutral',
            confidence: 0,
            active: false,
            duration: 0
        };

        const emotionEvents = eventsByType.get('emotion') || [];
        if (emotionEvents.length === 0) {
            return layer;
        }

        // Get most recent emotion event
        const latestEmotion = emotionEvents[emotionEvents.length - 1];
        const emotionData = latestEmotion.data;
        
        if (!emotionData) {
            return layer;
        }

        layer.emotion = emotionData.emotion || 'neutral';
        layer.confidence = emotionData.confidence || 0;

        // Calculate duration
        if (emotionData.startTime > 0) {
            layer.duration = timestamp - emotionData.startTime;
        }

        // Only activate if sustained for 1s+ and high confidence
        layer.active = layer.confidence >= this.emotionMinConfidence && 
                      layer.duration >= this.emotionMinDuration &&
                      layer.emotion !== 'neutral';

        return layer;
    }

    /**
     * Layer 3: Meaning
     * Head gesture meanings (yes, no, uncertain, greeting, respect)
     */
    getMeaningLayer(eventsByType, timestamp) {
        const layer = {
            meaning: null, // 'yes', 'no', 'uncertain', 'greeting', 'respect', null
            gestureType: null, // Original gesture type
            confidence: 0,
            active: false,
            ambiguous: false,
            alternativeMeaning: null,
            culturalContext: 'neutral',
            speed: 'normal'
        };

        const meaningEvents = eventsByType.get('meaning') || [];
        if (meaningEvents.length === 0) {
            return layer;
        }

        // Get most recent meaning event
        const latestMeaning = meaningEvents[meaningEvents.length - 1];
        const meaningData = latestMeaning.data;
        
        if (!meaningData) {
            return layer;
        }

        layer.meaning = meaningData.meaning;
        layer.gestureType = meaningData.gestureType;
        layer.confidence = meaningData.confidence || 0;
        layer.ambiguous = meaningData.ambiguous || false;
        layer.alternativeMeaning = meaningData.alternativeMeaning;
        layer.culturalContext = meaningData.culturalContext || 'neutral';
        layer.speed = meaningData.speed || 'normal';

        // Only activate if confidence is high enough and meaning is not null
        // Use gesture's own confidence (already validated by HeadGestureAnalyzer)
        layer.active = layer.confidence >= 0.3 && layer.meaning !== null;

        // Debug logging when meaning is active
        if (layer.active) {
            console.log('[LayeredEventSynthesizer] Layer 3 (Meaning) active:', {
                meaning: layer.meaning,
                gestureType: layer.gestureType,
                confidence: layer.confidence.toFixed(2),
                speed: layer.speed
            });
        }

        return layer;
    }

    /**
     * Layer 4: States
     * Engaged/Disengaged/Blinking states
     * - Disengaged = wandering gaze (already implemented as "bored" behavior)
     * - Engaged = no modifications (default state)
     * - Blinking = eye closure (highest priority, overrides other layers)
     */
    getStatesLayer(eventsByType, timestamp, layers) {
        const layer = {
            state: 'engaged', // Default
            active: false
        };

        // Check for blinking state (highest priority)
        const blinkStateEvents = eventsByType.get('blink_state') || [];
        const blinkCompleteEvents = eventsByType.get('blink') || [];
        
        if (blinkStateEvents.length > 0) {
            const latestBlink = blinkStateEvents[blinkStateEvents.length - 1];
            layer.isBlinking = latestBlink.data?.isBlinking || false;
        } else if (blinkCompleteEvents.length > 0) {
            // If we only have completion event, blink is done
            layer.isBlinking = false;
        }

        // If blinking, that's the state (highest priority)
        if (layer.isBlinking) {
            layer.state = 'blinking';
            layer.active = true;
            return layer;
        }

        // Check if face is detected (from mirroring layer)
        // If no gaze events or face not detected for > 1s, disengaged
        const gazeEvents = eventsByType.get('gaze') || [];
        
        // Check if we have recent face detection
        const hasRecentFace = gazeEvents.length > 0 || blinkStateEvents.length > 0;
        
        if (!hasRecentFace) {
            // Check time since last event
            const allEvents = [...gazeEvents, ...blinkStateEvents];
            if (allEvents.length > 0) {
                const lastEvent = allEvents[allEvents.length - 1];
                const timeSinceLastEvent = timestamp - lastEvent.timestamp;
                
                if (timeSinceLastEvent > 1000) {
                    // No face detected for > 1s = disengaged
                    layer.state = 'disengaged';
                    layer.active = true;
                }
            } else {
                // No events at all = disengaged
                layer.state = 'disengaged';
                layer.active = true;
            }
        } else {
            // Face detected = engaged (no modifications)
            layer.state = 'engaged';
            layer.active = false; // Engaged doesn't modify anything
        }

        return layer;
    }

    /**
     * Combine all layers into final animation parameters
     */
    combineLayers(layers, timestamp) {
        const { mirroring, emotions, meaning, states } = layers;

        // Start with mirroring as base
        const params = {
            // Mirroring (base layer)
            eyelidOpenness: mirroring.eyelidOpenness,
            pupilDilation: mirroring.pupilDilation,
            gazeX: mirroring.gazeX,
            gazeY: mirroring.gazeY,
            rawGazeX: mirroring.rawGazeX,
            rawGazeY: mirroring.rawGazeY,
            breathingRate: mirroring.breathingRate,
            breathingPhase: mirroring.breathingPhase,
            
            // Movements (enhance mirroring)
            eyeRollX: null,
            eyeRollY: null,
            eyeRollIntensity: 0,
            
            // Emotions (combine with mirroring)
            emotion: emotions.emotion,
            emotionConfidence: emotions.confidence,
            emotionActive: emotions.active,
            emotionDuration: emotions.duration,
            
            // Meaning (Layer 3 - head gesture meanings)
            meaning: meaning.meaning,
            meaningActive: meaning.active,
            meaningGestureType: meaning.gestureType,
            meaningConfidence: meaning.confidence,
            meaningAmbiguous: meaning.ambiguous,
            meaningAlternativeMeaning: meaning.alternativeMeaning,
            meaningCulturalContext: meaning.culturalContext,
            meaningSpeed: meaning.speed,
            
            // Derived values
            upperEyelid: 0.65,
            lowerEyelid: 0.65,
            pupilScale: 1.0
        };

        // Apply emotions (Layer 1) - combine with mirroring
        // NO predefined combinations - just merge descriptors using blend modes
        if (emotions.active) {
            // Emotion descriptors will be merged by AnimationSynthesizer
            // using lerp blend mode (70% emotion, 30% base)
            // This automatically creates any combination:
            // - tired + narrow eyelids (from mirroring) = narrow tired eyes
            // All computed automatically from descriptors!
        }

        // Calculate pupil scale from dilation (mirroring)
        params.pupilScale = 0.7 + (params.pupilDilation * 0.6);

        // Apply states (Layer 4) - highest priority, can override everything
        if (states.active) {
            if (states.state === 'blinking') {
                // Blinking overrides everything
                params.isBlinking = true;
                params.eyelidOpenness = 0.0;
                params.upperEyelid = 0.5;
                params.lowerEyelid = 0.5;
            } else if (states.state === 'disengaged') {
                // Disengaged state: trigger wandering gaze
                params.isDisengaged = true;
                params.wanderGaze = true;
                // Component will handle random gaze targets every 2s
            } else {
                // Engaged: no modifications
                params.isDisengaged = false;
                params.wanderGaze = false;
            }
        } else {
            // Engaged state (default)
            params.isDisengaged = false;
            params.wanderGaze = false;
            params.isBlinking = false;
        }

        // Calculate eyelid positions from mirroring (base)
        // This is the default - emotions will modify this
        // Only if not blinking (blinking handled above)
        if (!params.isBlinking) {
            // Map eyelidOpenness (0.2-1.0) to positions
            const normalizedOpenness = (params.eyelidOpenness - 0.2) / 0.8;
            params.upperEyelid = Math.max(0, Math.min(1, normalizedOpenness));
            params.lowerEyelid = params.upperEyelid; // Symmetric for natural movement
        }

        return params;
    }

    /**
     * Get list of active animations
     */
    getActiveAnimations(layers) {
        const active = [];
        
        if (layers.mirroring.active) {
            active.push('gaze', 'pupil', 'breathing');
        }
        
        if (layers.states.active && layers.states.state === 'blinking') {
            active.push('blink');
        }
        
        if (layers.emotions.active) {
            active.push(`emotion:${layers.emotions.emotion}`);
        }
        
        if (layers.meaning.active) {
            active.push(`meaning:${layers.meaning.meaning}`);
        }
        
        if (layers.states.active && layers.states.state === 'disengaged') {
            active.push('disengaged');
        }
        
        return active;
    }

    /**
     * Get default layered state
     */
    getDefaultLayeredState() {
        return {
            parameters: {
                eyelidOpenness: 0.8,
                pupilDilation: 0.5,
                gazeX: 0.5,
                gazeY: 0.5,
            rawGazeX: 0.5,
            rawGazeY: 0.5,
            breathingRate: 15,
            breathingPhase: 0.5,
            upperEyelid: 0.65,
            lowerEyelid: 0.65,
            pupilScale: 1.0,
            emotion: 'neutral',
            emotionConfidence: 0,
            emotionActive: false,
            emotionDuration: 0,
            eyeRollX: null,
            eyeRollY: null,
            eyeRollIntensity: 0
            },
            layers: {
                mirroring: { active: true },
                emotions: { active: false },
                meaning: { active: false },
                states: { active: false, state: 'engaged', isBlinking: false }
            },
            activeAnimations: ['gaze', 'pupil'],
            timestamp: Date.now()
        };
    }
}

