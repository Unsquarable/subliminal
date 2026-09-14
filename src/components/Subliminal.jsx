import React, { useState, useEffect } from 'react';
import { useSubliminal } from '../hooks/useSubliminal';
import { usePerceptionText } from '../hooks/usePerceptionText';
import { SubliminalEye } from './SubliminalEye';
import { ControlMenu } from './ControlMenu';
import { LayerDebugMenu } from './LayerDebugMenu';
import { OnboardingWizard } from './OnboardingWizard';

/**
 * Main Subliminal component using the modular analyzer system
 */
const Subliminal = ({
    isCameraOn: initialIsCameraOn = false,
    onCameraToggle,
    analysisFrequency = 30,
    enableMultiTrack = true,
    enableReIdentification = true,
    ghostTtlMs = 60000,
    mode = 'multi',
    onPersonChange,
    onPersonEnter,
    onPersonLeave,
    onPersonReidentified,
    onMainPersonChange
}) => {
    const [layersEnabled, setLayersEnabled] = useState({
        layer0: true,
        layer1: true,
        layer3: true,
        layer4: true
    });
    const [showWizard, setShowWizard] = useState(false);
    const [showPerceptionText, setShowPerceptionText] = useState(() => {
        const saved = localStorage.getItem('subliminal_show_perception');
        return saved !== null ? saved === 'true' : true;
    });

    useEffect(() => {
        localStorage.setItem('subliminal_show_perception', String(showPerceptionText));
    }, [showPerceptionText]);

    const {
        metrics,
        animationState,
        isCameraOn,
        cameraStatus,
        cameraError,
        isModelLoading,
        hasFace,
        isTracked,
        trackedPeople,
        isPerformanceThrottled,
        toggleCamera,
        isCalibrating,
        setIsCalibrating,
        calibrationStep,
        handleCalibrationClick,
        resetCalibration,
        showGazePointer,
        setShowGazePointer,
        videoRef,
        setManualEmotion,
        analyzerManager,
        orchestrator,
        eyePreference,
        setEyePreference,
        enableMultiTrack: isMultiTrackActive,
        setEnableMultiTrack,
        CALIBRATION_DOTS
    } = useSubliminal({
        initialIsCameraOn,
        analysisFrequency,
        enableMultiTrack,
        enableReIdentification,
        ghostTtlMs,
        mode,
        onPersonChange,
        onPersonEnter,
        onPersonLeave,
        onPersonReidentified,
        onMainPersonChange,
        onCameraChange: (isOn) => {
            if (onCameraToggle) onCameraToggle(isOn);
        }
    });

    // Real-time textual perception feedback
    const perception = usePerceptionText({
        orchestrator,
        animationState,
        isCameraOn,
        isTracked,
        hasFace,
        enabled: showPerceptionText
    });

    // Sync layer state with orchestrator on mount and when layersEnabled changes
    React.useEffect(() => {
        if (orchestrator) {
            // Apply saved layer states to orchestrator
            Object.entries(layersEnabled).forEach(([layerId, enabled]) => {
                orchestrator.setLayerEnabled(layerId, enabled);
            });
        }
    }, [orchestrator, layersEnabled]);

    const handleLayerToggle = (layerId, enabled) => {
        setLayersEnabled(prev => {
            const newState = {
                ...prev,
                [layerId]: enabled
            };
            // Persist to localStorage
            localStorage.setItem('subliminal_layers_enabled', JSON.stringify(newState));
            return newState;
        });

        // Filter events from RxJS streams via orchestrator
        if (orchestrator) {
            orchestrator.setLayerEnabled(layerId, enabled);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-[var(--bg-primary)] relative" style={{ overflow: 'clip' }}>
            <SubliminalEye
                metrics={metrics}
                animationState={animationState}
                isCameraOn={isCameraOn}
                cameraStatus={cameraStatus}
                cameraError={cameraError}
                isModelLoading={isModelLoading}
                hasFace={hasFace}
                isTracked={isTracked}
                trackedPeople={trackedPeople}
                isPerformanceThrottled={isPerformanceThrottled}
                videoRef={videoRef}
                isCalibrating={isCalibrating}
                calibrationStep={calibrationStep}
                handleCalibrationClick={handleCalibrationClick}
                CALIBRATION_DOTS={CALIBRATION_DOTS}
                showGazePointer={showGazePointer}
                setIsCalibrating={setIsCalibrating}
                toggleCamera={toggleCamera}
                perception={perception}
                showPerceptionText={showPerceptionText}
                enableMultiTrack={isMultiTrackActive}
                mode={isMultiTrackActive ? 'multi' : 'classic'}
            />

            {/* Layer-based Debug Menu */}
            {!isCalibrating && (
                <LayerDebugMenu
                    hasFace={isTracked}
                    setManualEmotion={setManualEmotion}
                    layersEnabled={layersEnabled}
                    onLayerToggle={handleLayerToggle}
                    analyzerManager={analyzerManager}
                    animationState={animationState}
                />
            )}

            {/* Controls Group - Bottom Right Menu Box */}
            {!isCalibrating && (
                <ControlMenu
                    isCameraOn={isCameraOn}
                    toggleCamera={toggleCamera}
                    showGazePointer={showGazePointer}
                    setShowGazePointer={setShowGazePointer}
                    showPerceptionText={showPerceptionText}
                    setShowPerceptionText={setShowPerceptionText}
                    enableMultiTrack={isMultiTrackActive}
                    setEnableMultiTrack={setEnableMultiTrack}
                    setIsCalibrating={setIsCalibrating}
                    resetCalibration={resetCalibration}
                    eyePreference={eyePreference}
                    setEyePreference={setEyePreference}
                    onResetTutorial={() => {
                        localStorage.removeItem('subliminal_onboarded');
                        setShowWizard(true);
                    }}
                />
            )}

            {/* Onboarding wizard – shown only on first visit (or when manually triggered) */}
            <OnboardingWizard forceShow={showWizard} onComplete={() => setShowWizard(false)} />
        </div>
    );
};

export default Subliminal;

