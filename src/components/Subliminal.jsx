import React, { useState } from 'react';
import { useSubliminal } from '../hooks/useSubliminal';
import { SubliminalEye } from './SubliminalEye';
import { ControlMenu } from './ControlMenu';
import { LayerDebugMenu } from './LayerDebugMenu';
import { OnboardingWizard } from './OnboardingWizard';

/**
 * Main Subliminal component using the modular analyzer system
 */
const Subliminal = ({ isCameraOn: initialIsCameraOn = false, onCameraToggle, analysisFrequency = 30 }) => {
    const [layersEnabled, setLayersEnabled] = useState({
        layer0: true,
        layer1: true,
        layer3: true,
        layer4: true
    });
    const [showWizard, setShowWizard] = useState(false);

    const {
        metrics,
        animationState,
        isCameraOn,
        hasFace,
        isTracked,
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
        CALIBRATION_DOTS
    } = useSubliminal({
        initialIsCameraOn,
        analysisFrequency,
        onCameraChange: (isOn) => {
            if (onCameraToggle) onCameraToggle(isOn);
        }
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
        // This is the main filtering mechanism - events are filtered before processing
        // Analyzers still run, but their events are filtered out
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
                hasFace={hasFace}
                isTracked={isTracked}
                videoRef={videoRef}
                isCalibrating={isCalibrating}
                calibrationStep={calibrationStep}
                handleCalibrationClick={handleCalibrationClick}
                CALIBRATION_DOTS={CALIBRATION_DOTS}
                showGazePointer={showGazePointer}
                setIsCalibrating={setIsCalibrating}
                toggleCamera={toggleCamera}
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

