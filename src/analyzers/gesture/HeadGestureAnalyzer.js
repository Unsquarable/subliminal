import { Analyzer } from '../base/Analyzer.js';
import { HeadPoseTracker } from '../../services/gestures/headPoseTracker.js';
import { GestureDetector } from '../../services/gestures/gestureDetector.js';
import { CulturalMapper } from '../../services/gestures/culturalMapper.js';
import { layer3Config } from '../../config/layerBehaviorConfig.js';
import { debugLog, debugWarn, debugError } from '../../utils/debug';

/**
 * Head Gesture Analyzer
 * Detects head gestures (nod, shake, tilt, etc.) and interprets them as semantic meanings
 * Emits 'meaning' events for Layer 3 (Meaning)
 */
export class HeadGestureAnalyzer extends Analyzer {
    constructor(options = {}) {
        super('gesture', {
            enabled: options.enabled !== false,
            priority: options.priority || 60 // Higher than emotions (50) but lower than states (100)
        });

        // Centralized gesture analyzer thresholds (Layer 3 - Meaning)
        this.minConfidence = options.minConfidence || layer3Config.gestures.analyzer.minConfidence;
        this.cooldown = options.cooldown || layer3Config.gestures.analyzer.cooldownMs;
        this.sensitivity = options.sensitivity || layer3Config.gestures.analyzer.sensitivity;

        // Initialize gesture detection components
        this.headPoseTracker = new HeadPoseTracker();
        this.gestureDetector = new GestureDetector({
            sensitivity: this.sensitivity,
            minDuration: layer3Config.gestures.analyzer.gestureMinDurationMs,
        });
        this.culturalMapper = new CulturalMapper();

        // State tracking
        this.lastGestureTime = 0;
        this.lastPoseTime = 0;
        this.poseTrackingInterval = layer3Config.gestures.analyzer.poseTrackingInterval;
        this.frameCount = 0;
        this.poseExtractionCount = 0;
        this.poseExtractionFailures = 0;

        // Per-gesture enablement (for fine-tuning / workbench)
        this.enabledGestures = {
            verticalNod: true,
            horizontalShake: true,
            headTilt: true,
            upwardNod: true,
            headWobble: true,
        };

        // Gesture instance tracking (group micro-events into short/long gestures)
        this.gestureInstances = {};

        debugLog('App', '[HeadGestureAnalyzer] Initialized:', {
            enabled: this.enabled,
            priority: this.defaultPriority,
            minConfidence: this.minConfidence,
            cooldown: this.cooldown,
            sensitivity: this.sensitivity
        });
    }

    /**
     * Enable or disable a specific gesture type (e.g., 'verticalNod', 'horizontalShake')
     * Used by the Finetuning Workbench to isolate individual gestures.
     * @param {string} gestureType
     * @param {boolean} enabled
     */
    setGestureEnabled(gestureType, enabled) {
        if (gestureType in this.enabledGestures) {
            this.enabledGestures[gestureType] = enabled;
        }
    }

    /**
     * Get current enabled/disabled state for gesture types.
     * @returns {Record<string, boolean>}
     */
    getEnabledGestures() {
        return { ...this.enabledGestures };
    }

