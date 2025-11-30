import React from 'react';
import { useSubliminalRefactored } from '../hooks/useSubliminal.refactored';
import { SubliminalEye } from './SubliminalEye';
import { ControlMenu } from './ControlMenu';
import { EmotionDebugMenu } from './EmotionDebugMenu';

/**
 * Refactored Subliminal component using the new modular analyzer system
 */
const SubliminalRefactored = ({ isCameraOn: initialIsCameraOn = false, onCameraToggle, analysisFrequency = 30 }) => {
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

            {/* Emotion Debug Menu - Above Controls */}
            {!isCalibrating && (
                <EmotionDebugMenu setManualEmotion={setManualEmotion} />
            )}

            {/* Controls Group - Bottom Left Menu Box */}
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

            {/* Debug indicator showing we're using the refactored system */}
            <div className="absolute top-4 right-4 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-mono border border-green-500/30">
                MODULAR SYSTEM
            </div>
        </div>
    );
};

export default SubliminalRefactored;

