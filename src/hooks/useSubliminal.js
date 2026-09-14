import { useEffect, useCallback, useState } from 'react';
import { useCameraStream } from './useCameraStream.js';
import { useVisionPipeline } from './useVisionPipeline.js';
import { useCalibration } from './useCalibration.js';

/**
 * Main hook for Subliminal eye tracking and animation.
 * Composes camera, vision pipeline, and calibration hooks.
 * 
 * @param {Object} options
 * @param {boolean} options.initialIsCameraOn - Whether camera starts on
 * @param {number} options.analysisFrequency - Target FPS for face analysis
 * @param {Function} options.onCameraChange - Callback when camera state changes
 * @param {string} options.initialEyePreference - The initial eye tracking preference ('left'|'right'|'both')
 * @param {boolean} options.enableMultiTrack - Whether to enable multi-person spatial eye tracking and spawning
 * @param {'classic'|'multi'} options.mode - Convenience mode alias ('classic' for single eye, 'multi' for spatial spawning)
 * @returns {Object}
 */
export const useSubliminal = ({
    initialIsCameraOn = false,
    analysisFrequency = 30,
    initialEyePreference = 'both',
    enableMultiTrack = true,
    enableReIdentification = true,
    ghostTtlMs = 60000,
    mode = 'multi',
    onCameraChange,
    onPersonChange,
    onPersonEnter,
    onPersonLeave,
    onPersonReidentified,
    onMainPersonChange,
    onAnalysisFrame
} = {}) => {
    // Eye tracking preference (left/right/both)
    const [eyePreference, setEyePreference] = useState(initialEyePreference);

    // Multi-person spatial spawning modality (Classic Single Eye vs Multi-Person Spawning)
    const initialMultiState = mode === 'classic' ? false : (enableMultiTrack !== false);
    const [isMultiTrackEnabled, setIsMultiTrackEnabled] = useState(initialMultiState);

    // Sync state if controlled props change
    useEffect(() => {
        if (mode === 'classic') {
            setIsMultiTrackEnabled(false);
        } else if (enableMultiTrack !== undefined) {
            setIsMultiTrackEnabled(Boolean(enableMultiTrack));
        }
    }, [enableMultiTrack, mode]);

    // Vision pipeline (analyzers, orchestrator, animation, multi-tracking)
    const vision = useVisionPipeline({
        analysisFrequency,
        eyePreference,
        enableMultiTrack: isMultiTrackEnabled,
        enableReIdentification,
        ghostTtlMs,
        onPersonChange,
        onPersonEnter,
        onPersonLeave,
        onPersonReidentified,
        onMainPersonChange,
        onAnalysisFrame
    });

    // Camera stream
    const camera = useCameraStream({
        initialIsCameraOn,
        onCameraChange,
        onStreamReady: (videoElement) => {
            vision.start(videoElement);
        }
    });

    // Calibration
    const calibration = useCalibration({
        getGazeAnalyzer: () => vision.analyzerManager?.getAnalyzer('gaze'),
        getRawGaze: () => {
            const gazeAnalyzer = vision.analyzerManager?.getAnalyzer('gaze');
            return gazeAnalyzer?.getRawGazePosition?.() || { x: 0.5, y: 0.5 };
        }
    });

    // Stop vision when camera turns off
    useEffect(() => {
        if (!camera.isCameraOn) {
            vision.stop();
        }
    }, [camera.isCameraOn, vision.stop]);

    // Include raw gaze in metrics
    const getMetrics = useCallback(() => {
        const gazeAnalyzer = vision.analyzerManager?.getAnalyzer('gaze');
        const rawGaze = gazeAnalyzer?.getRawGazePosition?.() || null;
        return {
            ...vision.metrics,
            rawGazeX: rawGaze?.x ?? vision.metrics.rawGazeX ?? 0.5,
            rawGazeY: rawGaze?.y ?? vision.metrics.rawGazeY ?? 0.5
        };
    }, [vision.metrics, vision.analyzerManager]);

    return {
        // Metrics & state
        metrics: getMetrics(),
        animationState: vision.animationState,
        hasFace: vision.hasFace,
        isTracked: vision.isTracked,
        isModelLoading: vision.isModelLoading,
        trackedPeople: vision.trackedPeople,
        mainPerson: vision.mainPerson,
        getGhostPeople: vision.getGhostPeople,
        getKnownPeople: vision.getKnownPeople,
        forgetPerson: vision.forgetPerson,
        clearGhostMemory: vision.clearGhostMemory,
        multiFaceTracker: vision.multiFaceTracker,
        isPerformanceThrottled: vision.isPerformanceThrottled,

        // Camera
        isCameraOn: camera.isCameraOn,
        cameraStatus: camera.cameraStatus,
        cameraError: camera.cameraError,
        toggleCamera: camera.toggleCamera,
        videoRef: camera.videoRef,
        videoElement: camera.videoElement,

        // Calibration
        isCalibrating: calibration.isCalibrating,
        setIsCalibrating: calibration.setIsCalibrating,
        calibrationStep: calibration.calibrationStep,
        calibrationPoints: calibration.calibrationPoints,
        handleCalibrationClick: calibration.handleCalibrationClick,
        resetCalibration: calibration.resetCalibration,
        showGazePointer: calibration.showGazePointer,
        setShowGazePointer: calibration.setShowGazePointer,
        CALIBRATION_DOTS: calibration.CALIBRATION_DOTS,

        // Multi-Person Spatial Modality vs Classic Single Eye
        enableMultiTrack: isMultiTrackEnabled,
        setEnableMultiTrack: setIsMultiTrackEnabled,
        mode: isMultiTrackEnabled ? 'multi' : 'classic',
        setMode: (m) => setIsMultiTrackEnabled(m !== 'classic'),

        // Advanced
        setManualEmotion: vision.setManualEmotion,
        analyzerManager: vision.analyzerManager,
        orchestrator: vision.orchestrator,
        eyePreference,
        setEyePreference
    };
};
