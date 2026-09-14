import { Analyzer } from '../base/Analyzer.js';
import { layer4Config } from '../../config/layerBehaviorConfig.js';
import { signalStore } from '../../orchestration/SignalStore.js';

/**
 * Blink Analyzer
 * Detects blinks and calculates blink rate from face blendshapes
 */
export class BlinkAnalyzer extends Analyzer {
    constructor(options = {}) {
        super('blink', {
            enabled: options.enabled !== false,
            priority: options.priority || 100 // High priority - blinks are important
        });

        // Centralized blink thresholds (Layer 4 - States)
        this.blinkThreshold = options.blinkThreshold || layer4Config.blink.blinkThreshold;
        this.blinkWindowMs = options.blinkWindowMs || layer4Config.blink.blinkWindowMs; // 1 minute for rate calculation
        this.maxHistorySize = options.maxHistorySize || layer4Config.blink.maxHistorySize;

        // State tracking
        this.isBlinking = false;
        this.blinkStartTime = 0;
        this.blinkCount = 0;
        this.blinks = []; // Array of {timestamp, duration}
        this.eyelidOpenness = 0.8; // Track eyelid openness for natural movement

        // Eye tracking preference: 'both'(avg), 'left', 'right'
        this.eyePreference = options.eyePreference || 'both';
    }

    /**
     * Process face result and detect blinks
     * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @returns {Promise<void>}
     */
    async process(faceResult, timestamp) {
        if (!faceResult.faceBlendshapes || !faceResult.faceBlendshapes[0]) {
            return;
        }

        const blendshapes = faceResult.faceBlendshapes[0];
        if (!blendshapes.categories) {
            return;
        }

        // Detect blinks
        const leftBlink = blendshapes.categories.find(c => c.categoryName === 'eyeBlinkLeft')?.score || 0;
        const rightBlink = blendshapes.categories.find(c => c.categoryName === 'eyeBlinkRight')?.score || 0;
        let avgBlink;
        if (this.eyePreference === 'left') {
            avgBlink = leftBlink;
        } else if (this.eyePreference === 'right') {
            avgBlink = rightBlink;
        } else {
            avgBlink = (leftBlink + rightBlink) / 2;
        }

        // Extract eyelid openness (for natural eyelid movement)
        const eyeWideLeft = blendshapes.categories.find(c => c.categoryName === 'eyeWideLeft')?.score || 0;
        const eyeWideRight = blendshapes.categories.find(c => c.categoryName === 'eyeWideRight')?.score || 0;
        const eyeSquintLeft = blendshapes.categories.find(c => c.categoryName === 'eyeSquintLeft')?.score || 0;
        const eyeSquintRight = blendshapes.categories.find(c => c.categoryName === 'eyeSquintRight')?.score || 0;

        let avgEyeWide, avgEyeSquint;
        if (this.eyePreference === 'left') {
            avgEyeWide = eyeWideLeft;
            avgEyeSquint = eyeSquintLeft;
        } else if (this.eyePreference === 'right') {
            avgEyeWide = eyeWideRight;
            avgEyeSquint = eyeSquintRight;
        } else {
            avgEyeWide = (eyeWideLeft + eyeWideRight) / 2;
            avgEyeSquint = (eyeSquintLeft + eyeSquintRight) / 2;
        }

        const targetOpenness = Math.max(0.2, Math.min(1, 0.8 - (avgEyeSquint * 0.6) + (avgEyeWide * 0.3)));
        // Apply deadband and low-pass filter to eliminate sensor noise micro-jitter
        const delta = Math.abs(targetOpenness - this.eyelidOpenness);
        if (delta > 0.02) {
            this.eyelidOpenness += (targetOpenness - this.eyelidOpenness) * 0.08;
        }

        // Update continuous signal store directly (bypasses React loop)
        signalStore.update({ eyelidOpenness: this.eyelidOpenness });

        // Detect blink state changes
        const wasBlinking = this.isBlinking;
        if (avgBlink > this.blinkThreshold && !this.isBlinking) {
            // Blink started
            this.isBlinking = true;
            this.blinkStartTime = timestamp;
        } else if (avgBlink <= this.blinkThreshold && this.isBlinking) {
            // Blink ended
            this.isBlinking = false;
            const duration = timestamp - this.blinkStartTime;
            this.blinks.push({ timestamp, duration });
            this.blinkCount++;
            this.lastBlinkTime = timestamp;

            // Emit blink completed event
            this.emitEvent({
                type: 'blink',
                timestamp,
                data: {
                    duration,
                    blinkCount: this.blinkCount
                },
                confidence: 1.0,
                priority: this.defaultPriority
            });
        }

        // Calculate blink rate per minute
        const oneMinuteAgo = timestamp - this.blinkWindowMs;
        const recentBlinks = this.blinks.filter(b => b.timestamp > oneMinuteAgo);
        const blinkRatePerMin = recentBlinks.length;

        // Emit continuous state update (for eyelid tracking)
        this.emitEvent({
            type: 'blink_state',
            timestamp,
            data: {
                isBlinking: this.isBlinking,
                blinkScore: avgBlink,
                eyelidOpenness: this.eyelidOpenness,
                blinkRatePerMin,
                blinkCount: this.blinkCount
            },
            confidence: 1.0,
            priority: this.defaultPriority
        });

        // Clean up old blink history
        this.blinks = this.blinks.filter(b => b.timestamp > oneMinuteAgo);
        if (this.blinks.length > this.maxHistorySize) {
            this.blinks = this.blinks.slice(-this.maxHistorySize);
        }
    }

