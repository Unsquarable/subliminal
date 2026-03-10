import { layer1Config, layer4Config } from '../config/layerBehaviorConfig.js';
import { debugLog } from '../utils/debug';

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
        this.lastFaceDetectedTime = Date.now();
    }

    /**
     * Synthesize events into layered animation parameters
     * @param {Object} synthesizedEvent - From EventOrchestrator
     * @returns {Object} Layered animation parameters
     */
    synthesize(synthesizedEvent) {
        const { events, timestamp } = synthesizedEvent;

        // Group events by type
        const eventsByType = new Map();
        if (events && events.length > 0) {
            events.forEach(event => {
                const type = event.type;
                if (!eventsByType.has(type)) {
                    eventsByType.set(type, []);
                }
                eventsByType.get(type).push(event);
            });
        }

        // Initialize layered state
        // Note: states layer needs layers object, so we initialize it after creating the object
        const layers = {
            mirroring: this.getMirroringLayer(),
            emotions: this.getEmotionsLayer(eventsByType, timestamp),
            meaning: this.getMeaningLayer(eventsByType, timestamp)
        };

        // Add states layer after layers object is created (it needs reference to layers)
        layers.states = this.getStatesLayer(eventsByType, timestamp, layers);

        // Combine layers into final parameters
        const finalParams = this.combineLayers(layers);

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
    getMirroringLayer() {
        const layer = {
            active: true // Mirroring is always active
        };

        // Gaze has been migrated to SignalStore for imperative high-frequency tracking.
        // Breathing, pupil dilation, and natural eyelid openness have also been migrated to SignalStore.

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
        layer.meaningPhase = meaningData.phase || 'instant';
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
            debugLog('App', '[LayeredEventSynthesizer] Layer 3 (Meaning) active:', {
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
    getStatesLayer(eventsByType, timestamp) {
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

        if (hasRecentFace) {
            this.lastFaceDetectedTime = timestamp;
            // Face detected = engaged (no modifications)
            layer.state = 'engaged';
            layer.active = false; // Engaged doesn't modify anything
        } else {
            // Check time since last face
            const timeSinceLastFace = timestamp - this.lastFaceDetectedTime;
            const timeoutMs = layer4Config.states.disengagedTimeoutMs || 1000;

            if (timeSinceLastFace > timeoutMs) {
                // No face detected for > timeout = disengaged
                layer.state = 'disengaged';
                layer.active = true;
            } else {
                // Still within timeout
                layer.state = 'engaged';
                layer.active = false;
            }
        }

        return layer;
    }

    /**
     * Combine all layers into final animation parameters
     */
    combineLayers(layers) {
        const { emotions, meaning, states } = layers;

        // Start with mirroring as base
        const params = {
            // Note: Continuous high-frequency signals (gaze, breathing, pupil, eyelid) 
            // have been migrated to SignalStore for imperative rAF extraction.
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
            meaningAction: meaning.meaning, // Map meaning directly to action (e.g. 'reading', 'yes')
            meaningPhase: meaning.meaningPhase,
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

        // Continuous pupilScale calculation migrated to DynamicEyeLogo rAF loop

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

                // We don't override emotion here if there is a real emotion active
                // but if there isn't, we force the emotion to 'disengaged' so eyelid drooping works
                if (!emotions.active) {
                    params.emotion = 'disengaged';
                    params.emotionActive = true;
                    params.emotionConfidence = 1.0;
                }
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

        // Eyelid positions calculation from continuous mirroring migrated to DynamicEyeLogo rAF loop
        if (!params.isBlinking) {
            // Default discrete fallback if needed (continuous overrides this natively)
            params.upperEyelid = 0.5;
            params.lowerEyelid = 0.5;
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
                upperEyelid: 0.65,
                lowerEyelid: 0.65,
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

