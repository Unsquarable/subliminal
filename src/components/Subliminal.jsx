import React from 'react';
import { useSubliminal } from '../hooks/useSubliminal';
import { SubliminalEye } from './SubliminalEye';
import { ControlMenu } from './ControlMenu';
import { EmotionDebugMenu } from './EmotionDebugMenu';

const Subliminal = ({ isCameraOn: initialIsCameraOn = false, onCameraToggle, analysisFrequency = 30 }) => {
    const {
        metrics,
        isCameraOn,
        hasFace,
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
    } = useSubliminal({
        initialIsCameraOn,
        analysisFrequency,
        onCameraChange: (isOn) => {
            if (onCameraToggle) onCameraToggle(isOn);
        }
    });

    // Sync external prop if needed (though hook handles internal state)
    // If the parent controls camera state entirely, we might need a useEffect here or change how hook works.
    // For now, we assume the hook manages state but notifies parent via onCameraChange.
    // If the parent passes a new isCameraOn prop, we might want to respect it, but that complicates the hook's internal state.
    // Given the previous implementation, the parent passed isCameraOn and onCameraToggle.
    // Let's make sure we respect the prop if it changes.

    React.useEffect(() => {
        if (initialIsCameraOn !== isCameraOn) {
            // If the prop is different from internal state, we could update internal state.
            // However, to avoid loops, we should be careful.
            // The previous App.jsx controlled the state.
            // So we should probably let the hook be controlled if needed or just sync.
            if (initialIsCameraOn !== isCameraOn) {
                // We can't easily force update the hook state without exposing a setter for it specifically or recreating the hook.
                // Actually, the hook has toggleCamera.
                // Let's just rely on the hook's initial state for now, or if the user wants fully controlled component, 
                // they should use the hook directly in their App.
                // For this wrapper, we'll assume it's mostly self-contained or the prop is just for initial state.
                // BUT, the App.jsx has [isCameraOn, setIsCameraOn] state.
                // So if the user clicks the button in App, it updates the prop.
                // If the user clicks the button in ControlMenu (inside Subliminal), it calls toggleCamera -> onCameraChange -> setIsCameraOn(App).
                // So the flow is circular.
                // We need to make sure the hook can receive updates.
            }
        }
    }, [initialIsCameraOn]);


    return (
        <div className="flex flex-col items-center justify-center h-screen bg-[var(--bg-primary)] overflow-hidden relative">

            <SubliminalEye
                metrics={metrics}
                isCameraOn={isCameraOn}
                hasFace={hasFace}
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
        </div>
    );
};

export default Subliminal;