    /**
     * Process face result and detect head gestures
     * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @returns {Promise<void>}
     */
    async process(faceResult, timestamp) {
        if (!this.enabled) {
            return;
        }

        if (!faceResult.faceLandmarks || !Array.isArray(faceResult.faceLandmarks) || faceResult.faceLandmarks.length === 0) {
            // Debug: log occasionally when landmarks are missing
            if (this.frameCount % 60 === 0) { // Log every ~2 seconds at 30fps
                debugLog('HeadGestureAnalyzer', ' No face landmarks available');
            }
            return;
        }

        // Get the first face's landmarks (MediaPipe returns array of faces)
        const landmarks = faceResult.faceLandmarks[0];
        if (!landmarks || !Array.isArray(landmarks)) {
            return;
        }

        // Performance optimization: only track pose every N frames
        this.frameCount++;
        if (this.frameCount % this.poseTrackingInterval !== 0) {
            return;
        }

        try {
            const now = timestamp || performance.now();

            // First, check if any active gesture instances should be closed due to inactivity
            this.checkForCompletedInstances(now);

            // Extract head pose from landmarks
            this.poseExtractionCount++;
            const pose = this.headPoseTracker.extractPose(landmarks);
            this.currentPose = pose;
            if (!pose) {
                this.poseExtractionFailures++;
                // Log pose extraction failure rate occasionally
                if (this.poseExtractionCount % 60 === 0) { // Every ~2 seconds at 30fps
                    const failureRate = (this.poseExtractionFailures / this.poseExtractionCount * 100).toFixed(1);
                    if (failureRate > 50) {
                        debugWarn('App', '[HeadGestureAnalyzer] High pose extraction failure rate:', {
                            failures: this.poseExtractionFailures,
                            total: this.poseExtractionCount,
                            rate: failureRate + '%'
                        });
                    }
                }
                return;
            }

            // Process pose through gesture detector (micro-event)
            const micro = this.gestureDetector.processFrame(pose);

            if (!micro) {
                return;
            }

            // Respect per-gesture enablement (for fine-tuning)
            if (this.enabledGestures && this.enabledGestures[micro.type] === false) {
                return;
            }

            // Debug: log raw micro-detection occasionally
            if (micro.type === 'verticalNod' || micro.type === 'horizontalShake') {
                debugLog('App', '[HeadGestureAnalyzer] Micro gesture detected:', {
                    type: micro.type,
                    amplitude: micro.amplitude,
                    oscillations: micro.oscillations,
                    frequency: micro.frequency,
                    confidence: micro.confidence,
                    timestamp: micro.timestamp,
                });
            }

            // Update gesture instance state with this micro-event
            this.updateGestureInstance(micro, now);

        } catch (error) {
            // Graceful error handling - don't crash the system
            debugWarn('HeadGestureAnalyzer', ' Error processing gesture:', error);
            this.handleError(error);
        }
    }

    /**
     * Reset analyzer state
     */
    reset() {
        this.headPoseTracker.reset();
        this.gestureDetector.reset();
        this.culturalMapper.reset();
        this.lastGestureTime = 0;
        this.lastPoseTime = 0;
        this.frameCount = 0;
        super.reset();
    }

    /**
     * Update gesture instance state with a new micro-detection.
     * Groups multiple micro-events into a single short/long gesture instance.
     * @param {Object} micro - Micro detection from GestureDetector
     * @param {number} now - Current timestamp
     */
    updateGestureInstance(micro, now) {
        const type = micro.type;
        const cfg = layer3Config.gestures.instanceConfig[type];
        if (!cfg) {
            // Fallback: treat each micro as its own short instance
            this.emitGestureInstance(micro, {
                category: 'short',
                phase: 'instant',
                microCount: 1,
                durationMs: 0,
                avgInterEventMs: 0,
            });
            return;
        }

        let inst = this.gestureInstances[type];
        let isNewInstance = false;
        if (!inst || !inst.active) {
            isNewInstance = true;
            inst = {
                active: true,
                isLong: false,
                emittedBegin: false,
                type,
                startTime: now,
                lastTime: now,
                prevTime: now,
                microCount: 1,
                amplitudeMax: micro.amplitude || 0,
                oscillationsTotal: micro.oscillations || 0,
                intervalSum: 0,
                intervalCount: 0,
                confidenceMax: micro.confidence || 0,
            };
            this.gestureInstances[type] = inst;
        } else {
            inst.microCount += 1;
            inst.amplitudeMax = Math.max(inst.amplitudeMax, micro.amplitude || 0);
            inst.oscillationsTotal = Math.max(
                inst.oscillationsTotal,
                micro.oscillations || inst.oscillationsTotal
            );
            const interval = now - (inst.prevTime || now);
            inst.prevTime = now;
            if (interval > 0) {
                inst.intervalSum += interval;
                inst.intervalCount += 1;
            }
            inst.lastTime = now;
            inst.confidenceMax = Math.max(inst.confidenceMax, micro.confidence || 0);
        }

        const durationMs = inst.lastTime - inst.startTime;

        // Promote to long gesture if thresholds exceeded
        if (!inst.isLong &&
            durationMs >= cfg.long.minDurationMs &&
            inst.microCount >= cfg.long.minMicroCount) {
            inst.isLong = true;

            // If we haven't emitted begin yet, emit it now as long gesture
            if (!inst.emittedBegin) {
                const avgInterEventMs = inst.intervalCount > 0
                    ? inst.intervalSum / inst.intervalCount
                    : 0;

                this.emitGestureInstance(inst, {
                    category: 'long',
                    phase: 'begin',
                    microCount: inst.microCount,
                    durationMs,
                    avgInterEventMs,
                });
                inst.emittedBegin = true;
            }
            // Do not close instance yet; we'll wait for inactivity or max duration
        }

        // IMMEDIATELY EMIT TO ELIMINATE LATENCY
        if (isNewInstance && !inst.emittedBegin) {
            this.emitGestureInstance(inst, {
                category: 'short',
                phase: 'begin',
                microCount: inst.microCount,
                durationMs: 0,
                avgInterEventMs: 0,
            });
            inst.emittedBegin = true;
        }

        // If duration exceeds hard max, close instance now
        if (cfg.long.maxDurationMs && durationMs >= cfg.long.maxDurationMs) {
            this.finalizeInstance(type, now, { forced: true });
        }
    }

