/**
 * GestureDetector
 * 
 * Detects head gestures from pose history using pattern recognition.
 * 
 * PHASE 1: DETECTION ONLY - No animations triggered
 * This allows validation of detection accuracy before animation integration.
 */

import { CircularBuffer } from './CircularBuffer.js';
import { layer3Config } from '../../config/layerBehaviorConfig.js';

export class GestureDetector {
    constructor(config = {}) {
        this.sensitivity = config.sensitivity || 0.7;
        this.minDuration = config.minDuration || 300; // ms
        this.poseHistory = new CircularBuffer(90); // 3 seconds at 30fps

        // Cooldown to prevent duplicate detections
        this.lastGestureTime = 0;
        this.gestureCooldown = 500; // ms between gestures

        // Detection thresholds
        // Centralized gesture thresholds from layerBehaviorConfig (Layer 3)
        const det = layer3Config.gestures.detector;
        this.thresholds = {
            verticalNod: {
                minAmplitude: det.verticalNod.minAmplitude,
                maxAmplitude: det.verticalNod.maxAmplitude,
                minOscillations: det.verticalNod.minOscillations,
                minFrequency: det.verticalNod.minFrequency,
                maxFrequency: det.verticalNod.maxFrequency,
            },
            horizontalShake: {
                minAmplitude: det.horizontalShake.minAmplitude,
                maxAmplitude: det.horizontalShake.maxAmplitude,
                minOscillations: det.horizontalShake.minOscillations,
                minFrequency: det.horizontalShake.minFrequency,
                maxFrequency: det.horizontalShake.maxFrequency,
                largeAmplitudeThreshold: det.horizontalShake.largeAmplitudeThreshold,
                amplitudeTolerance: det.horizontalShake.amplitudeTolerance,
            },
            headTilt: {
                minAngle: det.headTilt.minAngle,
                sustainedDuration: det.headTilt.sustainedDurationMs,
            },
            upwardNod: {
                minAngle: det.upwardNod.minAngle,
                quick: det.upwardNod.quick,
            },
            headWobble: {
                minAmplitude: det.headWobble.minAmplitude,
                maxAmplitude: det.headWobble.maxAmplitude,
                minOscillations: det.headWobble.minOscillations,
                smoothness: det.headWobble.smoothness,
            },
        };
    }

    /**
     * Process a new head pose frame
     * Returns detected gesture or null
     */
    processFrame(pose) {
        if (!pose) return null;

        // Add to history
        this.poseHistory.add(pose);

        // Need minimum history to detect patterns
        if (this.poseHistory.size() < 10) return null;

        // Check cooldown
        const now = pose.timestamp;
        if (now - this.lastGestureTime < this.gestureCooldown) {
            return null;
        }

        // Try to detect each gesture type.
        // ORDER MATTERS: horizontalShake must come before headWobble because a "No" shake
        // can produce incidental roll that would otherwise trigger the wobble detector first.

        const upwardNod = this.detectUpwardNod();
        if (upwardNod) {
            this.lastGestureTime = now;
            return upwardNod;
        }

        const verticalNod = this.detectVerticalNod();
        if (verticalNod) {
            this.lastGestureTime = now;
            return verticalNod;
        }

        const horizontalShake = this.detectHorizontalShake();
        if (horizontalShake) {
            this.lastGestureTime = now;
            return horizontalShake;
        }

        // Wobble checked AFTER horizontal shake – only fires when roll is clearly dominant
        const headWobble = this.detectHeadWobble();
        if (headWobble) {
            this.lastGestureTime = now;
            return headWobble;
        }

        const headTilt = this.detectHeadTilt();
        if (headTilt) {
            this.lastGestureTime = now;
            return headTilt;
        }

        return null;
    }

