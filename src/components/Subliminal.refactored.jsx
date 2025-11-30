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
        CALIBRATION_DOTS
    } = useSubliminalRefactored({
        initialIsCameraOn,
        analysisFrequency,
        onCameraChange: (isOn) => {
            if (onCameraToggle) onCameraToggle(isOn);
        }
    });

    // Sync external prop if needed
    React.useEffect(() => {
        if (initialIsCameraOn !== isCameraOn) {
            // Sync logic handled by hook
        }
    }, [initialIsCameraOn]);

    const handleLayerToggle = (layerId, enabled) => {
        setLayersEnabled(prev => ({
            ...prev,
            [layerId]: enabled
        }));

        // Toggle analyzers based on layer
        if (analyzerManager) {
            if (layerId === 'layer0') {
                // Layer 0: Mirroring - toggle blink, gaze, pupil, breathing analyzers
                const analyzers = ['blink', 'gaze', 'pupil', 'breathing'];
                analyzers.forEach(id => {
                    const analyzer = analyzerManager.getAnalyzer(id);
                    if (analyzer) {
                        analyzer.setEnabled(enabled);
                    }
                });
            } else if (layerId === 'layer1') {
                // Layer 1: Emotions - toggle emotion analyzer
                const analyzer = analyzerManager.getAnalyzer('emotion');
                if (analyzer) {
                    analyzer.setEnabled(enabled);
                }
            } else if (layerId === 'layer4') {
                // Layer 4: States - blink is already in layer0, but we can disable it here
                // Actually, blinking is part of layer 0, so we'll handle states differently
                // For now, we can disable attention analyzer which affects states
                const analyzer = analyzerManager.getAnalyzer('attention');
                if (analyzer) {
                    analyzer.setEnabled(enabled);
                }
            }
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
                    analyzerManager={analyzerManager}
                    layersEnabled={layersEnabled}
                    onLayerToggle={handleLayerToggle}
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

