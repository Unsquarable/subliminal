import React from 'react';
import { DynamicEyeLogo } from './DynamicEyeLogo';

// Default metrics to prevent errors when metrics are still initializing
const defaultMetrics = {
    isBlinking: false,
    gazeX: 0.5,
    gazeY: 0.5,
    eyelidOpenness: 0.8,
    currentEmotion: 'neutral',
    emotionConfidence: 0,
    emotionActive: false,
    breathingRate: 15,
    breathingPhase: 0.5,
    pupilDilation: 0.5
};

export const SubliminalEye = ({
    metrics,
    animationState = null, // New: Optional animation state from refactored system
    isCameraOn,
    hasFace,
    videoRef,
    isCalibrating,
    calibrationStep,
    handleCalibrationClick,
    CALIBRATION_DOTS,
    showGazePointer,
    setIsCalibrating,
    toggleCamera, // Add toggleCamera prop
    scale = 3 // Default scale
}) => {
    // Use default metrics if metrics is undefined or null
    // This allows the video element to be rendered immediately while metrics initialize
    const safeMetrics = metrics || defaultMetrics;

    return (
        <div className="relative flex items-center justify-center w-full h-full">
            {/* Video for Processing - Must be visible for browser to render frames
                This is rendered immediately, even before metrics are ready */}
            <video
                ref={videoRef}
                className="fixed top-0 left-0 w-px h-px opacity-0 pointer-events-none"
                autoPlay
                playsInline
                muted
            />

            {/* Central Dynamic Eye - Clickable */}
            <div
                className={`relative z-10 transform scale-150 md:scale-200 lg:scale-[${scale}] cursor-pointer`}
                onClick={toggleCamera}
                title={isCameraOn ? "Click to turn camera off" : "Click to turn camera on"}
            >
                <DynamicEyeLogo
                    isFocused={isCameraOn}
                    isBlinking={safeMetrics.isBlinking ?? false}
                    gazeX={safeMetrics.gazeX ?? 0.5}
                    gazeY={safeMetrics.gazeY ?? 0.5}
                    eyelidOpenness={safeMetrics.eyelidOpenness ?? 0.8}
                    size={200}
                    isOpen={isCameraOn}
                    currentEmotion={safeMetrics.currentEmotion ?? 'neutral'}
                    emotionConfidence={safeMetrics.emotionConfidence ?? 0}
                    emotionActive={safeMetrics.emotionActive ?? false}
                    breathingRate={safeMetrics.breathingRate ?? 15}
                    breathingPhase={safeMetrics.breathingPhase ?? 0.5}
                    pupilDilation={safeMetrics.pupilDilation ?? 0.5}
                    animationState={animationState}
                />
            </div>

            {/* Debug Gaze Pointer */}
            {isCameraOn && showGazePointer && safeMetrics && (
                <div
                    className="fixed w-6 h-6 bg-red-500 rounded-full z-[100] pointer-events-none transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(255,0,0,0.8)] border-2 border-white opacity-80"
                    style={{
                        left: `${(safeMetrics.gazeX ?? 0.5) * 100}%`,
                        top: `${(safeMetrics.gazeY ?? 0.5) * 100}%`,
                        transition: 'left 0.1s ease-out, top 0.1s ease-out'
                    }}
                />
            )}

            {/* Calibration Overlay */}
            {isCalibrating && (
                <div className="fixed top-0 left-0 w-screen h-screen z-[9999] bg-black flex flex-col items-center justify-center">
                    {CALIBRATION_DOTS.map((dot, index) => (
                        index === calibrationStep && (
                            <div
                                key={index}
                                className="absolute w-12 h-12 bg-red-500 rounded-full cursor-pointer animate-pulse border-4 border-white/20 hover:scale-110 transition-transform"
                                style={{ left: `${dot.x}%`, top: `${dot.y}%`, transform: 'translate(-50%, -50%)' }}
                                onClick={() => handleCalibrationClick(dot.x, dot.y)}
                            />
                        )
                    ))}

                    {/* Instructions and Controls */}
                    <div className="absolute top-[65%] flex flex-col items-center gap-6 w-full pointer-events-none">
                        <div className="text-white text-3xl font-bold tracking-wider drop-shadow-lg text-center px-4">
                            Look at the Red Dot <span className="text-red-500">●</span>
                            <div className="text-lg font-normal text-white/70 mt-2">
                                Step {calibrationStep + 1} of 9
                            </div>
                        </div>

                        <button
                            onClick={() => setIsCalibrating(false)}
                            className="pointer-events-auto px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all hover:scale-105 active:scale-95 backdrop-blur-md"
                        >
                            Cancel Calibration
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