    /**
     * Detect vertical nod (up-down motion)
     */
    detectVerticalNod() {
        const window = this.poseHistory.getWindow(2000); // Last 2 seconds


        if (window.length < 10) { // Reduced from 15 to 10 for faster detection
            return null;
        }

        const threshold = this.thresholds.verticalNod;

        // Extract pitch and yaw values to perform cross-axis comparison
        const pitchValues = window.map(p => p.pitch);
        const yawValues = window.map(p => p.yaw);

        // Calculate amplitude first to see if there's any movement
        const amplitude = Math.max(...pitchValues) - Math.min(...pitchValues);
        const crossAmplitude = Math.max(...yawValues) - Math.min(...yawValues);

        // If amplitude is too small, no gesture
        if (amplitude < threshold.minAmplitude) {
            return null;
        }

        // Cross-axis constraint: isolate the primary vertical gesture.
        // If yaw movement is >= 80% of pitch movement, it's a diagonal/unclear shake.
        if (crossAmplitude > amplitude * 0.8) {
            return null;
        }

        // Calculate baseline (median is more robust than mean for noisy data)
        const sortedValues = [...pitchValues].sort((a, b) => a - b);
        const baseline = sortedValues[Math.floor(sortedValues.length / 2)];

        // Use relative thresholds: peaks should be above baseline, troughs below
        // The threshold is relative to the amplitude, not absolute
        const relativeThreshold = amplitude * 0.3; // 30% of amplitude

        // Find peaks and troughs using relative thresholds
        const peaks = this.findPeaksRelative(pitchValues, baseline, relativeThreshold);
        const troughs = this.findTroughsRelative(pitchValues, baseline, relativeThreshold);

        // Need at least one complete oscillation
        const oscillations = Math.min(peaks.length, troughs.length);
        if (oscillations < threshold.minOscillations) {
            return null;
        }

        // Calculate frequency
        const duration = (window[window.length - 1].timestamp - window[0].timestamp) / 1000;
        const frequency = oscillations / duration;

        // Check frequency range
        if (frequency < threshold.minFrequency || frequency > threshold.maxFrequency) {
            return null;
        }

        // Amplitude already calculated above, just check max
        if (amplitude > threshold.maxAmplitude) {
            return null;
        }

        // Classify speed
        let speed = 'normal';
        if (frequency > 2.0) speed = 'quick';
        else if (frequency < 1.0) speed = 'slow';

        return {
            type: 'verticalNod',
            confidence: this.calculateConfidence(amplitude, frequency, oscillations),
            speed,
            oscillations,
            amplitude: Math.round(amplitude),
            frequency: Math.round(frequency * 10) / 10,
            timestamp: window[window.length - 1].timestamp
        };
    }

    /**
     * Detect horizontal shake (left-right motion)
     */
    detectHorizontalShake() {
        const window = this.poseHistory.getWindow(2000);
        if (window.length < 10) { // Reduced from 15 to 10
            return null;
        }

        const threshold = this.thresholds.horizontalShake;

        // Extract yaw and pitch values to perform cross-axis checking
        const yawValues = window.map(p => p.yaw);
        const pitchValues = window.map(p => p.pitch);

        // Calculate amplitude first
        const amplitude = Math.max(...yawValues) - Math.min(...yawValues);
        const crossAmplitude = Math.max(...pitchValues) - Math.min(...pitchValues);


        // Use a slightly more lenient threshold (0.5 degrees tolerance) to account for timing differences
        const effectiveThreshold = threshold.minAmplitude - 0.5;
        if (amplitude < effectiveThreshold) {
            return null;
        }

        // Cross-axis constraint: isolate the primary horizontal gesture.
        // Normal nodding shifts yaw slightly. If pitch movement is >= 80% of yaw, discard.
        if (crossAmplitude > amplitude * 0.8) {
            return null;
        }

        // Calculate baseline (median)
        const sortedValues = [...yawValues].sort((a, b) => a - b);
        const baseline = sortedValues[Math.floor(sortedValues.length / 2)];
        const relativeThreshold = amplitude * 0.3; // 30% of amplitude

        // Find peaks and troughs using relative thresholds
        const peaks = this.findPeaksRelative(yawValues, baseline, relativeThreshold);
        const troughs = this.findTroughsRelative(yawValues, baseline, relativeThreshold);

        const oscillations = Math.min(peaks.length, troughs.length);
        if (oscillations < threshold.minOscillations) {
            return null;
        }

        // Calculate frequency
        const duration = (window[window.length - 1].timestamp - window[0].timestamp) / 1000;
        const frequency = oscillations / duration;

        if (frequency < threshold.minFrequency || frequency > threshold.maxFrequency) {
            return null;
        }

        // Amplitude already calculated above, just check max
        if (amplitude > threshold.maxAmplitude) {
            return null;
        }

        // Additional validation for shake: require at least threshold.minOscillations for a clear shake gesture
        // This helps reduce false positives from natural head movement
        // BUT: if amplitude is very large, it's clearly intentional
        if (oscillations < threshold.minOscillations && amplitude < threshold.largeAmplitudeThreshold) {
            return null;
        }

        let speed = 'normal';
        if (frequency > 2.5) speed = 'quick';
        else if (frequency < 1.0) speed = 'slow';

        const confidence = this.calculateConfidence(amplitude, frequency, oscillations);

        return {
            type: 'horizontalShake',
            confidence,
            speed,
            oscillations,
            amplitude: Math.round(amplitude),
            frequency: Math.round(frequency * 10) / 10,
            timestamp: window[window.length - 1].timestamp
        };
    }

