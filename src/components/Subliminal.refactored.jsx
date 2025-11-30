import React, { useState } from 'react';
import { useSubliminalRefactored } from '../hooks/useSubliminal.refactored';
import { SubliminalEye } from './SubliminalEye';
import { ControlMenu } from './ControlMenu';
import { LayerDebugMenu } from './LayerDebugMenu';

/**
 * Main Subliminal component using the modular analyzer system
 */
const SubliminalRefactored = ({ isCameraOn: initialIsCameraOn = false, onCameraToggle, analysisFrequency = 30 }) => {
    const [layersEnabled, setLayersEnabled] = useState({
        layer0: true,
        layer1: true,
        layer3: true,
        layer4: true
    });

    const {
        metrics,
        animationState,
        isCameraOn,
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
        CALIBRATION_DOTS
    } = useSubliminalRefactored({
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
        <div className="flex flex-col items-center justify-center h-screen bg-[var(--bg-primary)] overflow-hidden relative">
            <SubliminalEye
                metrics={metrics}
                animationState={animationState}
                isCameraOn={isCameraOn}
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
                    setManualEmotion={setManualEmotion}
                    layersEnabled={layersEnabled}
                    onLayerToggle={handleLayerToggle}
                    analyzerManager={analyzerManager}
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
                />
            )}
        </div>
    );
};

export default SubliminalRefactored;

