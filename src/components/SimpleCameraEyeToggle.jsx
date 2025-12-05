import React from 'react';
import { useSubliminal } from '../hooks/useSubliminal';
import { SubliminalEye } from './SubliminalEye';

/**
 * Minimal camera-based example:
 * - One eye
 * - One external button to start/stop the camera
 * - No menus or extra UI
 */
export const SimpleCameraEyeToggle = () => {
  const {
    metrics,
    animationState,
    isCameraOn,
    hasFace,
    toggleCamera,
    isCalibrating,
    setIsCalibrating,
    calibrationStep,
    handleCalibrationClick,
    CALIBRATION_DOTS,
    showGazePointer,
    setShowGazePointer,
    videoRef,
  } = useSubliminal({
    initialIsCameraOn: false,
    analysisFrequency: 30,
  });

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6 bg-[var(--bg-primary)]">
      <button
        type="button"
        onClick={toggleCamera}
        className="px-4 py-2 rounded-md bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors"
      >
        {isCameraOn ? 'Turn camera off' : 'Turn camera on'}
      </button>

      <div className="w-full h-[320px] max-w-[480px] flex items-center justify-center">
        <SubliminalEye
          metrics={metrics}
          animationState={animationState}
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
          scale={2.4}
        />
      </div>
    </div>
  );
};