    /**
     * Detect head tilt to side
     */
    detectHeadTilt() {
        const window = this.poseHistory.getWindow(1000);
        if (window.length < 10) return null;

        const threshold = this.thresholds.headTilt;

        // Get recent roll values
        const recentRolls = window.slice(-10).map(p => p.roll);
        const avgRoll = recentRolls.reduce((a, b) => a + b, 0) / recentRolls.length;

        // Check if sustained tilt
        if (Math.abs(avgRoll) < threshold.minAngle) return null;

        // Check if sustained (not just passing through)
        const variance = this.calculateVariance(recentRolls);
        if (variance > 20) return null; // Too much movement, not sustained

        const direction = avgRoll > 0 ? 'right' : 'left';

        return {
            type: 'headTilt',
            confidence: Math.min(0.95, Math.abs(avgRoll) / 30),
            direction,
            angle: Math.round(Math.abs(avgRoll)),
            timestamp: window[window.length - 1].timestamp
        };
    }

    /**
     * Detect upward nod (single quick upward motion)
     */
    detectUpwardNod() {
        const window = this.poseHistory.getWindow(800);
        if (window.length < 8) return null;

        const threshold = this.thresholds.upwardNod;

        // Look for quick upward pitch movement
        const pitchValues = window.map(p => p.pitch);
        const pitchVelocities = window.map(p => p.velocity.pitch);

        // Find rapid upward motion
        const maxVelocity = Math.max(...pitchVelocities);
        const minPitch = Math.min(...pitchValues);
        const maxPitch = Math.max(...pitchValues);

        const amplitude = maxPitch - minPitch;

        // Must be quick and upward
        if (amplitude < threshold.minAngle || maxVelocity < 30) {
            return null;
        }

        // Must be single motion (not oscillating)
        const peaks = this.findPeaks(pitchValues, threshold.minAngle);
        if (peaks.length > 1) return null;

        return {
            type: 'upwardNod',
            confidence: Math.min(0.9, amplitude / 20),
            amplitude: Math.round(amplitude),
            timestamp: window[window.length - 1].timestamp
        };
    }

    /**
     * Detect head wobble (South Asian gesture)
     */
    detectHeadWobble() {
        const window = this.poseHistory.getWindow(1500);
        if (window.length < 20) return null;

        const threshold = this.thresholds.headWobble;

        // Wobble is oscillating roll (side-to-side tilt), NOT yaw (horizontal shake).
        // Cross-axis constraint: if yaw amplitude is >= roll amplitude, this is a horizontal shake.
        const rollValues = window.map(p => p.roll);
        const yawValues = window.map(p => p.yaw);
        const rollAmplitude = Math.max(...rollValues) - Math.min(...rollValues);
        const yawAmplitude = Math.max(...yawValues) - Math.min(...yawValues);

        // Strict isolation: wobble requires roll to be clearly dominant over yaw
        if (yawAmplitude >= rollAmplitude * 0.7) {
            return null; // Yaw is too prominent → this is a shake, not a wobble
        }

        // Count zero crossings (oscillations)
        const zeroCrossings = this.countZeroCrossings(rollValues);

        if (zeroCrossings < threshold.minOscillations * 2) return null;

        // Check amplitude (moderate, not full shake)
        const amplitude = Math.max(...rollValues) - Math.min(...rollValues);
        if (amplitude < threshold.minAmplitude || amplitude > threshold.maxAmplitude) {
            return null;
        }

        // Check smoothness (wobble should be smooth, not jerky)
        const smoothness = this.calculateSmoothness(rollValues);
        if (smoothness < threshold.smoothness) return null;

        // Calculate speed to determine meaning
        const duration = (window[window.length - 1].timestamp - window[0].timestamp) / 1000;
        const frequency = zeroCrossings / (2 * duration);

        const speed = frequency > 2 ? 'fast' : 'slow';

        return {
            type: 'headWobble',
            confidence: smoothness,
            speed,
            oscillations: Math.floor(zeroCrossings / 2),
            amplitude: Math.round(amplitude),
            timestamp: window[window.length - 1].timestamp
        };
    }

