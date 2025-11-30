// Metrics Engine
import { GeometricPupilDetector } from '../vision/geometricPupilDetector';
import { HeadPoseTracker } from '../gestures/headPoseTracker.js';
import { GestureDetector } from '../gestures/gestureDetector.js';
import { CulturalMapper } from '../gestures/culturalMapper.js';

// Constants
const EAR_THRESHOLD = 0.25; // Eye Aspect Ratio threshold for blink
const BLINK_WINDOW_SIZE = 30; // Frames to track for blink duration
const HISTORY_SIZE = 100; // Frames to keep for smoothing
const RPPG_WINDOW_SIZE = 120; // Frames for heart rate estimation (~ 2 seconds at 60fps)
const EMOTION_CONFIDENCE_THRESHOLD = 0.6; // Minimum confidence to activate emotion
const EMOTION_DURATION_THRESHOLD = 500; // Minimum duration in ms (0.5 seconds)

class MetricsEngine {
    constructor() {
        this.history = {
            ear: [],
            blinks: [],
            gaze: [],
            headPose: [],
            rppgSignal: [], // For heart rate estimation
            pupilSizes: [], // For pupil dilation tracking
            blinkRatePerMinute: [] // For blink rate graph
        };
        this.state = {
            isBlinking: false,
            blinkStartTime: 0,
            lastBlinkTime: 0,
            blinkCount: 0,
            blinks: [], // Track blink history with timestamps
            attentionScore: 100,
            tirednessScore: 0,
            focusState: 'Focused',
            heartRate: 0,
            breathingRate: 15,
            breathingHistory: [],
            breathingPhase: 0, // 0-1, where 0=start of inhale, 0.5=start of exhale
            lastBreathPeak: 0, // timestamp of last detected inhale peak
            breathingPeriod: 4000, // ms per breath cycle (default for 15 BPM)
            stressLevel: 0,
            leftPupilDilation: 0,
            rightPupilDilation: 0,
            avgPupilDilation: 0,
            // Pupil detection state
            pupilDilation: 0.5, // 0-1 (current pupil-to-iris ratio)
            pupilHistory: [], // Track history for baseline
            baselinePupilSize: 0.5, // Calibrated baseline (5s rolling average)
            pupilFrameCounter: 0, // For throttling detection
            gazeX: window.innerWidth / 2,
            gazeY: window.innerHeight / 2,
            rawGazeX: 0.5, // Normalized gaze X (0-1 range)
            rawGazeY: 0.5, // Normalized gaze Y (0-1 range)
            leftEyeRegion: null,
            rightEyeRegion: null,
            blinkRatePerMin: 0,
            // Emotion detection
            currentEmotion: 'neutral',
            emotionConfidence: 0,
            emotionStartTime: 0,
            emotionHistory: []
        };

        // Initialize pupil detector
        this.pupilDetector = new GeometricPupilDetector();
        this.pupilDetector.initialize().catch(err => {
            console.error('[MetricsEngine] Failed to initialize pupil detector:', err);
        });

        // Initialize gesture detection (PHASE 1: Detection only, no animations)
        this.headPoseTracker = new HeadPoseTracker();
        this.gestureDetector = new GestureDetector();
        this.culturalMapper = new CulturalMapper();
        console.log('[MetricsEngine] Gesture detection initialized (detection only, no animations)');

        this.listeners = new Set();
    }

    on(callback) {
        this.listeners.add(callback);
        return () => this.listeners.delete(callback);
    }

    off(callback) {
        this.listeners.delete(callback);
    }

    emit(data) {
        this.listeners.forEach(callback => callback(data));
    }

