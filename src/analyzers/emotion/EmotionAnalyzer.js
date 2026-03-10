import { Analyzer } from '../base/Analyzer.js';
import { layer1Config } from '../../config/layerBehaviorConfig.js';
import { debugLog } from '../../utils/debug';

/**
 * Emotion Analyzer
 * Detects emotions from face blendshapes using MediaPipe
 */
export class EmotionAnalyzer extends Analyzer {
    constructor(options = {}) {
        super('emotion', {
            enabled: options.enabled !== false,
            priority: options.priority || 50
        });

        // Use centralized defaults from layerBehaviorConfig so they can be tuned
        this.neutralThreshold = options.neutralThreshold || layer1Config.emotions.neutralThreshold;
        this.confidenceSmoothing = options.confidenceSmoothing || layer1Config.emotions.confidenceSmoothing;
        this.maxHistorySize = options.maxHistorySize || layer1Config.emotions.maxHistorySize;

        // State tracking
        this.currentEmotion = 'neutral';
        this.emotionConfidence = 0;
        this.emotionStartTime = 0;
        this.emotionHistory = [];
        this._lastLoggedEmotion = null;

        // Throttle: emotions change slowly, no need to analyse every video frame.
        // Process every Nth frame to reduce CPU usage and event bus pressure.
        this.frameThrottle = options.frameThrottle || 3;
        this._frameCounter = 0;

        // Only emit when there is a meaningful state change (avoids flooding the orchestrator).
        this._lastEmittedEmotion = null;
        this._lastEmittedConfidence = -1;
    }