    /**
     * Find peaks in signal (local maxima) using relative threshold
     */
    findPeaks(values, minAmplitude) {
        const peaks = [];
        for (let i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                if (values[i] > minAmplitude) {
                    peaks.push(i);
                }
            }
        }
        return peaks;
    }

    /**
     * Find peaks using relative threshold (above baseline)
     */
    findPeaksRelative(values, baseline, threshold) {
        const peaks = [];
        for (let i = 1; i < values.length - 1; i++) {
            // Local maximum
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                // Peak must be above baseline + threshold
                if (values[i] > baseline + threshold) {
                    peaks.push(i);
                }
            }
        }
        return peaks;
    }

    /**
     * Find troughs in signal (local minima) using relative threshold
     */
    findTroughs(values, minAmplitude) {
        const troughs = [];
        for (let i = 1; i < values.length - 1; i++) {
            if (values[i] < values[i - 1] && values[i] < values[i + 1]) {
                if (values[i] < -minAmplitude) {
                    troughs.push(i);
                }
            }
        }
        return troughs;
    }

    /**
     * Find troughs using relative threshold (below baseline)
     */
    findTroughsRelative(values, baseline, threshold) {
        const troughs = [];
        for (let i = 1; i < values.length - 1; i++) {
            // Local minimum
            if (values[i] < values[i - 1] && values[i] < values[i + 1]) {
                // Trough must be below baseline - threshold
                if (values[i] < baseline - threshold) {
                    troughs.push(i);
                }
            }
        }
        return troughs;
    }

    /**
     * Count zero crossings (sign changes)
     */
    countZeroCrossings(values) {
        let crossings = 0;
        for (let i = 1; i < values.length; i++) {
            if ((values[i - 1] < 0 && values[i] >= 0) || (values[i - 1] >= 0 && values[i] < 0)) {
                crossings++;
            }
        }
        return crossings;
    }

    /**
     * Calculate smoothness (inverse of jerkiness)
     * Returns 0-1 where 1 is very smooth
     */
    calculateSmoothness(values) {
        if (values.length < 3) return 0;

        // Calculate second derivative (acceleration/jerk)
        const accelerations = [];
        for (let i = 1; i < values.length - 1; i++) {
            const accel = values[i + 1] - 2 * values[i] + values[i - 1];
            accelerations.push(Math.abs(accel));
        }

        // Average absolute acceleration
        const avgAccel = accelerations.reduce((a, b) => a + b, 0) / accelerations.length;

        // Convert to smoothness score (lower accel = higher smoothness)
        return Math.max(0, Math.min(1, 1 - avgAccel / 10));
    }

    /**
     * Calculate variance of values
     */
    calculateVariance(values) {
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const squaredDiffs = values.map(v => Math.pow(v - mean, 2));
        return squaredDiffs.reduce((a, b) => a + b, 0) / values.length;
    }

    /**
     * Calculate confidence score
     */
    calculateConfidence(amplitude, frequency, oscillations) {
        // Base confidence from amplitude (more lenient scaling)
        // Use a sigmoid-like curve: smaller gestures get reasonable confidence
        // amplitude 3-5 degrees should give ~0.3-0.4, 10+ degrees gives ~0.7+
        let conf = Math.min(0.9, 0.2 + (amplitude / 20) * 0.5);

        // More oscillations = significantly higher confidence (indicates intentional gesture)
        if (oscillations >= 1) {
            conf = Math.min(0.95, conf + 0.15 * oscillations);
        }

        // Frequency in optimal range = higher confidence
        if (frequency >= 0.8 && frequency <= 3.0) {
            conf = Math.min(0.95, conf + 0.1);
        }

        // Minimum confidence floor: if we detected oscillations, it's at least somewhat confident
        if (oscillations >= 1) {
            conf = Math.max(0.3, conf);
        }

        return Math.round(conf * 100) / 100;
    }

    /**
     * Reset detector state
     */
    reset() {
        this.poseHistory.clear();
        this.lastGestureTime = 0;
    }
}
