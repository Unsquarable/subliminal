import { useState, useEffect, useRef, useCallback } from 'react';
import { createFaceLandmarker, detectFace } from '../services/vision/faceLandmarker';
import { metricsEngine } from '../services/metrics/engine';

export const useSubliminal = ({
    initialIsCameraOn = true, // Default to ON
    analysisFrequency = 30,
    onCameraChange
} = {}) => {
    // Read from localStorage or use initialIsCameraOn
    const [isCameraOn, setIsCameraOn] = useState(() => {
        const saved = localStorage.getItem('subliminal_camera_state');
        if (saved !== null) {
            return saved === 'true';
        }
        return initialIsCameraOn;
    });
    const [metrics, setMetrics] = useState({
        attentionScore: 0,
        tirednessScore: 0,
        focusState: 'Initializing...',
        blinkRate: 0,
        heartRate: 0,
        stressLevel: 0,
        leftPupilDilation: 0,
        rightPupilDilation: 0,
        avgPupilDilation: 0,
        gazeX: 0.5,
        gazeY: 0.5,
        currentEmotion: 'Neutral',
        emotionConfidence: 0
    });

    const [hasFace, setHasFace] = useState(false);

    const [isCalibrating, setIsCalibrating] = useState(false);
    const [showGazePointer, setShowGazePointer] = useState(false);
    const [calibrationStep, setCalibrationStep] = useState(0);
    const [calibrationPoints, setCalibrationPoints] = useState([]);
    const [calibrationMapping, setCalibrationMapping] = useState(null);

    // Manual emotion override for debugging - using ref for immediate updates
    const manualEmotionRef = useRef(null);

    // 9-Point Grid for Calibration (Percentages)
    const CALIBRATION_DOTS = [
        { x: 10, y: 10 }, { x: 50, y: 10 }, { x: 90, y: 10 },
        { x: 10, y: 50 }, { x: 50, y: 50 }, { x: 90, y: 50 },
        { x: 10, y: 90 }, { x: 50, y: 90 }, { x: 90, y: 90 }
    ];

    const requestRef = useRef(null);
    const videoRef = useRef(null);
    const lastFrameTimeRef = useRef(0);
    const lastFaceDetectedTimeRef = useRef(performance.now());
    const isFocusedRef = useRef(true); // Window focus state
    const intendedCameraStateRef = useRef(isCameraOn); // Track user's intended state

    // Handle Camera Toggle
    const toggleCamera = useCallback(() => {
        setIsCameraOn(prev => {
            const newState = !prev;
            // Save to localStorage
            localStorage.setItem('subliminal_camera_state', String(newState));
            // Update intended state
            intendedCameraStateRef.current = newState;
            if (onCameraChange) onCameraChange(newState);
            return newState;
        });
    }, [onCameraChange]);

    // Sync with prop if it changes (controlled mode support)
    useEffect(() => {
        if (initialIsCameraOn !== isCameraOn) {
            setIsCameraOn(initialIsCameraOn);
            intendedCameraStateRef.current = initialIsCameraOn;
            localStorage.setItem('subliminal_camera_state', String(initialIsCameraOn));
        }
    }, [initialIsCameraOn]);

    // Sync intendedCameraStateRef when isCameraOn changes
    useEffect(() => {
        intendedCameraStateRef.current = isCameraOn;
    }, [isCameraOn]);

    // Handle Window Focus/Blur
    useEffect(() => {
        const handleFocus = () => {
            console.log('[Subliminal] Window focused - Resuming');
            isFocusedRef.current = true;
            // Restore the intended camera state when regaining focus
            if (intendedCameraStateRef.current && !isCameraOn) {
                setIsCameraOn(true);
            } else if (intendedCameraStateRef.current) {
                startVision();
            }
        };

        const handleBlur = () => {
            console.log('[Subliminal] Window blurred - Pausing');
            isFocusedRef.current = false;
            // Stop stream to turn off light
            if (videoRef.current && videoRef.current.srcObject) {
                const tracks = videoRef.current.srcObject.getTracks();
                tracks.forEach(track => track.stop());
                videoRef.current.srcObject = null;
            }
        };

        const handleVisibilityChange = () => {
            if (document.hidden) {
                handleBlur();
            } else {
                handleFocus();
            }
        };

        window.addEventListener('focus', handleFocus);
        window.addEventListener('blur', handleBlur);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            window.removeEventListener('focus', handleFocus);
            window.removeEventListener('blur', handleBlur);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [isCameraOn]);

    // Webcam and Vision Setup
    const startVision = async () => {
        if (!isCameraOn || !isFocusedRef.current) return;

        try {
            await createFaceLandmarker();
            // Only request stream if we don't have one
            if (!videoRef.current?.srcObject?.active) {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.onloadeddata = () => {
                        console.log('[GazeDebug] Video loaded, starting prediction loop');
                        predictWebcam();
                    };
                }
            }
        } catch (err) {
            console.error('Error starting vision:', err);
        }
    };

    useEffect(() => {
        if (isCameraOn && isFocusedRef.current) {
            startVision();
        } else {
            // Cleanup
            if (videoRef.current && videoRef.current.srcObject) {
                const tracks = videoRef.current.srcObject.getTracks();
                tracks.forEach(track => track.stop());
                videoRef.current.srcObject = null;
            }
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
                requestRef.current = null;
            }
        }

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const tracks = videoRef.current.srcObject.getTracks();
                tracks.forEach(track => track.stop());
            }
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [isCameraOn]);

    const predictWebcam = async () => {
        // Stop if camera off or window not focused
        if (!videoRef.current || !isCameraOn || !isFocusedRef.current) return;

        if (videoRef.current.readyState < 2) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }

        const startTimeMs = performance.now();
        const frameInterval = 1000 / analysisFrequency;

        // Throttle to target frequency
        if (startTimeMs - lastFrameTimeRef.current < frameInterval) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }
        lastFrameTimeRef.current = startTimeMs;

        const result = detectFace(videoRef.current, startTimeMs);

        if (result && result.faceLandmarks && result.faceLandmarks.length > 0) {
            // Face detected - update last detection time
            lastFaceDetectedTimeRef.current = startTimeMs;
            setHasFace(true);

            let newMetrics = metrics;
            try {
                newMetrics = metricsEngine.process(result, startTimeMs, null, videoRef.current);
            } catch (error) {
                console.error('[Subliminal] Error processing metrics:', error);
                // Fallback to existing metrics to prevent crash
                newMetrics = metrics;
            }

            // Apply Calibration if available
            let calibratedGazeX = newMetrics.gazeX;
            let calibratedGazeY = newMetrics.gazeY;

            if (calibrationMapping) {
                // Use raw normalized gaze (0-1) for calibration mapping
                const rawX = newMetrics.rawGazeX !== undefined ? newMetrics.rawGazeX : 0.5;
                const rawY = newMetrics.rawGazeY !== undefined ? newMetrics.rawGazeY : 0.5;

                const normX = (rawX - calibrationMapping.minX) / (calibrationMapping.maxX - calibrationMapping.minX);
                const normY = (rawY - calibrationMapping.minY) / (calibrationMapping.maxY - calibrationMapping.minY);
                calibratedGazeX = normX * window.innerWidth;
                calibratedGazeY = normY * window.innerHeight;
            }

            // Normalize gaze for Dynamic Eye (0-1)
            const normalizedGazeX = Math.max(0, Math.min(1, (calibratedGazeX || window.innerWidth / 2) / window.innerWidth));
            const normalizedGazeY = Math.max(0, Math.min(1, (calibratedGazeY || window.innerHeight / 2) / window.innerHeight));

            // Calculate if emotion should be active (high confidence + sustained duration)
            const emotionDuration = newMetrics.emotionStartTime > 0 ? (startTimeMs - newMetrics.emotionStartTime) : 0;
            const emotionActive = newMetrics.emotionConfidence > 0.6 && emotionDuration >= 500;

            // Prepare metrics update
            const metricsUpdate = {
                ...newMetrics,
                gazeX: normalizedGazeX,
                gazeY: normalizedGazeY,
                isBlinking: newMetrics.raw?.blinkScore > 0.5,
                emotionActive
            };

            // Apply manual emotion override if set
            if (manualEmotionRef.current !== null) {
                metricsUpdate.currentEmotion = manualEmotionRef.current;
                metricsUpdate.emotionConfidence = 1.0;
                metricsUpdate.emotionActive = true;
            }
            setMetrics(prev => ({ ...prev, ...metricsUpdate }));
        } else {
            // No result from detectFace
            setHasFace(false);
            const timeSinceLastFace = startTimeMs - lastFaceDetectedTimeRef.current;

            // If no face detected for more than 1 second, set to "bored" emotion
            if (timeSinceLastFace > 1000 && manualEmotionRef.current === null) {
                setMetrics(prev => ({
                    ...prev,
                    currentEmotion: 'bored',
                    emotionConfidence: 1.0,
                    emotionActive: true
                }));
            }

            // Still apply manual emotion if set, even without face detection
            if (manualEmotionRef.current !== null) {
                setMetrics(prev => ({
                    ...prev,
                    currentEmotion: manualEmotionRef.current,
                    emotionConfidence: 1.0,
                    emotionActive: true
                }));
            }
        }

        requestRef.current = requestAnimationFrame(predictWebcam);
    };

    // Handle Calibration Click
    const handleCalibrationClick = (targetX, targetY) => {
        const rawX = metrics.rawGazeX || 0.5; // Fallback if undefined
        const rawY = metrics.rawGazeY || 0.5;

        const newPoints = [...calibrationPoints, { targetX, targetY, rawX, rawY }];
        setCalibrationPoints(newPoints);

        if (calibrationStep < 8) {
            setCalibrationStep(prev => prev + 1);
        } else {
            finishCalibration(newPoints);
        }
    };

    const finishCalibration = (points) => {
        let minRawX = Infinity, maxRawX = -Infinity;
        let minRawY = Infinity, maxRawY = -Infinity;

        points.forEach(p => {
            if (p.rawX < minRawX) minRawX = p.rawX;
            if (p.rawX > maxRawX) maxRawX = p.rawX;
            if (p.rawY < minRawY) minRawY = p.rawY;
            if (p.rawY > maxRawY) maxRawY = p.rawY;
        });

        const rangeX = maxRawX - minRawX;
        const rangeY = maxRawY - minRawY;

        const extrapolatedMinX = minRawX - (rangeX * 0.125);
        const extrapolatedMaxX = maxRawX + (rangeX * 0.125);
        const extrapolatedMinY = minRawY - (rangeY * 0.125);
        const extrapolatedMaxY = maxRawY + (rangeY * 0.125);

        const mapping = {
            minX: extrapolatedMinX,
            maxX: extrapolatedMaxX,
            minY: extrapolatedMinY,
            maxY: extrapolatedMaxY
        };

        setCalibrationMapping(mapping);
        setIsCalibrating(false);
        setCalibrationStep(0);
        setCalibrationPoints([]);

        localStorage.setItem('gaze_calibration', JSON.stringify({
            mapping,
            windowSize: { width: window.innerWidth, height: window.innerHeight }
        }));
    };

    const resetCalibration = () => {
        localStorage.removeItem('gaze_calibration');
        setCalibrationMapping(null);
        // window.location.reload(); // Avoid reload in hook, let consumer handle or just reset state
    };

    const setManualEmotion = (emotion) => {
        manualEmotionRef.current = emotion;
    };

    return {
        metrics,
        isCameraOn,
        hasFace,
        toggleCamera,
        isCalibrating,
        setIsCalibrating,
        calibrationStep,
        calibrationPoints,
        handleCalibrationClick,
        resetCalibration,
        showGazePointer,
        setShowGazePointer,
        videoRef,
        setManualEmotion,
        CALIBRATION_DOTS
    };
};