    process(result, timestamp, canvasCtx, videoElement = null) {
        if (!this.lastProcessLog || Date.now() - this.lastProcessLog > 1000) {
            this.lastProcessLog = Date.now();
        }

        if (!result || !result.faceLandmarks || result.faceLandmarks.length === 0) {
            if (this.lastProcessLog === Date.now()) {
                console.warn('[GazeDebug] No face landmarks detected');
            }
            return { ...this.state, hasFace: false };
        }

        const landmarks = result.faceLandmarks[0];
        const blendshapes = result.faceBlendshapes ? result.faceBlendshapes[0] : null;

        if (!blendshapes) {
            if (this.lastProcessLog === Date.now()) {
                console.warn('[GazeDebug] No blendshapes detected');
            }
            return { ...this.state, hasFace: true };
        }

        // 1. Detect Blinks
        const leftBlink = blendshapes.categories.find(c => c.categoryName === 'eyeBlinkLeft')?.score || 0;
        const rightBlink = blendshapes.categories.find(c => c.categoryName === 'eyeBlinkRight')?.score || 0;
        const avgBlink = (leftBlink + rightBlink) / 2;



        // Detect Blink
        if (avgBlink > 0.5 && !this.state.isBlinking) {
            this.state.isBlinking = true;
            this.state.blinkStartTime = timestamp;
        } else if (avgBlink <= 0.5 && this.state.isBlinking) {
            this.state.isBlinking = false;
            const duration = timestamp - this.state.blinkStartTime;
            this.state.blinks.push({ timestamp, duration });
            this.state.blinkCount++;
            this.state.lastBlinkTime = timestamp;
        }

        // 1.5 Extract Eyelid Openness (for natural eyelid movement)
        const eyeWideLeft = blendshapes.categories.find(c => c.categoryName === 'eyeWideLeft')?.score || 0;
        const eyeWideRight = blendshapes.categories.find(c => c.categoryName === 'eyeWideRight')?.score || 0;
        const eyeSquintLeft = blendshapes.categories.find(c => c.categoryName === 'eyeSquintLeft')?.score || 0;
        const eyeSquintRight = blendshapes.categories.find(c => c.categoryName === 'eyeSquintRight')?.score || 0;

        // Calculate average eyelid openness (0 = squinted/closed, 1 = wide open)
        // Base is 0.8 (normal relaxed state), reduced by squinting, increased by wide eyes
        const avgEyeWide = (eyeWideLeft + eyeWideRight) / 2;
        const avgEyeSquint = (eyeSquintLeft + eyeSquintRight) / 2;
        const eyelidOpenness = 0.8 - (avgEyeSquint * 0.6) + (avgEyeWide * 0.3);

        this.state.eyelidOpenness = Math.max(0.2, Math.min(1, eyelidOpenness));

        this.state.eyelidOpenness = Math.max(0.2, Math.min(1, eyelidOpenness));

        // 2. Pupil Dilation Estimation
        this.estimatePupilDilation(landmarks, blendshapes);

        // 3. Heart Rate Estimation (rPPG)
        this.estimateHeartRate(canvasCtx, timestamp);

        // 4. Breathing Rate Estimation (head movement analysis)
        this.estimateBreathingRate(landmarks, timestamp);

        // 5. Real-time Pupil Dilation Detection (Geometric)
        if (videoElement) {
            // Note: Geometric detector doesn't strictly need videoElement, but keeping signature consistent
            this.detectPupilDilation(videoElement, landmarks, timestamp);
        }

        // 4. Tiredness
        // Increase if blink rate is high or blinks are long (microsleeps)
        this.updateTiredness(timestamp);

        // 5. Focus State
        this.updateFocus(blendshapes);

        // 6. Stress Level (derived from heart rate variability and pupil dilation)
        this.updateStressLevel(timestamp);

        // 7. Calculate blink rate per minute
        this.calculateBlinkRate(timestamp);

        // 8. Estimate gaze coordinates
        this.estimateGaze(landmarks);

        // 9. Estimate Oxygenation (SpO2)
        this.estimateOxygenation(timestamp);

        // 10. Detect Emotion
        this.detectEmotion(blendshapes, timestamp);

        // 11. Detect Head Gestures (PHASE 1: Console logging only)
        this.detectHeadGestures(landmarks, timestamp);

        const metrics = {
            ...this.state,
            hasFace: true,
            // Pupil metrics
            pupilDilation: this.state.pupilDilation,
            pupilBaseline: this.state.baselinePupilSize,
            isPupilDilated: this.state.pupilDilation > (this.state.baselinePupilSize * 1.2), // 20% above baseline
            isPupilConstricted: this.state.pupilDilation < (this.state.baselinePupilSize * 0.8), // 20% below baseline
            raw: {
                blinkScore: avgBlink
            }
        };

        this.emit(metrics);
        return metrics;
    }