    /**
     * Get current blink rate per minute
     * @returns {number}
     */
    getBlinkRate() {
        const now = Date.now();
        const oneMinuteAgo = now - this.blinkWindowMs;
        const recentBlinks = this.blinks.filter(b => b.timestamp > oneMinuteAgo);
        return recentBlinks.length;
    }

    /**
     * Manually trigger a blink event (for testing/debugging)
     * @param {number} [duration=300] - Blink duration in milliseconds
     */
    triggerBlink(duration = 300) {
        const timestamp = Date.now();

        // Emit blink start state immediately
        this.emitEvent({
            type: 'blink_state',
            timestamp,
            data: {
                isBlinking: true,
                blinkScore: 1.0,
                eyelidOpenness: 0.0,
                blinkRatePerMin: this.getBlinkRate(),
                blinkCount: this.blinkCount
            },
            confidence: 1.0,
            priority: this.defaultPriority
        });

        // Emit intermediate blink_state events to keep the blink visible during the duration
        // This ensures the blink state is maintained even with buffering
        const interval = 50; // Emit every 50ms (matches EventOrchestrator buffer window)
        const intervals = Math.floor(duration / interval);
        let intervalCount = 0;

        const intervalId = setInterval(() => {
            intervalCount++;
            if (intervalCount < intervals) {
                // Keep emitting blink_state during the blink
                this.emitEvent({
                    type: 'blink_state',
                    timestamp: Date.now(),
                    data: {
                        isBlinking: true,
                        blinkScore: 1.0,
                        eyelidOpenness: 0.0,
                        blinkRatePerMin: this.getBlinkRate(),
                        blinkCount: this.blinkCount
                    },
                    confidence: 1.0,
                    priority: this.defaultPriority
                });
            }
        }, interval);

        // After duration, emit blink end
        setTimeout(() => {
            clearInterval(intervalId);
            const endTimestamp = Date.now();
            this.blinkCount++;
            this.lastBlinkTime = endTimestamp;
            this.blinks.push({ timestamp: endTimestamp, duration });

            // Emit blink completed event
            this.emitEvent({
                type: 'blink',
                timestamp: endTimestamp,
                data: {
                    duration,
                    blinkCount: this.blinkCount
                },
                confidence: 1.0,
                priority: this.defaultPriority
            });

            // Emit blink end state
            this.emitEvent({
                type: 'blink_state',
                timestamp: endTimestamp,
                data: {
                    isBlinking: false,
                    blinkScore: 0.0,
                    eyelidOpenness: this.eyelidOpenness,
                    blinkRatePerMin: this.getBlinkRate(),
                    blinkCount: this.blinkCount
                },
                confidence: 1.0,
                priority: this.defaultPriority
            });
        }, duration);
    }

    /**
     * Reset analyzer state
     */
    reset() {
        this.isBlinking = false;
        this.blinkStartTime = 0;
        this.lastBlinkTime = 0;
        this.blinkCount = 0;
        this.blinks = [];
        this.eyelidOpenness = 0.8;
        super.reset();
    }
}