    /**
     * Check for gesture instances that should be completed due to inactivity.
     * @param {number} now
     */
    checkForCompletedInstances(now) {
        const instCfg = layer3Config.gestures.instanceConfig;
        if (!this.gestureInstances || !instCfg) return;

        Object.keys(this.gestureInstances).forEach(type => {
            const inst = this.gestureInstances[type];
            const cfg = instCfg[type];
            if (!inst || !inst.active || !cfg) return;

            const inactivityMs = cfg.inactivityMs || 300;
            const sinceLast = now - inst.lastTime;
            if (sinceLast >= inactivityMs) {
                this.finalizeInstance(type, now, { forced: false });
            }
        });
    }

    /**
     * Finalize a gesture instance and emit appropriate short/long events.
     * @param {string} type
     * @param {number} now
     * @param {{forced: boolean}} options
     */
    finalizeInstance(type, now, { forced }) {
        const inst = this.gestureInstances[type];
        const cfg = layer3Config.gestures.instanceConfig[type];
        if (!inst || !inst.active || !cfg) return;

        const durationMs = inst.lastTime - inst.startTime;
        const avgInterEventMs = inst.intervalCount > 0
            ? inst.intervalSum / inst.intervalCount
            : 0;

        // Determine short vs long category for final instance
        let category = 'short';
        if (
            durationMs >= cfg.long.minDurationMs &&
            inst.microCount >= cfg.long.minMicroCount
        ) {
            category = 'long';
        }

        // Apply confidence and cooldown at instance level
        const instanceConfidence = inst.confidenceMax || 0;

        // For short gestures (yes/no), be more permissive: rely mainly on detector thresholds.
        // Only enforce a very low floor to avoid pure noise.
        const minInstanceConfidence = category === 'short' ? Math.min(this.minConfidence, 0.2) : this.minConfidence;
        if (instanceConfidence < minInstanceConfidence) {
            debugLog('App', '[HeadGestureAnalyzer] Instance dropped (low confidence):', {
                type,
                category,
                instanceConfidence: instanceConfidence.toFixed(2),
                minRequired: minInstanceConfidence.toFixed(2),
                microCount: inst.microCount,
                durationMs,
            });
            inst.active = false;
            return;
        }

        if (now - this.lastGestureTime < this.cooldown) {
            debugLog('App', '[HeadGestureAnalyzer] Instance dropped (cooldown):', {
                type,
                category,
                timeSinceLast: (now - this.lastGestureTime).toFixed(0) + 'ms',
                cooldown: this.cooldown + 'ms',
            });
            inst.active = false;
            return;
        }

        if (category === 'short') {
            // We now emit a 'begin' phase immediately for zero-latency.
            // On finalize, we emit 'end' (or 'instant' if begin was skipped).
            this.emitGestureInstance(inst, {
                category: 'short',
                phase: inst.emittedBegin ? 'end' : 'instant',
                microCount: inst.microCount,
                durationMs,
                avgInterEventMs,
            });
        } else {
            // Long gesture: ensure we have a begin and end
            if (!inst.emittedBegin) {
                this.emitGestureInstance(inst, {
                    category: 'long',
                    phase: 'begin',
                    microCount: inst.microCount,
                    durationMs,
                    avgInterEventMs,
                });
            }

            this.emitGestureInstance(inst, {
                category: 'long',
                phase: 'end',
                microCount: inst.microCount,
                durationMs,
                avgInterEventMs,
            });
        }

        inst.active = false;
        this.lastGestureTime = now;
    }

