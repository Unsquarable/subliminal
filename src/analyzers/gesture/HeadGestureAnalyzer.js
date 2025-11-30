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

        this.minConfidence = options.minConfidence || 0.3; // Lowered from 0.5 to 0.3 for better detection of subtle gestures
        this.cooldown = options.cooldown || 400; // Reduced from 800ms to 400ms to allow rapid gestures
        this.sensitivity = options.sensitivity || 0.7;

        // Initialize gesture detection components
        this.headPoseTracker = new HeadPoseTracker();
        this.gestureDetector = new GestureDetector({
            sensitivity: this.sensitivity,
            minDuration: 200 // Reduced from 300ms for faster detection
        });
        this.culturalMapper = new CulturalMapper();

        // State tracking
        this.lastGestureTime = 0;
        this.lastPoseTime = 0;
        this.poseTrackingInterval = 1; // Track pose every frame for better gesture detection (was 2)
        this.frameCount = 0;
        this.poseExtractionCount = 0;
        this.poseExtractionFailures = 0;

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

        if (!faceResult.faceLandmarks || !Array.isArray(faceResult.faceLandmarks) || faceResult.faceLandmarks.length === 0) {
            // Debug: log occasionally when landmarks are missing
            if (this.frameCount % 60 === 0) { // Log every ~2 seconds at 30fps
                console.log('[HeadGestureAnalyzer] No face landmarks available');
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
            // Extract head pose from landmarks
            this.poseExtractionCount++;
            const pose = this.headPoseTracker.extractPose(landmarks);
            if (!pose) {
                this.poseExtractionFailures++;
                // Log pose extraction failure rate occasionally
                if (this.poseExtractionCount % 60 === 0) { // Every ~2 seconds at 30fps
                    const failureRate = (this.poseExtractionFailures / this.poseExtractionCount * 100).toFixed(1);
                    if (failureRate > 50) {
                        console.warn('[HeadGestureAnalyzer] High pose extraction failure rate:', {
                            failures: this.poseExtractionFailures,
                            total: this.poseExtractionCount,
                            rate: failureRate + '%'
                        });
                    }
                }
                return;
            }

            // Process pose through gesture detector
            const detectedGesture = this.gestureDetector.processFrame(pose);
            
            if (!detectedGesture) {
                // Log occasionally to see if gestures are being detected but filtered
                if (this.frameCount % 90 === 0) { // Every ~3 seconds
                    const poseHistorySize = this.gestureDetector.poseHistory.size();
                    console.log('[HeadGestureAnalyzer] No gesture detected:', {
                        poseHistorySize,
                        hasPose: !!pose,
                        pitch: pose?.pitch?.toFixed(1),
                        yaw: pose?.yaw?.toFixed(1),
                        roll: pose?.roll?.toFixed(1)
                    });
                }
                return;
            }

            // Debug: log when gesture is detected (before filtering)
            console.log('[HeadGestureAnalyzer] Raw gesture detected:', {
                type: detectedGesture.type,
                confidence: detectedGesture.confidence?.toFixed(2),
                speed: detectedGesture.speed,
                amplitude: detectedGesture.amplitude,
                oscillations: detectedGesture.oscillations,
                frequency: detectedGesture.frequency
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
                // Log all low confidence detections to help tune threshold
                console.log('[HeadGestureAnalyzer] Gesture skipped (low confidence):', {
                    type: detectedGesture.type,
                    confidence: detectedGesture.confidence.toFixed(2),
                    minRequired: this.minConfidence,
                    amplitude: detectedGesture.amplitude,
                    oscillations: detectedGesture.oscillations,
                    frequency: detectedGesture.frequency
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
            console.log('[HeadGestureAnalyzer] Emitting meaning event:', {
                meaning: interpreted.meaning,
                gestureType: detectedGesture.type,
                confidence: interpreted.confidence?.toFixed(2)
            });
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