    estimatePupilDilation(landmarks, blendshapes) {
        // Use Iris landmarks if available (468-472 left, 473-477 right)
        // If not available (depends on model config), fall back to blendshapes

        // Calculate iris diameter in pixels (approximate)
        // Left Iris: 469 (right), 471 (left), 470 (top), 472 (bottom)
        let leftDiameter = 0;
        let rightDiameter = 0;

        if (landmarks[469] && landmarks[471]) {
            const dx = landmarks[469].x - landmarks[471].x;
            const dy = landmarks[469].y - landmarks[471].y;
            leftDiameter = Math.sqrt(dx * dx + dy * dy) * 1000; // Scale up
        }

        if (landmarks[474] && landmarks[476]) {
            const dx = landmarks[474].x - landmarks[476].x;
            const dy = landmarks[474].y - landmarks[476].y;
            rightDiameter = Math.sqrt(dx * dx + dy * dy) * 1000; // Scale up
        }

        // Normalize to 0-100 range (heuristic)
        // Normal iris diameter is roughly constant, but apparent size changes with eye opening
        // This is a rough estimation. Real pupil dilation requires high-res IR camera.
        // We'll combine this with the 'eyeSquint' blendshape to simulate focus/dilation

        const squintLeft = blendshapes.categories.find(c => c.categoryName === 'eyeSquintLeft')?.score || 0;
        const squintRight = blendshapes.categories.find(c => c.categoryName === 'eyeSquintRight')?.score || 0;

        // Base dilation on inverse of squint (wide eyes = "dilated" for this simulation) + random micro-fluctuations
        const baseDilation = 50;
        const randomFlux = (Math.sin(Date.now() / 1000) * 5);

        this.state.leftPupilDilation = Math.min(100, Math.max(0, baseDilation - (squintLeft * 30) + randomFlux));
        this.state.rightPupilDilation = Math.min(100, Math.max(0, baseDilation - (squintRight * 30) + randomFlux));

        this.state.avgPupilDilation = (this.state.leftPupilDilation + this.state.rightPupilDilation) / 2;

        // Track history
        this.history.pupilSizes.push(this.state.avgPupilDilation);
        if (this.history.pupilSizes.length > HISTORY_SIZE) {
            this.history.pupilSizes.shift();
        }
    }

    estimateHeartRate(canvasCtx, timestamp) {
        // Simplified rPPG: Extract color signal from forehead/cheek region
        // In a real implementation, we'd analyze RGB changes over time
        // For now, we'll simulate based on blink rate and movement

        // Simulate heart rate between 60-100 BPM
        // Base it on activity level (blink rate, focus changes)
        const oneMinuteAgo = timestamp - 60000;
        const recentBlinks = (this.state.blinks || []).filter(b => b.timestamp > oneMinuteAgo);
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

        this.state.heartRate = Math.round(estimatedHR);
    }

    smoothSignal(signal, windowSize) {
        // Apply moving average smoothing to reduce noise
        const smoothed = [];
        for (let i = 0; i < signal.length; i++) {
            const start = Math.max(0, i - Math.floor(windowSize / 2));
            const end = Math.min(signal.length, i + Math.ceil(windowSize / 2));
            const window = signal.slice(start, end);
            smoothed.push(window.reduce((a, b) => a + b) / window.length);
        }
        return smoothed;
    }