    /**
     * Emit a meaning event for a completed gesture instance.
     * @param {Object} instOrMicro - gesture instance or micro event
     * @param {Object} meta - { category, phase, microCount, durationMs, avgInterEventMs }
     */
    emitGestureInstance(instOrMicro, meta) {
        const type = instOrMicro.type;
        const amplitude = instOrMicro.amplitudeMax || instOrMicro.amplitude || 0;
        const oscillations = instOrMicro.oscillationsTotal || instOrMicro.oscillations || 0;
        const frequency = instOrMicro.frequency || 0;
        const confidence = instOrMicro.confidenceMax || instOrMicro.confidence || 0;

        const gestureForMapping = {
            type,
            amplitude,
            oscillations,
            frequency,
            confidence,
            microCount: meta.microCount,
            durationMs: meta.durationMs,
            avgInterEventMs: meta.avgInterEventMs,
            category: meta.category,
            phase: meta.phase,
        };

        // Interpret gesture meaning using cultural mapper
        const interpreted = this.culturalMapper.interpret(gestureForMapping);
        if (!interpreted || !interpreted.meaning) {
            debugLog('App', '[HeadGestureAnalyzer] Gesture instance has no meaning:', {
                type,
                category: meta.category,
                phase: meta.phase,
                microCount: meta.microCount,
                durationMs: meta.durationMs,
            });
            return;
        }

        const now = performance.now();

        const eventPayload = {
            type: 'meaning',
            timestamp: now,
            data: {
                meaning: interpreted.meaning,
                gestureType: interpreted.type,
                confidence: interpreted.confidence || confidence,
                ambiguous: interpreted.ambiguous || false,
                alternativeMeaning: interpreted.alternativeMeaning || null,
                speed: interpreted.speed || gestureForMapping.speed || 'normal',
                culturalContext: interpreted.culturalContext || 'neutral',
                category: meta.category,
                phase: meta.phase,
                microCount: meta.microCount,
                durationMs: meta.durationMs,
                avgInterEventMs: meta.avgInterEventMs,
                gestureData: {
                    amplitude,
                    oscillations,
                    frequency,
                },
            },
            confidence: interpreted.confidence || confidence,
            priority: this.defaultPriority,
        };

        debugLog('App', '[HeadGestureAnalyzer] Emitting meaning event:', {
            meaning: eventPayload.data.meaning,
            gestureType: eventPayload.data.gestureType,
            category: eventPayload.data.category,
            phase: eventPayload.data.phase,
            microCount: eventPayload.data.microCount,
            durationMs: eventPayload.data.durationMs,
            confidence: eventPayload.data.confidence,
        });

        this.emitEvent(eventPayload);
    }

    /**
     * Set manual cultural context (for user override)
     * @param {string} context - 'western' | 'bulgarian' | 'greek' | 'southAsian'
     */
    setCulturalContext(context) {
        this.culturalMapper.setManualContext(context);
    }

    /**
     * Clear manual cultural context (return to behavioral inference)
     */
    clearCulturalContext() {
        this.culturalMapper.clearManualContext();
    }

    /**
     * Get current cultural context information
     * @returns {Object}
     */
    getCulturalContext() {
        return this.culturalMapper.getInferredContext();
    }

    /**
     * Manually trigger a meaning event (for testing/debugging)
     * @param {string} meaning - 'yes', 'no', 'uncertain', 'greeting', 'respect'
     */
    triggerMeaning(meaning) {
        if (!this.enabled) {
            debugWarn('HeadGestureAnalyzer', ' Cannot trigger meaning - analyzer is disabled');
            return;
        }

        const now = performance.now();

        // Map meaning to gesture type for consistency
        const meaningToGestureType = {
            'yes': 'verticalNod',
            'no': 'horizontalShake',
            'uncertain': 'headTilt',
            'greeting': 'upwardNod',
            'respect': 'headBow'
        };

        const gestureType = meaningToGestureType[meaning] || 'verticalNod';

        debugLog('App', '[HeadGestureAnalyzer] Manual meaning trigger:', {
            meaning,
            gestureType,
            enabled: this.enabled,
            eventSubject: !!this.eventSubject
        });

        // Emit meaning event directly (bypasses pose extraction and gesture detection)
        try {
            this.emitEvent({
                type: 'meaning',
                timestamp: now,
                data: {
                    meaning: meaning,
                    gestureType: gestureType,
                    confidence: 1.0, // Manual trigger = full confidence
                    ambiguous: false,
                    alternativeMeaning: null,
                    speed: 'normal',
                    culturalContext: 'neutral',
                    gestureData: {
                        manual: true // Flag to indicate manual trigger
                    }
                },
                confidence: 1.0,
                priority: this.defaultPriority
            });
            debugLog('HeadGestureAnalyzer', ' Meaning event emitted successfully');
        } catch (error) {
            debugError('HeadGestureAnalyzer', ' Error emitting meaning event:', error);
        }
    }
}

