import { useState, useEffect, useRef, useCallback } from 'react';
import { createFaceLandmarker, detectFace } from '../services/vision/faceLandmarker';
import { MultiFaceTracker } from '../services/vision/MultiFaceTracker.js';
import { AnalyzerManager } from '../analyzers/AnalyzerManager.js';
import { EventOrchestrator } from '../orchestration/EventOrchestrator.js';
import { LayeredEventSynthesizer } from '../orchestration/LayeredEventSynthesizer.js';
import { AnimationSynthesizer } from '../animations/AnimationSynthesizer.js';
import { layer4Config } from '../config/layerBehaviorConfig.js';

const DEFAULT_ANIMATION_STATE = {
    parameters: {
        gazeX: 0.5,
        gazeY: 0.5,
        isBlinking: false,
        eyelidOpenness: 0.8,
        currentEmotion: 'neutral',
        emotionConfidence: 0,
        emotionActive: false,
        breathingPhase: 0.5,
        pupilDilation: 0.5
    },
    activeAnimations: [],
    timestamp: Date.now()
};

/**
 * Manages vision pipeline: MediaPipe, analyzers, orchestration, animation synthesis.
 * 
 * @param {Object} options
 * @param {Object} options
 * @param {number} options.analysisFrequency - Target FPS for analysis
 * @param {string} options.eyePreference - 'left', 'right', or 'both'
 * @param {boolean} options.enableMultiTrack - Whether to enable multi-person spatial eye tracking
 * @param {boolean} options.enableReIdentification - Whether to enable 3D geometric face re-identification
 * @param {number} options.ghostTtlMs - Ghost memory retention time in ms (default: 60000)
 * @param {Function} options.onPersonChange - Unified callback for all person lifecycle & switch events
 * @param {Function} options.onPersonEnter - Callback when a new person spawns
 * @param {Function} options.onPersonLeave - Callback when a person despawns
 * @param {Function} options.onPersonReidentified - Callback when a known person is re-identified
 * @param {Function} options.onMainPersonChange - Callback when the primary focused person changes
 * @param {Function} options.onAnalysisFrame - Callback on each analysis frame
 * @returns {Object}
 */