    detectPeaks(signal, threshold) {
        // Detect local maxima (peaks) in the signal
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

    estimateBreathingRate(faceLandmarks, timestamp) {
        // Estimate breathing rate by tracking nose tip vertical position
        // Breathing causes subtle head movements (inhale=up, exhale=down)

        if (!faceLandmarks || faceLandmarks.length < 2) {
            return; // Not enough landmarks
        }

        // Use nose tip (landmark index 1) vertical position
        const noseTipY = faceLandmarks[1].y;

        // Store in history with timestamp
        this.state.breathingHistory.push({
            y: noseTipY,
            timestamp: timestamp
        });

        // Keep 15 seconds of data (900 frames @ 60fps) to allow for 10s analysis window
        const fifteenSecondsAgo = timestamp - 15000;
        this.state.breathingHistory = this.state.breathingHistory.filter(
            h => h.timestamp > fifteenSecondsAgo
        );

        // Need at least 3 seconds of data
        if (this.state.breathingHistory.length < 180) return;

        // Extract Y positions
        const yPositions = this.state.breathingHistory.map(h => h.y);

        // Apply smoothing (moving average with window of 10 frames)
        const smoothed = this.smoothSignal(yPositions, 10);

        // Detect peaks (local maxima = inhales)
        // Threshold: 0.001 (adjust if needed based on testing)
        const peaks = this.detectPeaks(smoothed, 0.001);

        // Calculate breathing rate from peak intervals
        if (peaks.length >= 2) {
            const intervals = [];
            for (let i = 1; i < peaks.length; i++) {
                const timeDiff = this.state.breathingHistory[peaks[i]].timestamp -
                    this.state.breathingHistory[peaks[i - 1]].timestamp;
                intervals.push(timeDiff);
            }

            // Average interval in ms -> breaths per minute
            const avgInterval = intervals.reduce((a, b) => a + b) / intervals.length;
            const breathsPerMinute = 60000 / avgInterval;

            // Clamp to reasonable range (8-30 BPM)
            this.state.breathingRate = Math.round(
                Math.max(8, Math.min(30, breathsPerMinute))
            );
        }

        // Use current breathing signal (normalized) for true synchronization
        // This stops when breathing stops, unlike extrapolated phase
        if (smoothed && smoothed.length > 0) {
            // Use 10 seconds (600 frames) for analysis to capture full breath cycle
            // (Slow breathing can be 6-8s period)
            const windowSize = 600;
            const recentSmoothed = smoothed.slice(-windowSize);

            if (recentSmoothed.length < 60) return; // Need at least 1s

            // 1. Linear Regression Detrending
            // Fit a line (y = mx + c) to the recent data to find the drift trend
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

            // 2. Calculate Detrended Signal
            // Subtract the trend line from the raw signal
            // detrended[i] = raw[i] - (slope * i + intercept)
            const detrendedValues = recentSmoothed.map((val, i) => val - (slope * i + intercept));
            const currentDetrended = detrendedValues[detrendedValues.length - 1];

            // 3. Normalize based on recent amplitude of DETRENDED signal
            const min = Math.min(...detrendedValues);
            const max = Math.max(...detrendedValues);
            const range = max - min;

            // Threshold to avoid noise amplification (0.001 is approx 1 pixel)
            if (range > 0.001) {
                // Normalize to 0-1
                // Invert mapping: Head Up (Lower Y) = Inhale
                // If slope is negative (head moving up), that's the trend.
                // We want the oscillation relative to trend.
                // Lower Y (relative to trend) -> Inhale.
                // detrended is (y - trend).
                // If y is lower than trend (head up), detrended is negative.
                // So negative detrended -> Inhale (Phase 1).
                // Positive detrended -> Exhale (Phase 0).

                // Map: min (negative) -> 1, max (positive) -> 0
                let normalized = (currentDetrended - min) / range; // 0 to 1 (0=min, 1=max)
                this.state.breathingPhase = 1 - normalized;
            } else {
                this.state.breathingPhase = 0.5;
            }
        }
    }

    /**
     * Detect pupil dilation using iris landmarks
     * @param {HTMLVideoElement} videoElement - Video feed
     * @param {Array} faceLandmarks - Face landmarks from MediaPipe
     * @param {number} timestamp - Current timestamp in ms
     */
    detectPupilDilation(videoElement, faceLandmarks, timestamp) {
        try {
            if (!faceLandmarks || faceLandmarks.length < 478) {
                return; // Need enough landmarks
            }

            // Throttle detection to every 2nd frame (30 FPS) for geometric (lighter)
            this.state.pupilFrameCounter++;
            if (this.state.pupilFrameCounter % 2 !== 0) {
                return;
            }

            // Detect pupil (Geometric approach uses full landmarks)
            const pupilRatio = this.pupilDetector.detectPupil(faceLandmarks);

            if (pupilRatio !== null) {
                // Store in history
                this.state.pupilHistory.push({
                    ratio: pupilRatio,
                    timestamp: timestamp
                });

                // Keep last 5 seconds (at 15 FPS = 75 samples)
                const fiveSecondsAgo = timestamp - 5000;
                this.state.pupilHistory = this.state.pupilHistory.filter(
                    h => h.timestamp > fiveSecondsAgo
                );

                // Calculate baseline (rolling average over last 5s)
                if (this.state.pupilHistory.length > 15) { // Need at least 1 second of data
                    const sum = this.state.pupilHistory.reduce((a, b) => a + b.ratio, 0);
                    this.state.baselinePupilSize = sum / this.state.pupilHistory.length;
                }

                // Store raw ratio
                this.state.pupilDilation = pupilRatio;

                // Also update legacy fields for backward compatibility
                this.state.avgPupilDilation = pupilRatio;
            }
        } catch (error) {
            console.error('[MetricsEngine] Error in detectPupilDilation:', error);
        }
    }


    estimateOxygenation(timestamp) {
        // Simulated SpO2 estimation
        // Real implementation requires analyzing red vs IR light absorption (impossible with webcam)
        // or advanced rPPG analyzing color shifts in red/blue channels.

        // We will simulate a healthy range (95-100%) with minor fluctuations
        // correlated with "stress" or "breath holding" (simulated by blink rate drops)

        if (!this.state.oxygenation) this.state.oxygenation = 98;

        // Slow fluctuation
        const timeVal = timestamp / 5000;
        const base = 97 + Math.sin(timeVal) * 1.5;

        // Add noise
        const noise = (Math.random() - 0.5) * 0.5;

        this.state.oxygenation = Math.min(100, Math.max(90, base + noise));
    }

    updateTiredness(timestamp) {
        // Initialize blinks array if not exists
        if (!this.state.blinks) {
            this.state.blinks = [];
        }

        // Simple logic: Calculate blink rate per minute
        const oneMinuteAgo = timestamp - 60000;
        const recentBlinks = this.state.blinks.filter(b => b.timestamp > oneMinuteAgo);
        const blinkRate = recentBlinks.length;

        // Normal blink rate is 10-20 per minute.
        // > 30 might indicate tiredness or stress.
        // Long blinks (> 300ms) also indicate tiredness.

        let score = 0;
        if (blinkRate > 20) score += (blinkRate - 20) * 2;

        const longBlinks = recentBlinks.filter(b => b.duration > 300).length;
        score += longBlinks * 10;

        this.state.tirednessScore = Math.min(100, Math.max(0, score));
    }

    updateFocus(blendshapes) {
        // Check if eyes are looking away
        // eyeLookOutLeft, eyeLookOutRight, eyeLookUp, eyeLookDown
        const lookLeft = blendshapes.categories.find(c => c.categoryName === 'eyeLookOutLeft')?.score || 0;
        const lookRight = blendshapes.categories.find(c => c.categoryName === 'eyeLookOutRight')?.score || 0;
        const lookUp = blendshapes.categories.find(c => c.categoryName === 'eyeLookUpLeft')?.score || 0;
        const lookDown = blendshapes.categories.find(c => c.categoryName === 'eyeLookDownLeft')?.score || 0;

        const gazeOffset = Math.max(lookLeft, lookRight, lookUp, lookDown);

        // If looking away significantly
        if (gazeOffset > 0.6) {
            this.state.focusState = 'Distracted';
            this.state.attentionScore = Math.max(0, this.state.attentionScore - 1);
        } else {
            this.state.focusState = 'Focused';
            this.state.attentionScore = Math.min(100, this.state.attentionScore + 0.5);
        }
    }

    updateStressLevel(timestamp) {
        // Stress = combination of:
        // 1. High heart rate
        // 2. Reduced pupil dilation (stress causes constriction)
        // 3. High blink rate
        // 4. Low attention score

        let stressScore = 0;

        // Heart rate component (normalized)
        if (this.state.heartRate > 80) {
            stressScore += (this.state.heartRate - 80) * 1.5;
        }

        // Pupil dilation component (smaller pupils = more stress)
        if (this.state.avgPupilDilation < 40) {
            stressScore += (40 - this.state.avgPupilDilation) * 0.8;
        }

        // Attention component
        if (this.state.attentionScore < 70) {
            stressScore += (70 - this.state.attentionScore) * 0.5;
        }

        // Blink rate component
        const oneMinuteAgo = timestamp - 60000;
        const recentBlinks = (this.state.blinks || []).filter(b => b.timestamp > oneMinuteAgo);
        const blinkRate = recentBlinks.length;
        if (blinkRate > 25) {
            stressScore += (blinkRate - 25) * 1.2;
        }

        this.state.stressLevel = Math.min(100, Math.max(0, stressScore));
    }

    // Extract eye regions for visualization
    getEyeRegions(landmarks, videoWidth, videoHeight) {
        // MediaPipe eye landmark indices
        // Left eye: 33, 133, 160, 159, 158, 157, 173, 144, 145, 153
        // Right eye: 362, 263, 387, 386, 385, 384, 398, 373, 374, 380

        const leftEyeIndices = [33, 133, 160, 159, 158, 157, 173, 144, 145, 153];
        const rightEyeIndices = [362, 263, 387, 386, 385, 384, 398, 373, 374, 380];

        const getRegionBounds = (indices) => {
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

            indices.forEach(idx => {
                const landmark = landmarks[idx];
                if (landmark) {
                    const x = landmark.x * videoWidth;
                    const y = landmark.y * videoHeight;
                    minX = Math.min(minX, x);
                    minY = Math.min(minY, y);
                    maxX = Math.max(maxX, x);
                    maxY = Math.max(maxY, y);
                }
            });

            // Add padding
            const padding = 10;
            return {
                x: Math.max(0, minX - padding),
                y: Math.max(0, minY - padding),
                width: Math.min(videoWidth, maxX - minX + padding * 2),
                height: Math.min(videoHeight, maxY - minY + padding * 2),
                centerX: (minX + maxX) / 2,
                centerY: (minY + maxY) / 2
            };
        };

        this.state.leftEyeRegion = getRegionBounds(leftEyeIndices);
        this.state.rightEyeRegion = getRegionBounds(rightEyeIndices);

        return {
            left: this.state.leftEyeRegion,
            right: this.state.rightEyeRegion
        };
    }

    // Estimate gaze position on screen
    estimateGaze(landmarks) {
        const now = Date.now();
        if (!this.lastLogTime || now - this.lastLogTime > 1000) { // Log every second
            this.lastLogTime = now;

            if (landmarks.length < 478) {
                console.warn('[GazeDebug] Iris landmarks missing! refineLandmarks might be off.');
            }
        }

        // Simple gaze estimation using iris landmarks
        // Left iris: 468-473, Right iris: 473-478
        // Use Iris center landmarks: 468 (Left), 473 (Right)
        if (landmarks[468] && landmarks[473]) {
            const leftIris = landmarks[468];
            const rightIris = landmarks[473];

            // Average the two iris centers
            const avgX = (leftIris.x + rightIris.x) / 2;
            const avgY = (leftIris.y + rightIris.y) / 2;



            // Map normalized coordinates (0-1) to screen coordinates
            // We assume the camera is centered. 
            // Inverting X because webcam is usually mirrored
            // Scaling to make the movement more pronounced

            const sensitivity = 4.0;
            const centerX = 0.5;
            const centerY = 0.4; // Eyes are usually above center of image

            // Invert X delta because camera is mirrored: 
            // Looking Right -> Pupils move Left in image -> avgX decreases -> (avgX - centerX) is negative
            // We want gazeX to increase (move Right)
            let gazeX = 0.5 - (avgX - centerX) * sensitivity;
            let gazeY = 0.5 + (avgY - centerY) * sensitivity * 0.8; // Y sensitivity slightly lower

            // Clamp to 0-1
            gazeX = Math.max(0, Math.min(1, gazeX));
            gazeY = Math.max(0, Math.min(1, gazeY));



            // Store raw normalized values (needed for calibration)
            const alpha = 0.2;
            this.state.rawGazeX = this.state.rawGazeX + (gazeX - this.state.rawGazeX) * alpha;
            this.state.rawGazeY = this.state.rawGazeY + (gazeY - this.state.rawGazeY) * alpha;

            // Convert to pixel coordinates with smoothing
            this.state.gazeX = this.state.gazeX + (gazeX * window.innerWidth - this.state.gazeX) * alpha;
            this.state.gazeY = this.state.gazeY + (gazeY * window.innerHeight - this.state.gazeY) * alpha;


        } else {
            if (now === this.lastLogTime) {
                console.warn('[GazeDebug] Iris landmarks (468, 473) not detected.');
            }
        }
        return { x: this.state.gazeX, y: this.state.gazeY };
    }

    // Calculate blink rate per minute
    calculateBlinkRate(timestamp) {
        const oneMinuteAgo = timestamp - 60000;
        const recentBlinks = (this.state.blinks || []).filter(b => b.timestamp > oneMinuteAgo);
        this.state.blinkRatePerMin = recentBlinks.length;

        // Add to history for graph
        this.history.blinkRatePerMinute.push(this.state.blinkRatePerMin);
        if (this.history.blinkRatePerMinute.length > 60) {
            this.history.blinkRatePerMinute.shift();
        }

        return this.state.blinkRatePerMin;
    }

    // Detect emotion from blendshapes
    detectEmotion(blendshapes, timestamp) {
        if (!blendshapes || !blendshapes.categories) {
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

        // Only update if score is above neutral threshold (0.3)
        if (dominant.score > 0.3) {
            // Check if emotion changed
            if (this.state.currentEmotion !== dominant.name) {
                // New emotion detected
                this.state.currentEmotion = dominant.name;
                this.state.emotionConfidence = dominant.score;
                this.state.emotionStartTime = timestamp;
            } else {
                // Same emotion, update confidence with smoothing
                this.state.emotionConfidence = this.state.emotionConfidence * 0.7 + dominant.score * 0.3;
            }
        } else {
            // Return to neutral
            this.state.currentEmotion = 'neutral';
            this.state.emotionConfidence = 0;
            this.state.emotionStartTime = 0;
        }

        // Track emotion history
        this.state.emotionHistory.push({
            timestamp,
            emotion: this.state.currentEmotion,
            confidence: this.state.emotionConfidence
        });

        // Keep only last 100 emotion records
        if (this.state.emotionHistory.length > 100) {
            this.state.emotionHistory.shift();
        }

        // Debug logging (only on emotion changes)
        if (!this._lastLoggedEmotion || this._lastLoggedEmotion !== this.state.currentEmotion) {
            this._lastLoggedEmotion = this.state.currentEmotion;
            console.log('[EmotionDebug] Emotion Changed:', {
                newEmotion: this.state.currentEmotion,
                confidence: this.state.emotionConfidence.toFixed(2),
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
     * Detect head gestures from face landmarks
     * PHASE 1: Detection only - console logging, no animations
     */
    detectHeadGestures(landmarks, timestamp) {
        try {
            // Extract head pose (pitch, yaw, roll)
            const pose = this.headPoseTracker.extractPose(landmarks);

            // Debug: Log pose every 2 seconds to see if tracking works
            if (!this._lastPoseLog || timestamp - this._lastPoseLog > 2000) {
                this._lastPoseLog = timestamp;
                if (pose) {
                    console.log('📍 [Head Pose]', {
                        pitch: pose.pitch.toFixed(1) + '°',
                        yaw: pose.yaw.toFixed(1) + '°',
                        roll: pose.roll.toFixed(1) + '°',
                        velocity: {
                            pitch: pose.velocity.pitch.toFixed(1),
                            yaw: pose.velocity.yaw.toFixed(1),
                            roll: pose.velocity.roll.toFixed(1)
                        }
                    });
                } else {
                    console.warn('⚠️ [Head Pose] Failed to extract pose from landmarks');
                }
            }

            if (!pose) return;

            // Detect gesture patterns
            const gesture = this.gestureDetector.processFrame(pose);
            if (!gesture) return;

            // Interpret gesture with cultural context
            const interpreted = this.culturalMapper.interpret(gesture);

            // PHASE 1: CONSOLE LOGGING ONLY - NO ANIMATIONS
            console.log('🤚 [Gesture Detected]', {
                type: interpreted.type,
                meaning: interpreted.meaning,
                alternativeMeaning: interpreted.alternativeMeaning,
                confidence: interpreted.confidence,
                speed: interpreted.speed,
                amplitude: interpreted.amplitude,
                ambiguous: interpreted.ambiguous,
                culturalContext: interpreted.culturalContext || interpreted.suggestedContext,
                note: interpreted.note
            });

            // Store in state for potential future use
            this.state.lastGesture = interpreted;

            // Emit gesture event (listeners can log/analyze but not animate yet)
            this.emit({ type: 'gesture', gesture: interpreted });

        } catch (error) {
            console.error('[MetricsEngine] Error in detectHeadGestures:', error);
        }
    }

    reset() {
        this.state = {
            isBlinking: false,
            blinkStartTime: 0,
            lastBlinkTime: 0,
            blinkCount: 0,
            blinks: [],
            attentionScore: 100,
            tirednessScore: 0,
            focusState: 'Focused',
            heartRate: 0,
            stressLevel: 0,
            leftPupilDilation: 0,
            rightPupilDilation: 0,
            avgPupilDilation: 0
        };
        this.history = {
            ear: [],
            blinks: [],
            gaze: [],
            headPose: [],
            rppgSignal: [],
            pupilSizes: []
        };
    }
}

// Legacy MetricsEngine - kept for backward compatibility
// New refactored version available at engine.refactored.js
export const metricsEngine = new MetricsEngine();

// Export refactored version as alternative
export { metricsEngine as metricsEngineRefactored } from './engine.refactored.js';
