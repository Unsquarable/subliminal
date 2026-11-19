import { Analyzer } from '../base/Analyzer.js';
import { layer0Config } from '../../config/layerBehaviorConfig.js';
import { signalStore } from '../../orchestration/SignalStore.js';

/**
 * Breathing Analyzer
 * Estimates breathing rate and phase from head movement (nose tip tracking)
 */
export class BreathingAnalyzer extends Analyzer {
    constructor(options = {}) {
        super('breathing', {
            enabled: options.enabled !== false,
            priority: options.priority || 20 // Lower priority - subtle effect
        });

        // Centralized breathing behavior (Layer 0 - Mirroring)
        this.historyWindowMs = options.historyWindowMs || layer0Config.breathing.historyWindowMs; // 15 seconds
        this.minHistorySize = options.minHistorySize || layer0Config.breathing.minHistorySize; // ~3 seconds at 60fps
        this.analysisWindowSize = options.analysisWindowSize || layer0Config.breathing.analysisWindowSize; // 10 seconds at 60fps
        this.minAnalysisSize = options.minAnalysisSize || layer0Config.breathing.minAnalysisSize; // 1 second minimum
        this.smoothingWindow = options.smoothingWindow || layer0Config.breathing.smoothingWindow;
        this.peakThreshold = options.peakThreshold || layer0Config.breathing.peakThreshold;
        this.minBreathingRate = options.minBreathingRate || layer0Config.breathing.minBreathingRate; // BPM
        this.maxBreathingRate = options.maxBreathingRate || layer0Config.breathing.maxBreathingRate; // BPM

        // State tracking
        this.breathingHistory = [];
        this.breathingRate = 15; // Default BPM
        this.breathingPhase = 0.5; // 0-1, where 0=exhale, 1=inhale
    }

    /**
     * Smooth signal using moving average
     * @param {Array<number>} signal
     * @param {number} windowSize
     * @returns {Array<number>}
     */
    smoothSignal(signal, windowSize) {
        const smoothed = [];
        for (let i = 0; i < signal.length; i++) {
            const start = Math.max(0, i - Math.floor(windowSize / 2));
            const end = Math.min(signal.length, i + Math.ceil(windowSize / 2));
            const window = signal.slice(start, end);
            smoothed.push(window.reduce((a, b) => a + b, 0) / window.length);
        }
        return smoothed;
    }

    /**
     * Detect local maxima (peaks) in signal
     * @param {Array<number>} signal
     * @param {number} threshold
     * @returns {Array<number>}
     */
    detectPeaks(signal, threshold) {
        const peaks = [];
        for (let i = 1; i < signal.length - 1; i++) {
            if (signal[i] > signal[i - 1] &&
                signal[i] > signal[i + 1] &&
                signal[i] - Math.min(signal[i - 1], signal[i + 1]) > threshold) {
                peaks.push(i);
            }
        }
        return peaks;
    }

    /**
     * Process face result and estimate breathing
     * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @returns {Promise<void>}
     */
    async process(faceResult, timestamp) {
        if (
            !faceResult.faceLandmarks
            || faceResult.faceLandmarks.length === 0
            || !faceResult.faceLandmarks[0]
            || faceResult.faceLandmarks[0].length < 2
        ) {
            return; // Not enough landmarks
        }

        // Use nose tip (landmark index 1) vertical position
        const noseTipY = faceResult.faceLandmarks[0][1]?.y;
        if (noseTipY === undefined) {
            return;
        }

        // Store in history with timestamp
        this.breathingHistory.push({
            y: noseTipY,
            timestamp: timestamp
        });

        // Keep history window
        const windowStart = timestamp - this.historyWindowMs;
        this.breathingHistory = this.breathingHistory.filter(h => h.timestamp > windowStart);

        // Need at least minimum history
        if (this.breathingHistory.length < this.minHistorySize) {
            return;
        }

        // Extract Y positions
        const yPositions = this.breathingHistory.map(h => h.y);

        // Apply smoothing
        const smoothed = this.smoothSignal(yPositions, this.smoothingWindow);

        // Detect peaks (local maxima = inhales)
        const peaks = this.detectPeaks(smoothed, this.peakThreshold);

        // Calculate breathing rate from peak intervals
        if (peaks.length >= 2) {
            const intervals = [];
            for (let i = 1; i < peaks.length; i++) {
                const timeDiff = this.breathingHistory[peaks[i]].timestamp -
                    this.breathingHistory[peaks[i - 1]].timestamp;
                intervals.push(timeDiff);
            }

            // Average interval in ms -> breaths per minute
            const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
            const breathsPerMinute = 60000 / avgInterval;

            // Clamp to reasonable range
            this.breathingRate = Math.round(
                Math.max(this.minBreathingRate, Math.min(this.maxBreathingRate, breathsPerMinute))
            );
        }

        // Calculate current breathing phase (for synchronization)
        if (smoothed && smoothed.length > 0) {
            const recentSmoothed = smoothed.slice(-this.analysisWindowSize);

            if (recentSmoothed.length < this.minAnalysisSize) {
                return; // Need at least minimum analysis window
            }

            // Linear Regression Detrending
            // Fit a line (y = mx + c) to find drift trend
            let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
            const n = recentSmoothed.length;

            for (let i = 0; i < n; i++) {
                sumX += i;
                sumY += recentSmoothed[i];
                sumXY += i * recentSmoothed[i];
                sumXX += i * i;
            }

            const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
            const intercept = (sumY - slope * sumX) / n;

            // Calculate Detrended Signal
            const detrendedValues = recentSmoothed.map((val, i) => val - (slope * i + intercept));
            const currentDetrended = detrendedValues[detrendedValues.length - 1];

            // Normalize based on recent amplitude of DETRENDED signal
            const min = Math.min(...detrendedValues);
            const max = Math.max(...detrendedValues);
            const range = max - min;

            // Threshold to avoid noise amplification
            if (range > 0.001) {
                // Normalize to 0-1
                // Map: min (negative/head up) -> 1 (inhale), max (positive/head down) -> 0 (exhale)
                let normalized = (currentDetrended - min) / range; // 0 to 1
                this.breathingPhase = 1 - normalized; // Invert: lower Y = inhale = phase 1
            } else {
                this.breathingPhase = 0.5; // Neutral if no clear signal
            }
        }

        // Write continuous breathing signals directly to SignalStore
        signalStore.update({
            breathingPhase: this.breathingPhase,
            breathingRate: this.breathingRate
        });

        // Emit breathing event
        this.emitEvent({
            type: 'breathing',
            timestamp,
            data: {
                breathingRate: this.breathingRate,
                breathingPhase: this.breathingPhase,
                hasSignal: this.breathingHistory.length >= this.minHistorySize
            },
            confidence: this.breathingHistory.length >= this.minHistorySize ? 0.7 : 0.3,
            priority: this.defaultPriority
        });
    }

    /**
     * Get current breathing rate
     * @returns {number}
     */
    getBreathingRate() {
        return this.breathingRate;
    }

    /**
     * Get current breathing phase
     * @returns {number} 0-1, where 0=exhale, 1=inhale
     */
    getBreathingPhase() {
        return this.breathingPhase;
    }

    /**
     * Reset analyzer state
     */
    reset() {
        this.breathingHistory = [];
        this.breathingRate = 15;
        this.breathingPhase = 0.5;
        super.reset();
    }
}