export const useVisionPipeline = ({
    analysisFrequency = 30,
    eyePreference = 'both',
    enableMultiTrack = true,
    enableReIdentification = true,
    ghostTtlMs = 60000,
    onPersonChange,
    onPersonEnter,
    onPersonLeave,
    onPersonReidentified,
    onMainPersonChange,
    onAnalysisFrame
} = {}) => {
    const [animationState, setAnimationState] = useState(DEFAULT_ANIMATION_STATE);
    const [hasFace, setHasFace] = useState(false);
    const [isTracked, setIsTracked] = useState(false);
    const [isModelLoading, setIsModelLoading] = useState(false);
    const [trackedPeople, setTrackedPeople] = useState([]);
    const [isPerformanceThrottled, setIsPerformanceThrottled] = useState(false);
    const [orchestratorInstance, setOrchestratorInstance] = useState(null);
    const [analyzerManagerInstance, setAnalyzerManagerInstance] = useState(null);

    const onPersonChangeRef = useRef(onPersonChange);
    const onPersonEnterRef = useRef(onPersonEnter);
    const onPersonLeaveRef = useRef(onPersonLeave);
    const onPersonReidentifiedRef = useRef(onPersonReidentified);
    const onMainPersonChangeRef = useRef(onMainPersonChange);

    useEffect(() => {
        onPersonChangeRef.current = onPersonChange;
        onPersonEnterRef.current = onPersonEnter;
        onPersonLeaveRef.current = onPersonLeave;
        onPersonReidentifiedRef.current = onPersonReidentified;
        onMainPersonChangeRef.current = onMainPersonChange;
    });

    const analyzerManagerRef = useRef(null);
    const orchestratorRef = useRef(null);
    const eventSynthesizerRef = useRef(null);
    const animationSynthesizerRef = useRef(null);
    const multiFaceTrackerRef = useRef(new MultiFaceTracker({
        enabled: enableMultiTrack,
        enableReIdentification,
        maxFaces: 4,
        spawnDelayMs: 2500,
        despawnDelayMs: 2000,
        ghostTtlMs,
        onPersonChange: (event) => {
            onPersonChangeRef.current?.(event);
            if (event.type === 'spawned') {
                onPersonEnterRef.current?.(event.person, event.trackedPeople);
            } else if (event.type === 'despawned') {
                onPersonLeaveRef.current?.(event.person, event.trackedPeople);
            } else if (event.type === 'reidentified') {
                onPersonReidentifiedRef.current?.(event.person, event.trackedPeople);
            } else if (event.type === 'main_changed') {
                onMainPersonChangeRef.current?.(event.person, event.previousPerson);
            }
        }
    }));

    // Sync enabled state with tracker
    useEffect(() => {
        if (multiFaceTrackerRef.current) {
            multiFaceTrackerRef.current.setEnabled(enableMultiTrack);
            multiFaceTrackerRef.current.enableReIdentification = Boolean(enableReIdentification);
            if (!enableMultiTrack) {
                setTrackedPeople([]);
            }
        }
    }, [enableMultiTrack, enableReIdentification]);

    const requestRef = useRef(null);
    const lastFrameTimeRef = useRef(0);
    const lastFaceDetectedTimeRef = useRef(performance.now());
    const manualEmotionRef = useRef(null);
    const videoElementRef = useRef(null);
    const isRunningRef = useRef(false);

    // Initialize pipeline
    useEffect(() => {
        const init = async () => {
            try {
                // Initialize AnalyzerManager with the global eyePreference
                const analyzerManager = new AnalyzerManager({ eyePreference });
                await analyzerManager.initialize();
                analyzerManagerRef.current = analyzerManager;
                setAnalyzerManagerInstance(analyzerManager);

                const orchestrator = new EventOrchestrator({
                    timeWindow: 50,
                    priorityOrder: ['blink', 'emotion', 'gaze', 'breathing', 'pupil']
                });
                orchestratorRef.current = orchestrator;
                setOrchestratorInstance(orchestrator);

                analyzerManager.getAllAnalyzers().forEach(analyzer => {
                    orchestrator.registerAnalyzer(analyzer);
                });

                orchestrator.start();

                const eventSynthesizer = new LayeredEventSynthesizer();
                const animationSynthesizer = new AnimationSynthesizer();
                eventSynthesizerRef.current = eventSynthesizer;
                animationSynthesizerRef.current = animationSynthesizer;

                // Subscribe to synthesized events
                orchestrator.getSynthesizedStream().subscribe(synthesizedEvent => {
                    const synthesized = eventSynthesizer.synthesize(synthesizedEvent);
                    const state = animationSynthesizer.synthesize(synthesized);

                    // Apply manual emotion override
                    if (manualEmotionRef.current !== null) {
                        if (manualEmotionRef.current === 'blink') {
                            state.parameters.isBlinking = true;
                            state.parameters.eyelidOpenness = 0.0;
                        } else {
                            state.parameters.emotion = manualEmotionRef.current;
                            state.parameters.emotionConfidence = 1.0;
                            state.parameters.emotionActive = true;
                        }
                    }

                    setAnimationState(prevState => {
                        // Bail out of React render if discrete animation parameters haven't actually changed.
                        // Continuous tracking (gaze, breathing) is handled outside React now.
                        const newParamsStr = JSON.stringify(state.parameters);
                        const oldParamsStr = JSON.stringify(prevState.parameters);
                        const newAnimsStr = JSON.stringify(state.activeAnimations);
                        const oldAnimsStr = JSON.stringify(prevState.activeAnimations);

                        if (newParamsStr !== oldParamsStr || newAnimsStr !== oldAnimsStr) {
                            return state;
                        }
                        return prevState;
                    });
                });
            } catch (error) {
                // Errors are important - keep visible
                console.error('[useVisionPipeline] Init failed:', error);
            }
        };

        init();

        return () => {
            orchestratorRef.current?.dispose();
            analyzerManagerRef.current?.dispose();
        };
    }, []);

    // Prediction loop
    const predictWebcam = useCallback(async () => {
        const video = videoElementRef.current;
        if (!video || !isRunningRef.current) return;

        if (video.readyState < 2) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }

        const now = performance.now();
        const frameInterval = 1000 / analysisFrequency;

        if (now - lastFrameTimeRef.current < frameInterval) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }
        lastFrameTimeRef.current = now;

        const startTime = performance.now();
        const result = detectFace(video, now);
        const computeDuration = performance.now() - startTime;

        if (multiFaceTrackerRef.current) {
            multiFaceTrackerRef.current.recordPerformance(computeDuration);
            setIsPerformanceThrottled(multiFaceTrackerRef.current.isThrottled);
            const people = multiFaceTrackerRef.current.update(result, now);
            setTrackedPeople(people);
        }

        if (result?.faceLandmarks?.length > 0) {
            lastFaceDetectedTimeRef.current = now;
            setHasFace(true);
            setIsTracked(true);

            if (analyzerManagerRef.current) {
                // Pass primary face to analyzerManager for central behavior/orchestration
                await analyzerManagerRef.current.process({
                    faceLandmarks: result.faceLandmarks,
                    faceBlendshapes: result.faceBlendshapes,
                    facialTransformationMatrix: result.facialTransformationMatrix
                }, now, video);

                if (onAnalysisFrame) {
                    const gestureAnalyzer = analyzerManagerRef.current.getAnalyzer('meaning');
                    const headPose = gestureAnalyzer?.currentPose;
                    onAnalysisFrame(result, headPose);
                }
            }
        } else {
            setHasFace(false);

            // Debounce the tracking state Drop by 1 second (1000ms) to prevent flickering blinks
            const timeSinceLastFace = now - lastFaceDetectedTimeRef.current;
            if (timeSinceLastFace > (layer4Config.states.disengagedTimeoutMs || 1000)) {
                setIsTracked(false);
            }
        }

        requestRef.current = requestAnimationFrame(predictWebcam);
    }, [analysisFrequency, onAnalysisFrame]);

    // Start vision processing
    const start = useCallback(async (videoElement) => {
        if (!videoElement) return;

        videoElementRef.current = videoElement;
        isRunningRef.current = true;

        setIsModelLoading(true);
        try {
            await createFaceLandmarker();
        } catch (err) {
            console.error('[useVisionPipeline] Failed to load FaceLandmarker:', err);
        } finally {
            setIsModelLoading(false);
        }

        orchestratorRef.current?.setContext({ videoElement });
        predictWebcam();
    }, [predictWebcam]);

    // Stop vision processing
    const stop = useCallback(() => {
        isRunningRef.current = false;
        setIsModelLoading(false);
        if (multiFaceTrackerRef.current) {
            multiFaceTrackerRef.current.reset();
        }
        setTrackedPeople([]);
        if (requestRef.current) {
            cancelAnimationFrame(requestRef.current);
            requestRef.current = null;
        }
    }, []);

    // Manual emotion override
    const setManualEmotion = useCallback((emotion) => {
        manualEmotionRef.current = emotion;
    }, []);

    // Metrics (backward compat)
    const metrics = {
        isBlinking: false,
        gazeX: 0.5,
        gazeY: 0.5,
        eyelidOpenness: 0.8,
        currentEmotion: 'neutral',
        emotionConfidence: 0,
        emotionActive: false,
        breathingPhase: 0.5,
        pupilDilation: 0.5,
        rawGazeX: 0.5,
        rawGazeY: 0.5,
        ...(animationState?.parameters || {})
    };

    const mainPerson = trackedPeople.find(p => p.isMainUser) || trackedPeople[0] || null;

    const getGhostPeople = useCallback(() => {
        return multiFaceTrackerRef.current?.getGhostTracks() || [];
    }, []);

    const getKnownPeople = useCallback(() => {
        return multiFaceTrackerRef.current?.getKnownPeople() || [];
    }, []);

    const forgetPerson = useCallback((trackId) => {
        return multiFaceTrackerRef.current?.forgetPerson(trackId) || false;
    }, []);

    const clearGhostMemory = useCallback(() => {
        multiFaceTrackerRef.current?.clearGhostMemory();
    }, []);

    return {
        animationState,
        metrics,
        hasFace,
        isTracked,
        isModelLoading,
        trackedPeople,
        mainPerson,
        getGhostPeople,
        getKnownPeople,
        forgetPerson,
        clearGhostMemory,
        multiFaceTracker: multiFaceTrackerRef.current,
        isPerformanceThrottled,
        start,
        stop,
        setManualEmotion,
        analyzerManager: analyzerManagerInstance || analyzerManagerRef.current,
        orchestrator: orchestratorInstance || orchestratorRef.current
    };
};

