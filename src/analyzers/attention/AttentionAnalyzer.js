import { Analyzer } from '../base/Analyzer.js';

/**
 * Attention Analyzer
 * Calculates attention, tiredness, and stress levels from various metrics
 * Note: This analyzer depends on data from other analyzers (blink, pupil, etc.)
 */
export class AttentionAnalyzer extends Analyzer {
    constructor(options = {}) {
        super('attention', {
            enabled: options.enabled !== false,
            priority: options.priority || 35
        });

        this.blinkWindowMs = options.blinkWindowMs || 60000; // 1 minute
        this.maxHistorySize = options.maxHistorySize || 100;

        // State tracking
        this.attentionScore = 100;
        this.tirednessScore = 0;
        this.stressLevel = 0;
        this.focusState = 'Focused';
        this.blinkHistory = [];
        this.heartRate = 70; // Estimated from blink rate
    }

    /**
     * Process face result - required by base class
     * Note: This analyzer primarily works with aggregated data from other analyzers
     * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @returns {Promise<void>}
     */
    async process(faceResult, timestamp) {
        // AttentionAnalyzer primarily processes aggregated data from other analyzers
        // For now, we'll just check if face is detected and emit a basic event
        // The actual attention calculations happen in processAggregated()
        
        if (!faceResult || !faceResult.faceLandmarks || faceResult.faceLandmarks.length === 0) {
            // No face detected - attention score decreases
            this.attentionScore = Math.max(0, this.attentionScore - 0.5);
            return;
        }

        // Face is detected - basic attention maintenance
        // Detailed calculations are done in processAggregated() with data from other analyzers
        // For now, just maintain current state
    }

    /**
     * Process metrics from other analyzers
     * This analyzer aggregates data from blink, pupil, and gaze analyzers
     * @param {Object} aggregatedData - Data from other analyzers
     * @param {number} timestamp
     * @returns {Promise<void>}
     */
    async processAggregated(aggregatedData, timestamp) {
        // Update blink history if available
        if (aggregatedData.blinks) {
            this.blinkHistory = aggregatedData.blinks;
        }

        // Calculate attention score
        this.updateAttention(aggregatedData, timestamp);

        // Calculate tiredness
        this.updateTiredness(timestamp);

        // Calculate stress level
        this.updateStressLevel(aggregatedData, timestamp);

        // Calculate focus state
        this.updateFocusState(aggregatedData);

        // Estimate heart rate (simplified)
        this.estimateHeartRate(timestamp);

        // Emit attention event
        this.emitEvent({
            type: 'attention',
            timestamp,
            data: {
                attentionScore: this.attentionScore,
                tirednessScore: this.tirednessScore,
                stressLevel: this.stressLevel,
                focusState: this.focusState,
                heartRate: this.heartRate
            },
            confidence: 0.7,
            priority: this.defaultPriority
        });
    }

    /**
     * Update attention score
     * @param {Object} data
     * @param {number} timestamp
     */
    updateAttention(data, timestamp) {
        // Attention is based on focus state and gaze stability
        // This is a simplified calculation
        if (data.focusState === 'Focused') {
            this.attentionScore = Math.min(100, this.attentionScore + 0.5);
        } else {
            this.attentionScore = Math.max(0, this.attentionScore - 1);
        }
    }

    /**
     * Update tiredness score
     * @param {number} timestamp
     */
    updateTiredness(timestamp) {
        const oneMinuteAgo = timestamp - this.blinkWindowMs;
        const recentBlinks = this.blinkHistory.filter(b => b.timestamp > oneMinuteAgo);
        const blinkRate = recentBlinks.length;

        // Normal blink rate is 10-20 per minute
        // > 30 might indicate tiredness or stress
        // Long blinks (> 300ms) also indicate tiredness
        let score = 0;
        if (blinkRate > 20) {
            score += (blinkRate - 20) * 2;
        }

        const longBlinks = recentBlinks.filter(b => b.duration > 300).length;
        score += longBlinks * 10;

        this.tirednessScore = Math.min(100, Math.max(0, score));
    }

    /**
     * Update stress level
     * @param {Object} data
     * @param {number} timestamp
     */
    updateStressLevel(data, timestamp) {
        let stressScore = 0;

        // Heart rate component
        if (this.heartRate > 80) {
            stressScore += (this.heartRate - 80) * 1.5;
        }

        // Pupil dilation component (smaller pupils = more stress)
        if (data.avgPupilDilation !== undefined && data.avgPupilDilation < 40) {
            stressScore += (40 - data.avgPupilDilation) * 0.8;
        }

        // Attention component
        if (this.attentionScore < 70) {
            stressScore += (70 - this.attentionScore) * 0.5;
        }

        // Blink rate component
        const oneMinuteAgo = timestamp - this.blinkWindowMs;
        const recentBlinks = this.blinkHistory.filter(b => b.timestamp > oneMinuteAgo);
        const blinkRate = recentBlinks.length;
        if (blinkRate > 25) {
            stressScore += (blinkRate - 25) * 1.2;
        }

        this.stressLevel = Math.min(100, Math.max(0, stressScore));
    }

    /**
     * Update focus state
     * @param {Object} data
     */
    updateFocusState(data) {
        // Check if eyes are looking away (would need gaze data)
        // For now, use attention score as proxy
        if (this.attentionScore < 50) {
            this.focusState = 'Distracted';
        } else {
            this.focusState = 'Focused';
        }
    }

    /**
     * Estimate heart rate from blink rate
     * @param {number} timestamp
     */
    estimateHeartRate(timestamp) {
        const oneMinuteAgo = timestamp - this.blinkWindowMs;
        const recentBlinks = this.blinkHistory.filter(b => b.timestamp > oneMinuteAgo);
        const blinkRate = recentBlinks.length;

        // Estimate: High blink rate might correlate with higher HR
        let estimatedHR = 70; // Base heart rate
        if (blinkRate > 20) {
            estimatedHR += (blinkRate - 20) * 1.5;
        } else if (blinkRate < 10) {
            estimatedHR -= (10 - blinkRate) * 0.5;
        }

        // Add some realistic variation
        estimatedHR += (Math.random() - 0.5) * 5;
        estimatedHR = Math.max(50, Math.min(120, estimatedHR));

        this.heartRate = Math.round(estimatedHR);
    }

    /**
     * Update blink history (called by orchestrator or metrics engine)
     * @param {Array} blinks
     */
    updateBlinkHistory(blinks) {
        this.blinkHistory = blinks;
    }

    /**
     * Reset analyzer state
     */
    reset() {
        this.attentionScore = 100;
        this.tirednessScore = 0;
        this.stressLevel = 0;
        this.focusState = 'Focused';
        this.blinkHistory = [];
        this.heartRate = 70;
        super.reset();
    }
}

