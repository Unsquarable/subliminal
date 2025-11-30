import { Analyzer } from '../base/Analyzer.js';
import { HeadPoseTracker } from '../../services/gestures/headPoseTracker.js';
import { GestureDetector } from '../../services/gestures/gestureDetector.js';
import { CulturalMapper } from '../../services/gestures/culturalMapper.js';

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

        this.minConfidence = options.minConfidence || 0.7;
        this.cooldown = options.cooldown || 500; // ms between gesture detections
        this.sensitivity = options.sensitivity || 0.7;

        // Initialize gesture detection components
        this.headPoseTracker = new HeadPoseTracker();
        this.gestureDetector = new GestureDetector({
            sensitivity: this.sensitivity,
            minDuration: 300
        });
        this.culturalMapper = new CulturalMapper();

        // State tracking
        this.lastGestureTime = 0;
        this.lastPoseTime = 0;
        this.poseTrackingInterval = 2; // Track pose every N frames (for performance)
        this.frameCount = 0;

        console.log('[HeadGestureAnalyzer] Initialized:', {
            enabled: this.enabled,
            priority: this.defaultPriority,
            minConfidence: this.minConfidence,
            cooldown: this.cooldown,
            sensitivity: this.sensitivity
        });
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

        if (!faceResult.faceLandmarks || !Array.isArray(faceResult.faceLandmarks)) {
            // Debug: log occasionally when landmarks are missing
            if (this.frameCount % 60 === 0) { // Log every ~2 seconds at 30fps
                console.log('[HeadGestureAnalyzer] No face landmarks available');
            }
            return;
        }

        // Performance optimization: only track pose every N frames
        this.frameCount++;
        if (this.frameCount % this.poseTrackingInterval !== 0) {
            return;
        }

        try {
            // Extract head pose from landmarks
            const pose = this.headPoseTracker.extractPose(faceResult.faceLandmarks);
            if (!pose) {
                // Pose extraction failed - this is normal during head movement
                // Don't log too frequently to avoid spam
                // The HeadPoseTracker will log details if needed
                return;
            }

            // Process pose through gesture detector
            const detectedGesture = this.gestureDetector.processFrame(pose);
            
            if (!detectedGesture) {
                return;
            }

            // Debug: log when gesture is detected (before filtering)
            console.log('[HeadGestureAnalyzer] Raw gesture detected:', {
                type: detectedGesture.type,
                confidence: detectedGesture.confidence?.toFixed(2),
                speed: detectedGesture.speed
            });

            // Check cooldown to prevent duplicate detections
            const now = timestamp || performance.now();
            if (now - this.lastGestureTime < this.cooldown) {
                console.log('[HeadGestureAnalyzer] Gesture skipped (cooldown):', {
                    timeSinceLast: (now - this.lastGestureTime).toFixed(0) + 'ms',
                    cooldown: this.cooldown + 'ms'
                });
                return;
            }

            // Check confidence threshold
            if (detectedGesture.confidence < this.minConfidence) {
                console.log('[HeadGestureAnalyzer] Gesture skipped (low confidence):', {
                    confidence: detectedGesture.confidence.toFixed(2),
                    minRequired: this.minConfidence
                });
                return;
            }

            // Interpret gesture meaning using cultural mapper
            const interpreted = this.culturalMapper.interpret(detectedGesture);
            
            if (!interpreted || !interpreted.meaning) {
                console.log('[HeadGestureAnalyzer] Gesture skipped (no meaning):', {
                    interpreted: interpreted ? 'exists' : 'null',
                    meaning: interpreted?.meaning
                });
                return;
            }

            // Update last gesture time
            this.lastGestureTime = now;

            // Emit meaning event
            this.emitEvent({
                type: 'meaning',
                timestamp: now,
                data: {
                    meaning: interpreted.meaning,
                    gestureType: interpreted.type,
                    confidence: interpreted.confidence || detectedGesture.confidence,
                    ambiguous: interpreted.ambiguous || false,
                    alternativeMeaning: interpreted.alternativeMeaning || null,
                    speed: detectedGesture.speed || 'normal',
                    culturalContext: interpreted.culturalContext || 'neutral',
                    gestureData: {
                        amplitude: detectedGesture.amplitude,
                        oscillations: detectedGesture.oscillations,
                        frequency: detectedGesture.frequency,
                        direction: detectedGesture.direction,
                        angle: detectedGesture.angle
                    }
                },
                confidence: interpreted.confidence || detectedGesture.confidence,
                priority: this.defaultPriority
            });

            // Debug logging (only on gesture detection)
            console.log('[HeadGestureAnalyzer] Gesture Detected:', {
                gestureType: interpreted.type,
                meaning: interpreted.meaning,
                confidence: interpreted.confidence.toFixed(2),
                ambiguous: interpreted.ambiguous,
                speed: detectedGesture.speed
            });

        } catch (error) {
            // Graceful error handling - don't crash the system
            console.warn('[HeadGestureAnalyzer] Error processing gesture:', error);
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
            console.warn('[HeadGestureAnalyzer] Cannot trigger meaning - analyzer is disabled');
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

        console.log('[HeadGestureAnalyzer] Manual meaning trigger:', { 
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
            console.log('[HeadGestureAnalyzer] Meaning event emitted successfully');
        } catch (error) {
            console.error('[HeadGestureAnalyzer] Error emitting meaning event:', error);
        }
    }
}