    /**
     * Process face result and detect emotions
     * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @returns {Promise<void>}
     */
    async process(faceResult, timestamp) {
        if (!faceResult.faceBlendshapes || !faceResult.faceBlendshapes[0]) {
            return;
        }

        // Frame throttle: emotions change slowly, skip most frames
        this._frameCounter++;
        if (this._frameCounter % this.frameThrottle !== 0) {
            return;
        }

        const blendshapes = faceResult.faceBlendshapes[0];
        if (!blendshapes.categories) {
            return;
        }

        const getScore = (name) => blendshapes.categories.find(c => c.categoryName === name)?.score || 0;

        // Happy: Smile + cheek raise
        const smileLeft = getScore('mouthSmileLeft');
        const smileRight = getScore('mouthSmileRight');
        const cheekSquintLeft = getScore('cheekSquintLeft');
        const cheekSquintRight = getScore('cheekSquintRight');
        const happyScore = ((smileLeft + smileRight) / 2) * 0.7 + ((cheekSquintLeft + cheekSquintRight) / 2) * 0.3;

        // Sad: Inner brow raise + mouth frown + drooping eyes
        const browInnerUp = getScore('browInnerUp');
        const mouthFrownLeft = getScore('mouthFrownLeft');
        const mouthFrownRight = getScore('mouthFrownRight');
        const eyeLookDownLeft = getScore('eyeLookDownLeft');
        const eyeLookDownRight = getScore('eyeLookDownRight');
        const sadScore = browInnerUp * 0.4 + ((mouthFrownLeft + mouthFrownRight) / 2) * 0.3 + ((eyeLookDownLeft + eyeLookDownRight) / 2) * 0.3;

        // Angry: Brow down + eye squint + mouth tightening
        const browDownLeft = getScore('browDownLeft');
        const browDownRight = getScore('browDownRight');
        const eyeSquintLeft = getScore('eyeSquintLeft');
        const eyeSquintRight = getScore('eyeSquintRight');
        const mouthPucker = getScore('mouthPucker');
        const angryScore = ((browDownLeft + browDownRight) / 2) * 0.5 + ((eyeSquintLeft + eyeSquintRight) / 2) * 0.3 + mouthPucker * 0.2;

        // Surprised: Eye wide + brow outer up + jaw open
        const eyeWideLeft = getScore('eyeWideLeft');
        const eyeWideRight = getScore('eyeWideRight');
        const browOuterUpLeft = getScore('browOuterUpLeft');
        const browOuterUpRight = getScore('browOuterUpRight');
        const jawOpen = getScore('jawOpen');
        const surprisedScore = ((eyeWideLeft + eyeWideRight) / 2) * 0.4 + ((browOuterUpLeft + browOuterUpRight) / 2) * 0.3 + jawOpen * 0.3;

        // Find the dominant emotion
        const emotions = [
            { name: 'happy', score: happyScore },
            { name: 'sad', score: sadScore },
            { name: 'angry', score: angryScore },
            { name: 'surprised', score: surprisedScore }
        ];

        const dominant = emotions.reduce((max, emotion) => emotion.score > max.score ? emotion : max);

        // Only update if score is above neutral threshold
        if (dominant.score > this.neutralThreshold) {
            // Check if emotion changed
            if (this.currentEmotion !== dominant.name) {
                // New emotion detected
                this.currentEmotion = dominant.name;
                this.emotionConfidence = dominant.score;
                this.emotionStartTime = timestamp;
            } else {
                // Same emotion, update confidence with smoothing
                this.emotionConfidence = this.emotionConfidence * this.confidenceSmoothing + dominant.score * (1 - this.confidenceSmoothing);
            }
        } else {
            // Return to neutral
            this.currentEmotion = 'neutral';
            this.emotionConfidence = 0;
            this.emotionStartTime = 0;
        }

        // Track emotion history
        this.emotionHistory.push({
            timestamp,
            emotion: this.currentEmotion,
            confidence: this.emotionConfidence
        });

        // Keep only last N emotion records
        if (this.emotionHistory.length > this.maxHistorySize) {
            this.emotionHistory.shift();
        }

        // Only emit when emotion state has meaningfully changed.
        // This prevents flooding the orchestrator buffer on every frame.
        const emotionChanged = this.currentEmotion !== this._lastEmittedEmotion;
        const confidenceShifted = Math.abs(this.emotionConfidence - this._lastEmittedConfidence) > 0.05;

        if (emotionChanged || confidenceShifted) {
            this._lastEmittedEmotion = this.currentEmotion;
            this._lastEmittedConfidence = this.emotionConfidence;

            // Emit event
            this.emitEvent({
                type: 'emotion',
                timestamp,
                data: {
                    emotion: this.currentEmotion,
                    confidence: this.emotionConfidence,
                    startTime: this.emotionStartTime,
                    duration: this.emotionStartTime > 0 ? timestamp - this.emotionStartTime : 0,
                    scores: {
                        happy: happyScore,
                        sad: sadScore,
                        angry: angryScore,
                        surprised: surprisedScore
                    }
                },
                confidence: this.emotionConfidence,
                priority: this.defaultPriority
            });
        }

        // Debug logging (only on emotion changes)
        if (!this._lastLoggedEmotion || this._lastLoggedEmotion !== this.currentEmotion) {
            this._lastLoggedEmotion = this.currentEmotion;
            debugLog('App', '[EmotionAnalyzer] Emotion Changed:', {
                newEmotion: this.currentEmotion,
                confidence: this.emotionConfidence.toFixed(2),
                scores: {
                    happy: happyScore.toFixed(2),
                    sad: sadScore.toFixed(2),
                    angry: angryScore.toFixed(2),
                    surprised: surprisedScore.toFixed(2)
                }
            });
        }
    }

    /**
     * Reset analyzer state
     */
    reset() {
        this.currentEmotion = 'neutral';
        this.emotionConfidence = 0;
        this.emotionStartTime = 0;
        this.emotionHistory = [];
        this._lastLoggedEmotion = null;
        this._lastEmittedEmotion = null;
        this._lastEmittedConfidence = -1;
        this._frameCounter = 0;
        super.reset();
    }
}

