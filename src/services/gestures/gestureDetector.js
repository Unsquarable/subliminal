/**
 * GestureDetector
 * 
 * Detects head gestures from pose history using pattern recognition.
 * 
 * PHASE 1: DETECTION ONLY - No animations triggered
 * This allows validation of detection accuracy before animation integration.
 */

import { CircularBuffer } from './CircularBuffer.js';

export class GestureDetector {
    constructor(config = {}) {
        this.sensitivity = config.sensitivity || 0.7;
        this.minDuration = config.minDuration || 300; // ms
        this.poseHistory = new CircularBuffer(90); // 3 seconds at 30fps

        // Cooldown to prevent duplicate detections
        this.lastGestureTime = 0;
        this.gestureCooldown = 500; // ms between gestures

        // Detection thresholds
        this.thresholds = {
            verticalNod: {
                minAmplitude: 3,     // degrees (lowered from 5 for natural movement)
                maxAmplitude: 40,    // degrees
                minOscillations: 1,
                minFrequency: 0.5,   // Hz
                maxFrequency: 3.0    // Hz
            },
            horizontalShake: {
                minAmplitude: 2.5,   // degrees (lowered from 3 to be more sensitive, matches natural head movement)
                maxAmplitude: 50,
                minOscillations: 1,
                minFrequency: 0.5,
                maxFrequency: 4.0
            },
            headTilt: {
                minAngle: 15,
                sustainedDuration: 300 // ms
            },
            upwardNod: {
                minAngle: 10,
                quick: true // Single quick motion
            },
            headWobble: {
                minAmplitude: 5,
                maxAmplitude: 15,
                minOscillations: 2,
                smoothness: 0.6 // Ratio of smooth to jerky motion
            }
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

        // Try to detect each gesture type
        // Order by priority: most distinct first

        const headWobble = this.detectHeadWobble();
        if (headWobble) {
            this.lastGestureTime = now;
            return headWobble;
        }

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

        // Debug logging every 3 seconds
        const now = performance.now();
        if (!this._lastNodDebug || now - this._lastNodDebug > 3000) {
            this._lastNodDebug = now;
            console.log('🔍 [Nod Detection]', {
                bufferSize: this.poseHistory.size(),
                windowSize: window.length,
                needsAtLeast: 15,
                pitchRange: window.length > 0 ? {
                    min: Math.min(...window.map(p => p.pitch)).toFixed(1),
                    max: Math.max(...window.map(p => p.pitch)).toFixed(1),
                    amplitude: (Math.max(...window.map(p => p.pitch)) - Math.min(...window.map(p => p.pitch))).toFixed(1)
                } : 'N/A'
            });
        }

        if (window.length < 10) { // Reduced from 15 to 10 for faster detection
            return null;
        }

        const threshold = this.thresholds.verticalNod;

        // Extract pitch values
        const pitchValues = window.map(p => p.pitch);
        
        // Calculate amplitude first to see if there's any movement
        const amplitude = Math.max(...pitchValues) - Math.min(...pitchValues);
        
        // If amplitude is too small, no gesture
        if (amplitude < threshold.minAmplitude) {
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
            // Log occasionally to help debug
            if (Math.random() < 0.1) {
                console.log('[GestureDetector] Nod detection failed:', {
                    windowSize: window.length,
                    amplitude: amplitude.toFixed(1),
                    peaks: peaks.length,
                    troughs: troughs.length,
                    oscillations
                });
            }
            return null;
        }

        // Calculate frequency
        const duration = (window[window.length - 1].timestamp - window[0].timestamp) / 1000;
        const frequency = oscillations / duration;

        // Check frequency range (more lenient)
        if (frequency < threshold.minFrequency || frequency > threshold.maxFrequency) {
            if (Math.random() < 0.1) {
                console.log('[GestureDetector] Nod frequency out of range:', {
                    frequency: frequency.toFixed(2),
                    min: threshold.minFrequency,
                    max: threshold.maxFrequency
                });
            }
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

        // Extract yaw values (head rotation left/right)
        const yawValues = window.map(p => p.yaw);
        
        // Calculate amplitude first
        const amplitude = Math.max(...yawValues) - Math.min(...yawValues);
        
        // Debug logging occasionally
        const now = performance.now();
        if (!this._lastShakeDebug || now - this._lastShakeDebug > 3000) {
            this._lastShakeDebug = now;
            console.log('🔍 [Shake Detection]', {
                bufferSize: this.poseHistory.size(),
                windowSize: window.length,
                yawRange: window.length > 0 ? {
                    min: Math.min(...yawValues).toFixed(1),
                    max: Math.max(...yawValues).toFixed(1),
                    amplitude: amplitude.toFixed(1),
                    needsAtLeast: threshold.minAmplitude
                } : 'N/A'
            });
        }
        
        // Use a slightly more lenient threshold (0.5 degrees tolerance) to account for timing differences
        const effectiveThreshold = threshold.minAmplitude - 0.5;
        if (amplitude < effectiveThreshold) {
            // Log when amplitude is close to threshold (within 1 degree)
            if (amplitude >= threshold.minAmplitude - 1.0) {
                console.log('[GestureDetector] Shake amplitude too small (close to threshold):', {
                    amplitude: amplitude.toFixed(2),
                    minRequired: threshold.minAmplitude,
                    effectiveThreshold: effectiveThreshold.toFixed(2),
                    difference: (amplitude - threshold.minAmplitude).toFixed(2)
                });
            } else if (Math.random() < 0.1) {
                console.log('[GestureDetector] Shake amplitude too small:', {
                    amplitude: amplitude.toFixed(1),
                    minRequired: threshold.minAmplitude
                });
            }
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
            // Always log when amplitude is large (likely legitimate gesture)
            if (amplitude > 20 || Math.random() < 0.1) {
                console.log('[GestureDetector] Shake detection failed (oscillations):', {
                    windowSize: window.length,
                    amplitude: amplitude.toFixed(1),
                    peaks: peaks.length,
                    troughs: troughs.length,
                    oscillations,
                    minRequired: threshold.minOscillations,
                    baseline: baseline.toFixed(1),
                    relativeThreshold: relativeThreshold.toFixed(1),
                    yawValues: yawValues.slice(0, 10).map(v => v.toFixed(1)) // First 10 values for debugging
                });
            }
            return null;
        }

        // Calculate frequency
        const duration = (window[window.length - 1].timestamp - window[0].timestamp) / 1000;
        const frequency = oscillations / duration;

        if (frequency < threshold.minFrequency || frequency > threshold.maxFrequency) {
            // Always log when amplitude is large
            if (amplitude > 20) {
                console.log('[GestureDetector] Shake detection failed (frequency):', {
                    frequency: frequency.toFixed(2),
                    minRequired: threshold.minFrequency,
                    maxAllowed: threshold.maxFrequency,
                    oscillations,
                    duration: duration.toFixed(2)
                });
            }
            return null;
        }

        // Amplitude already calculated above, just check max
        if (amplitude > threshold.maxAmplitude) {
            return null;
        }

        // Additional validation for shake: require at least 2 oscillations for a clear shake gesture
        // This helps reduce false positives from natural head movement
        // BUT: if amplitude is very large (like 59.5 degrees), it's clearly intentional
        if (oscillations < 2) {
            // Only reject if amplitude is also small (subtle movements might be accidental)
            // Large amplitudes (20+ degrees) are clearly intentional gestures
            if (amplitude < 20) {
                console.log('[GestureDetector] Shake rejected: insufficient oscillations for small amplitude:', {
                    oscillations,
                    amplitude: amplitude.toFixed(1),
                    threshold: 20
                });
                return null;
            } else {
                // Large amplitude with 1 oscillation is still valid (might be a single strong shake)
                console.log('[GestureDetector] Shake accepted: large amplitude compensates for single oscillation:', {
                    oscillations,
                    amplitude: amplitude.toFixed(1)
                });
            }
        }

        let speed = 'normal';
        if (frequency > 2.5) speed = 'quick';
        else if (frequency < 1.0) speed = 'slow';

        const confidence = this.calculateConfidence(amplitude, frequency, oscillations);
        
        // Always log successful shake detection
        console.log('[GestureDetector] ✅ Shake detected successfully:', {
            amplitude: amplitude.toFixed(1),
            oscillations,
            frequency: frequency.toFixed(2),
            speed,
            confidence: confidence.toFixed(2),
            peaks: peaks.length,
            troughs: troughs.length
        });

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

        // Wobble is oscillating roll (side-to-side tilt)
        const rollValues = window.map(p => p.roll);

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
