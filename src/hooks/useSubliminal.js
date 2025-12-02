import { useState, useEffect, useRef, useCallback } from 'react';
import { createFaceLandmarker, detectFace } from '../services/vision/faceLandmarker';
import { AnalyzerManager } from '../analyzers/AnalyzerManager.js';
import { EventOrchestrator } from '../orchestration/EventOrchestrator.js';
import { LayeredEventSynthesizer } from '../orchestration/LayeredEventSynthesizer.js';
import { AnimationSynthesizer } from '../animations/AnimationSynthesizer.js';
import { layer4Config } from '../config/layerBehaviorConfig.js';

/**
 * Refactored useSubliminal hook using modular analyzer system
 * @param {Object} options
 * @param {boolean} options.initialIsCameraOn
 * @param {number} options.analysisFrequency
 * @param {Function} options.onCameraChange
 * @returns {Object}
 */
export const useSubliminal = ({
    initialIsCameraOn = true,
    analysisFrequency = 30,
    onCameraChange
} = {}) => {
    // State
    const [isCameraOn, setIsCameraOn] = useState(() => {
        const saved = localStorage.getItem('subliminal_camera_state');
        if (saved !== null) {
            return saved === 'true';
        }
        return initialIsCameraOn;
    });

    const [animationState, setAnimationState] = useState({
        parameters: {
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
            emotionConfidence: 0,
            isBlinking: false,
            eyelidOpenness: 0.8,
            pupilDilation: 0.5,
            breathingRate: 15,
            breathingPhase: 0.5
        },
        activeAnimations: [],
        timestamp: Date.now()
    });

    const [hasFace, setHasFace] = useState(false);

    const [isCalibrating, setIsCalibrating] = useState(false);
    const [showGazePointer, setShowGazePointer] = useState(false);
    const [calibrationStep, setCalibrationStep] = useState(0);
    const [calibrationPoints, setCalibrationPoints] = useState([]);
    const [calibrationMapping, setCalibrationMapping] = useState(null);

    // Manual emotion override
    const manualEmotionRef = useRef(null);

    // 9-Point Grid for Calibration
    const CALIBRATION_DOTS = [
        { x: 10, y: 10 }, { x: 50, y: 10 }, { x: 90, y: 10 },
        { x: 10, y: 50 }, { x: 50, y: 50 }, { x: 90, y: 50 },
        { x: 10, y: 90 }, { x: 50, y: 90 }, { x: 90, y: 90 }
    ];

    // Refs
    const requestRef = useRef(null);
    const videoRef = useRef(null);
    const lastFrameTimeRef = useRef(0);
    const lastFaceDetectedTimeRef = useRef(performance.now());
    const isFocusedRef = useRef(true);
    const intendedCameraStateRef = useRef(isCameraOn);
    const videoElementReadyRef = useRef(false);
    const pendingStartVisionRef = useRef(false);
    const startVisionRef = useRef(null);

    // Analyzer system refs
    const analyzerManagerRef = useRef(null);
    const orchestratorRef = useRef(null);
    const eventSynthesizerRef = useRef(null);
    const animationSynthesizerRef = useRef(null);

    // Initialize analyzer system
    useEffect(() => {
        const init = async () => {
            try {
                // Initialize analyzer manager
                const analyzerManager = new AnalyzerManager();
                await analyzerManager.initialize();
                analyzerManagerRef.current = analyzerManager;

                // Initialize orchestrator
                // Reduced timeWindow for faster mirroring (Layer 0) - 50ms for fluid motion without CPU throttling
                const orchestrator = new EventOrchestrator({
                    timeWindow: 50,
                    priorityOrder: ['blink', 'emotion', 'gaze', 'breathing', 'pupil']
                });
                orchestratorRef.current = orchestrator;

                // Register analyzers
                analyzerManager.getAllAnalyzers().forEach(analyzer => {
                    orchestrator.registerAnalyzer(analyzer);
                });

                // Set context
                orchestrator.setContext({ videoElement: videoRef.current });

                // Start orchestrator
                orchestrator.start();

                // Initialize synthesizers
                const eventSynthesizer = new LayeredEventSynthesizer();
                const animationSynthesizer = new AnimationSynthesizer();
                eventSynthesizerRef.current = eventSynthesizer;
                animationSynthesizerRef.current = animationSynthesizer;

                // Subscribe to synthesized events
                orchestrator.getSynthesizedStream().subscribe(synthesizedEvent => {
                    // Check for meaning events in the synthesized event
                    const meaningEvents = synthesizedEvent.events?.filter(e => e.type === 'meaning') || [];
                    if (meaningEvents.length > 0) {
                        console.log('[useSubliminal] Received synthesized event with meaning:', {
                            count: meaningEvents.length,
                            meanings: meaningEvents.map(e => e.data?.meaning)
                        });
                    }

                    const synthesized = eventSynthesizer.synthesize(synthesizedEvent);
                    
                    // Check if meaning is in the synthesized result
                    if (synthesized.parameters?.meaningActive) {
                        console.log('[useSubliminal] Synthesized result has meaning:', {
                            meaning: synthesized.parameters.meaning,
                            active: synthesized.parameters.meaningActive,
                            action: synthesized.parameters.meaningAction
                        });
                    }

                    const animationState = animationSynthesizer.synthesize(synthesized);

                    // Apply manual emotion override if set
                    if (manualEmotionRef.current !== null) {
                        // Special handling for 'blink' - it's a state, not an emotion
                        if (manualEmotionRef.current === 'blink') {
                            animationState.parameters.isBlinking = true;
                            animationState.parameters.eyelidOpenness = 0.0;
                        } else {
                            animationState.parameters.emotion = manualEmotionRef.current;
                            animationState.parameters.emotionConfidence = 1.0;
                            animationState.parameters.emotionActive = true;
                        }
                    }

                    setAnimationState(animationState);
                });

                console.log('[useSubliminal] Analyzer system initialized');
            } catch (error) {
                console.error('[useSubliminal] Failed to initialize analyzer system:', error);
            }
        };

        init();

        return () => {
            // Cleanup
            if (orchestratorRef.current) {
                orchestratorRef.current.dispose();
            }
            if (analyzerManagerRef.current) {
                analyzerManagerRef.current.dispose();
            }
        };
    }, []);

    // Handle Camera Toggle
    const toggleCamera = useCallback(() => {
        setIsCameraOn(prev => {
            const newState = !prev;
            localStorage.setItem('subliminal_camera_state', String(newState));
            intendedCameraStateRef.current = newState;
            if (onCameraChange) onCameraChange(newState);
            return newState;
        });
    }, [onCameraChange]);

    // Sync with prop if it changes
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
            if (intendedCameraStateRef.current && !isCameraOn) {
                setIsCameraOn(true);
            } else if (intendedCameraStateRef.current) {
                startVisionRef.current?.();
            }
        };

        const handleBlur = () => {
            console.log('[Subliminal] Window blurred - Pausing');
            isFocusedRef.current = false;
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
    const startVision = useCallback(async () => {
        if (!isCameraOn || !isFocusedRef.current) return;

        try {
            console.log('[Subliminal] Initializing MediaPipe face landmarker...');
            await createFaceLandmarker();
            console.log('[Subliminal] MediaPipe initialized successfully');
            
            if (!videoRef.current?.srcObject?.active) {
                // Video element should already be available (checked in useEffect)
                // But add a safety check just in case
                if (!videoRef.current) {
                    console.warn('[Subliminal] Video element not found. This should not happen if SubliminalEye is rendered.');
                    return;
                }
                
                console.log('[Subliminal] Requesting camera access...');
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                console.log('[Subliminal] Camera access granted');
                
                if (videoRef.current) {
                    // Verify video element is actually in the DOM
                    if (!document.contains(videoRef.current)) {
                        console.warn('[Subliminal] Video element is not in DOM. This may prevent MediaPipe from processing frames.');
                    }
                    
                    console.log('[Subliminal] Video element info:', {
                        inDOM: document.contains(videoRef.current),
                        width: videoRef.current.offsetWidth,
                        height: videoRef.current.offsetHeight,
                        readyState: videoRef.current.readyState
                    });
                    
                    videoRef.current.srcObject = stream;
                    
                    // Ensure video plays
                    const playPromise = videoRef.current.play();
                    if (playPromise !== undefined) {
                        playPromise.catch(error => {
                            console.warn('[Subliminal] Video play was interrupted:', error);
                        });
                    }
                    
                    videoRef.current.onloadeddata = () => {
                        console.log('[GazeDebug] Video loaded, starting prediction loop');
                        console.log('[GazeDebug] Video element state:', {
                            videoWidth: videoRef.current?.videoWidth,
                            videoHeight: videoRef.current?.videoHeight,
                            readyState: videoRef.current?.readyState
                        });
                        if (!requestRef.current) {
                            predictWebcam();
                        }
                    };
                    
                    // Also handle play event in case onloadeddata doesn't fire
                    videoRef.current.onplay = () => {
                        console.log('[GazeDebug] Video playing, starting prediction loop');
                        if (!requestRef.current) {
                            predictWebcam();
                        }
                    };
                    
                    // Fallback: start prediction after a short delay if events don't fire
                    setTimeout(() => {
                        if (videoRef.current && videoRef.current.readyState >= 2 && !requestRef.current) {
                            console.log('[GazeDebug] Video ready (fallback), starting prediction loop');
                            predictWebcam();
                        }
                    }, 500);
                } else {
                    console.error('[Subliminal] Video ref is null after getUserMedia');
                }
            } else {
                console.log('[Subliminal] Video stream already active');
            }
        } catch (err) {
            console.error('Error starting vision:', err);
            if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                console.error('[Subliminal] Camera permission denied. Please allow camera access.');
            } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
                console.error('[Subliminal] No camera found. Please connect a camera.');
            } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
                console.error('[Subliminal] Camera is already in use by another application.');
            } else {
                console.error('[Subliminal] Failed to initialize camera:', err.message);
            }
        }
    }, [isCameraOn, isFocusedRef]);

    // Store startVision in ref so callback ref can access it
    startVisionRef.current = startVision;

    // Handle camera state changes
    useEffect(() => {
        if (isCameraOn && isFocusedRef.current) {
            // If video element is ready, start vision immediately
            // Otherwise, mark that we want to start vision when element becomes ready
            if (videoElementReadyRef.current && videoRef.current) {
                startVisionRef.current?.();
            } else {
                pendingStartVisionRef.current = true;
            }
        } else {
            pendingStartVisionRef.current = false;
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

    // Callback ref that gets called when video element mounts/unmounts
    // This is more reliable than polling - React calls this when element is actually mounted
    const setVideoRef = useCallback((element) => {
        videoRef.current = element;
        
        if (element) {
            // Video element mounted
            videoElementReadyRef.current = true;
            console.log('[Subliminal] Video element mounted and ready');
            
            // If we were waiting to start vision, do it now
            if (pendingStartVisionRef.current && isCameraOn && isFocusedRef.current) {
                pendingStartVisionRef.current = false;
                // Use setTimeout to ensure this runs after the ref is fully set
                setTimeout(() => {
                    if (videoRef.current && isCameraOn && isFocusedRef.current && startVisionRef.current) {
                        startVisionRef.current();
                    }
                }, 0);
            }
        } else {
            // Video element unmounted
            videoElementReadyRef.current = false;
            if (videoRef.current && videoRef.current.srcObject) {
                const tracks = videoRef.current.srcObject.getTracks();
                tracks.forEach(track => track.stop());
            }
        }
    }, [isCameraOn]);

    const predictWebcam = async () => {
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

        // Log detection status occasionally for debugging
        if (Math.random() < 0.01) { // ~1% of frames
            if (!result) {
                console.log('[Subliminal] detectFace returned null - MediaPipe may not be initialized');
            } else if (!result.faceLandmarks || result.faceLandmarks.length === 0) {
                console.log('[Subliminal] No face detected in frame (MediaPipe is working but no face found)');
            }
        }

        if (result && result.faceLandmarks && result.faceLandmarks.length > 0) {
            lastFaceDetectedTimeRef.current = startTimeMs;
            setHasFace(true);

            // Process through analyzer system
            if (analyzerManagerRef.current) {
                const faceResult = {
                    faceLandmarks: result.faceLandmarks,
                    faceBlendshapes: result.faceBlendshapes,
                    facialTransformationMatrix: result.facialTransformationMatrix
                };

                await analyzerManagerRef.current.process(faceResult, startTimeMs, videoRef.current);

                // Update orchestrator context
                if (orchestratorRef.current) {
                    orchestratorRef.current.setContext({ videoElement: videoRef.current });
                }
            }
        } else {
            // No face detected - set to "disengaged" state after configured timeout
            setHasFace(false);
            const timeSinceLastFace = startTimeMs - lastFaceDetectedTimeRef.current;
            if (timeSinceLastFace > layer4Config.states.disengagedTimeoutMs && manualEmotionRef.current === null) {
                setAnimationState(prev => ({
                    ...prev,
                    parameters: {
                        ...prev.parameters,
                        emotion: 'disengaged',
                        emotionConfidence: 1.0,
                        emotionActive: true
                    }
                }));
            }
        }

        requestRef.current = requestAnimationFrame(predictWebcam);
    };

    // Handle Calibration Click
    const handleCalibrationClick = (targetX, targetY) => {
        const rawX = animationState.parameters.rawGazeX || 0.5;
        const rawY = animationState.parameters.rawGazeY || 0.5;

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

        // Apply calibration to gaze analyzer
        const gazeAnalyzer = analyzerManagerRef.current?.getAnalyzer('gaze');
        if (gazeAnalyzer) {
            gazeAnalyzer.setCalibrationMapping(mapping);
        }

        localStorage.setItem('gaze_calibration', JSON.stringify({
            mapping,
            windowSize: { width: window.innerWidth, height: window.innerHeight }
        }));
    };

    const resetCalibration = () => {
        localStorage.removeItem('gaze_calibration');
        setCalibrationMapping(null);
        const gazeAnalyzer = analyzerManagerRef.current?.getAnalyzer('gaze');
        if (gazeAnalyzer) {
            gazeAnalyzer.clearCalibration();
        }
    };

    const setManualEmotion = (emotion) => {
        manualEmotionRef.current = emotion;
    };

    // Convert animationState to metrics format for backward compatibility
    // Also extract raw gaze from gaze analyzer if available
    const gazeAnalyzer = analyzerManagerRef.current?.getAnalyzer('gaze');
    const rawGaze = gazeAnalyzer ? gazeAnalyzer.getRawGazePosition() : null;

    // Ensure metrics always has valid values, even if animationState.parameters is undefined
    const defaultParams = {
        isBlinking: false,
        gazeX: 0.5,
        gazeY: 0.5,
        eyelidOpenness: 0.8,
        currentEmotion: 'neutral',
        emotionConfidence: 0,
        emotionActive: false,
        breathingRate: 15,
        breathingPhase: 0.5,
        pupilDilation: 0.5,
        rawGazeX: 0.5,
        rawGazeY: 0.5
    };

    const metrics = {
        ...defaultParams,
        ...(animationState?.parameters || {}),
        rawGazeX: rawGaze?.x ?? animationState?.parameters?.rawGazeX ?? 0.5,
        rawGazeY: rawGaze?.y ?? animationState?.parameters?.rawGazeY ?? 0.5
    };

    return {
        metrics,
        animationState, // New: provide animation state directly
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
        videoRef: setVideoRef,
        setManualEmotion,
        analyzerManager: analyzerManagerRef.current, // Expose for layer toggling
        orchestrator: orchestratorRef.current, // Expose for layer filtering
        CALIBRATION_DOTS
    };
};

