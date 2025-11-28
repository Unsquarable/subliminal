import React, { useEffect, useState, useRef } from 'react';
import { useOutletContext } from 'react-router-dom';
import { createFaceLandmarker, detectFace } from '../services/vision/faceLandmarker';
import { metricsEngine } from '../services/metrics/engine';
import { DynamicEyeLogo } from '../components/DynamicEyeLogo';


const Subliminal = () => {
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

    const [isCalibrating, setIsCalibrating] = useState(false);
    const [showGazePointer, setShowGazePointer] = useState(false);
    const [calibrationStep, setCalibrationStep] = useState(0);
    const [calibrationPoints, setCalibrationPoints] = useState([]);
    const [calibrationMapping, setCalibrationMapping] = useState(null);

    // Manual emotion override for debugging - using ref for immediate updates
    const manualEmotionRef = useRef(null); // null = auto-detect, or 'happy', 'sad', 'angry', 'surprised'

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
    const { isCameraOn, toggleCamera } = useOutletContext();


    // Load calibration on mount
    useEffect(() => {
        const saved = localStorage.getItem('gaze_calibration');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                const savedWindowSize = data.windowSize;
                const currentWindowSize = { width: window.innerWidth, height: window.innerHeight };

                // Check if window size has changed significantly (more than 10%)
                const widthDiff = Math.abs(currentWindowSize.width - savedWindowSize.width) / savedWindowSize.width;
                const heightDiff = Math.abs(currentWindowSize.height - savedWindowSize.height) / savedWindowSize.height;

                if (widthDiff > 0.1 || heightDiff > 0.1) {
                    console.warn('[GazeDebug] Window size changed, invalidating calibration');
                    localStorage.removeItem('gaze_calibration');
                } else {
                    if (data.mapping) {
                        setCalibrationMapping(data.mapping);
                        console.log('[GazeDebug] Loaded calibration:', data.mapping);
                    } else {
                        setCalibrationMapping(data);
                        console.log('[GazeDebug] Loaded calibration:', data);
                    }
                }
            } catch (e) {
                console.error('Failed to load calibration', e);
            }
        }

        // Listen for window resize to invalidate calibration
        const handleResize = () => {
            if (calibrationMapping) {
                console.warn('[GazeDebug] Window resized, clearing calibration');
                setCalibrationMapping(null);
                localStorage.removeItem('gaze_calibration');
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Initialize OpenCV on mount
    // Initialize OpenCV on mount
    // useEffect(() => {
    //     loadOpenCV()
    //         .then(() => {
    //             console.log('[PupilDetector] OpenCV.js initialized successfully');
    //         })
    //         .catch((error) => {
    //             console.error('[PupilDetector] Failed to initialize OpenCV.js:', error);
    //         });
    // }, []);

    // Webcam and Vision Setup
    useEffect(() => {
        let stream = null;

        const startVision = async () => {
            if (!isCameraOn) return;

            try {
                await createFaceLandmarker();
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.onloadeddata = () => {
                        console.log('[GazeDebug] Video loaded, starting prediction loop');
                        predictWebcam();
                    };
                }
            } catch (err) {
                console.error('Error starting vision:', err);
            }
        };

        if (isCameraOn) {
            startVision();
        } else {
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
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [isCameraOn]);

    const predictWebcam = async () => {
        if (!videoRef.current || !isCameraOn) return;

        if (videoRef.current.readyState < 2) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }

        const startTimeMs = performance.now();

        // Throttle to 30fps
        if (startTimeMs - lastFrameTimeRef.current < 33) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }
        lastFrameTimeRef.current = startTimeMs;

        const result = detectFace(videoRef.current, startTimeMs);

        if (result && result.faceLandmarks && result.faceLandmarks.length > 0) {
            // Face detected - update last detection time
            lastFaceDetectedTimeRef.current = startTimeMs;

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

                // Log calibration occasionally
                if (Math.random() < 0.02) {
                    console.log('[GazeDebug] Calibration applied:', {
                        raw: { x: rawX.toFixed(3), y: rawY.toFixed(3) },
                        normalized: { x: normX.toFixed(3), y: normY.toFixed(3) },
                        calibrated: { x: Math.round(calibratedGazeX), y: Math.round(calibratedGazeY) }
                    });
                }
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
                console.log('[EmotionManual] Overriding with manual emotion:', manualEmotionRef.current);
                metricsUpdate.currentEmotion = manualEmotionRef.current;
                metricsUpdate.emotionConfidence = 1.0;
                metricsUpdate.emotionActive = true;
            }
            setMetrics(prev => ({ ...prev, ...metricsUpdate }));
        } else {
            // No result from detectFace
            const timeSinceLastFace = startTimeMs - lastFaceDetectedTimeRef.current;

            if (Math.random() < 0.05) console.log('[GazeDebug] No result from detectFace');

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
                console.log('[EmotionManual] Setting manual emotion (no face):', manualEmotionRef.current);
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

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-[var(--bg-primary)] overflow-hidden relative">
            {/* Video for Processing - Must be visible for browser to render frames */}
            <video
                ref={videoRef}
                className="fixed top-0 left-0 w-px h-px opacity-0 pointer-events-none"
                autoPlay
                playsInline
                muted
            />

            {/* Central Dynamic Eye */}
            <div className="relative z-10 transform scale-150 md:scale-200 lg:scale-[3]">
                <DynamicEyeLogo
                    isFocused={true}
                    isBlinking={metrics.isBlinking}
                    gazeX={metrics.gazeX}
                    gazeY={metrics.gazeY}
                    eyelidOpenness={metrics.eyelidOpenness || 0.8}
                    size={200}
                    isOpen={isCameraOn}
                    currentEmotion={metrics.currentEmotion || 'neutral'}
                    emotionConfidence={metrics.emotionConfidence || 0}
                    emotionActive={metrics.emotionActive || false}
                    breathingRate={metrics.breathingRate || 15}
                    breathingPhase={metrics.breathingPhase}
                    pupilDilation={metrics.pupilDilation || 0.5}
                />
            </div>


            {/* Emotion Debug Menu - Above Controls */}
            {!isCalibrating && (
                <div
                    id="emotion-debug-menu"
                    className="fixed top-6 right-6 flex flex-col gap-3 z-50 bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-16"
                >
                    {/* Clear/Neutral */}
                    <button
                        onClick={() => manualEmotionRef.current = null}
                        className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                        title="Clear emotion override"
                    >
                        :-|
                    </button>

                    {/* Happy */}
                    <button
                        onClick={() => {
                            manualEmotionRef.current = 'happy';
                            setTimeout(() => manualEmotionRef.current = null, 5000);
                        }}
                        className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                        title="Happy emotion"
                    >
                        :)
                    </button>

                    {/* Sad */}
                    <button
                        onClick={() => {
                            manualEmotionRef.current = 'sad';
                            setTimeout(() => manualEmotionRef.current = null, 5000);
                        }}
                        className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                        title="Sad emotion"
                    >
                        :'(
                    </button>

                    {/* Angry */}
                    <button
                        onClick={() => {
                            manualEmotionRef.current = 'angry';
                            setTimeout(() => manualEmotionRef.current = null, 5000);
                        }}
                        className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                        title="Angry emotion"
                    >
                        &gt;:(
                    </button>

                    {/* Surprised */}
                    <button
                        onClick={() => {
                            manualEmotionRef.current = 'surprised';
                            setTimeout(() => manualEmotionRef.current = null, 5000);
                        }}
                        className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                        title="Surprised emotion"
                    >
                        O_O
                    </button>

                    {/* Thinking - Enlarged Pupils */}
                    <button
                        onClick={() => {
                            manualEmotionRef.current = 'thinking';
                            setTimeout(() => manualEmotionRef.current = null, 5000);
                        }}
                        className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                        title="Thinking - enlarged pupils (cognitive load)"
                    >
                        *_*
                    </button>

                    {/* Focused - Shrunken Pupils */}
                    <button
                        onClick={() => {
                            manualEmotionRef.current = 'focused';
                            setTimeout(() => manualEmotionRef.current = null, 5000);
                        }}
                        className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                        title="Focused - shrunken pupils (intense concentration)"
                    >
                        •_•
                    </button>

                    {/* Bored - Wandering Gaze */}
                    <button
                        onClick={() => {
                            manualEmotionRef.current = 'bored';
                            setTimeout(() => manualEmotionRef.current = null, 5000);
                        }}
                        className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                        title="Bored - eye wanders around"
                    >
                        -_-
                    </button>


                </div>
            )}


            {/* Controls Group - Bottom Left Menu Box */}
            {!isCalibrating && (
                <div
                    id="control-menu-box"
                    className="fixed bottom-6 right-6 flex flex-row gap-3 z-50 bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90"
                >
                    {/* Camera Toggle */}
                    <button
                        onClick={toggleCamera}
                        className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center"
                        title={isCameraOn ? "Turn Camera Off" : "Turn Camera On"}
                    >
                        {isCameraOn ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="1" y1="1" x2="23" y2="23" /><path d="M21 21l-9.1-9.1" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1" /><path d="M16 5h2a2 2 0 0 1 2 2v4" /><path d="M11 5h1l2.5-3h5" /></svg>
                        )}
                    </button>

                    {/* Gaze Pointer Toggle */}
                    <button
                        onClick={() => setShowGazePointer(!showGazePointer)}
                        className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center"
                        title={showGazePointer ? "Hide Gaze Pointer" : "Show Gaze Pointer"}
                    >
                        {showGazePointer ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" y1="2" x2="22" y2="22" /></svg>
                        )}
                    </button>

                    {/* Calibration Button */}
                    <button
                        onClick={() => setIsCalibrating(true)}
                        className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all active:scale-95 flex items-center justify-center"
                        title="Calibrate Gaze"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>
                    </button>

                    {/* Reset Calibration Button */}
                    <button
                        onClick={() => {
                            localStorage.removeItem('gaze_calibration');
                            setCalibrationMapping(null);
                            window.location.reload();
                        }}
                        className="p-3 rounded-xl hover:bg-[var(--bg-tertiary)] text-[var(--danger)] transition-all active:scale-95 flex items-center justify-center"
                        title="Reset Calibration"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
                    </button>
                </div>
            )}

            {/* Debug Gaze Pointer */}
            {isCameraOn && showGazePointer && (
                <div
                    className="fixed w-6 h-6 bg-red-500 rounded-full z-[100] pointer-events-none transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(255,0,0,0.8)] border-2 border-white opacity-80"
                    style={{
                        left: `${metrics.gazeX * 100}%`,
                        top: `${metrics.gazeY * 100}%`,
                        transition: 'left 0.1s ease-out, top 0.1s ease-out'
                    }}
                />
            )}

            {/* Calibration Overlay */}
            {isCalibrating && (
                <div className="fixed top-0 left-0 w-screen h-screen z-[9999] bg-black flex flex-col items-center justify-center">
                    {CALIBRATION_DOTS.map((dot, index) => (
                        index === calibrationStep && (
                            <div
                                key={index}
                                className="absolute w-12 h-12 bg-red-500 rounded-full cursor-pointer animate-pulse border-4 border-white/20 hover:scale-110 transition-transform"
                                style={{ left: `${dot.x}%`, top: `${dot.y}%`, transform: 'translate(-50%, -50%)' }}
                                onClick={() => handleCalibrationClick(dot.x, dot.y)}
                            />
                        )
                    ))}

                    {/* Instructions and Controls - Positioned in the bottom half to avoid center overlap */}
                    <div className="absolute top-[65%] flex flex-col items-center gap-6 w-full pointer-events-none">
                        <div className="text-white text-3xl font-bold tracking-wider drop-shadow-lg text-center px-4">
                            Look at the Red Dot <span className="text-red-500">●</span>
                            <div className="text-lg font-normal text-white/70 mt-2">
                                Step {calibrationStep + 1} of 9
                            </div>
                        </div>

                        <button
                            onClick={() => setIsCalibrating(false)}
                            className="pointer-events-auto px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all hover:scale-105 active:scale-95 backdrop-blur-md"
                        >
                            Cancel Calibration
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Subliminal;
