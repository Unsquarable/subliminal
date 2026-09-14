import React from 'react';
import { DynamicEyeLogo } from './DynamicEyeLogo';
import { MultiSubliminalCanvas } from './MultiSubliminalCanvas';
import { PerceptionCaption } from './PerceptionCaption';
import { signalStore } from '../orchestration/SignalStore.js';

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
    animationState = null,
    isCameraOn,
    cameraStatus = 'idle',
    cameraError = null,
    isModelLoading = false,
    hasFace,
    isTracked = false,
    trackedPeople = [],
    enableMultiTrack = true,
    mode = 'multi',
    isPerformanceThrottled = false,
    videoRef,
    isCalibrating,
    calibrationStep,
    handleCalibrationClick,
    CALIBRATION_DOTS,
    showGazePointer,
    setIsCalibrating,
    toggleCamera,
    perception = null,
    showPerceptionText = true,
    scale = 3
}) => {
    // Safe metrics for rendering
    const safeMetrics = metrics || defaultMetrics;

    // Gaze pointer: read continuously from SignalStore via rAF
    const gazePointerRef = React.useRef(null);
    React.useEffect(() => {
        let animFrameId;
        const loop = () => {
            if (gazePointerRef.current) {
                const signals = signalStore.getAll();
                const x = isNaN(signals.gazeX) ? 0.5 : signals.gazeX;
                const y = isNaN(signals.gazeY) ? 0.5 : signals.gazeY;
                gazePointerRef.current.style.left = `${x * 100}%`;
                gazePointerRef.current.style.top = `${y * 100}%`;
            }
            animFrameId = requestAnimationFrame(loop);
        };
        animFrameId = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(animFrameId);
    }, []);

    const isLoading = isCameraOn && (!isTracked || isModelLoading || cameraStatus === 'requesting');
    
    // Check if multi-person spawning is active or classic single-eye mode is enforced
    const isClassicMode = mode === 'classic' || enableMultiTrack === false;
    const isSpatialMultiActive = !isClassicMode && isCameraOn && isTracked && trackedPeople.length > 0;

    let loadingMessage = null;
    if (cameraStatus === 'requesting') {
        loadingMessage = 'Requesting camera access...';
    } else if (isModelLoading) {
        loadingMessage = 'Loading vision models...';
    } else if (isCameraOn && !hasFace) {
        loadingMessage = 'Looking for face in frame...';
    }

    const mainPerson = isSpatialMultiActive ? (trackedPeople.find(p => p.isMainUser) || trackedPeople[0]) : null;
    const captionAnchorLeft = isSpatialMultiActive && mainPerson?.slotX !== undefined
        ? `${mainPerson.slotX * 100}%`
        : '50%';
    const captionScale = isSpatialMultiActive && mainPerson?.scale ? mainPerson.scale : 1.0;
    const captionTopOffset = Math.round(85 * captionScale + 25);
    const captionAnchorTop = isSpatialMultiActive && mainPerson?.slotY !== undefined
        ? `calc(${mainPerson.slotY * 100}% + ${captionTopOffset}px)`
        : 'calc(50% + 130px)';

    return (
        <div className="relative flex flex-col items-center justify-center w-full h-full gap-8">
            {/* Video for Processing */}
            <video
                ref={videoRef}
                className="fixed top-0 left-0 w-px h-px opacity-0 pointer-events-none"
                autoPlay
                playsInline
                muted
            />

            {/* Multi-Person Spatial Eyes Overlay */}
            {isSpatialMultiActive ? (
                <MultiSubliminalCanvas
                    trackedPeople={trackedPeople}
                    isCameraOn={isCameraOn}
                    isTracked={isTracked}
                    animationState={animationState}
                    scale={scale}
                />
            ) : (
                /* Central Dynamic Eye with Click-to-Wake when single/idle */
                <div
                    onClick={toggleCamera}
                    className={`relative z-10 transform scale-150 md:scale-200 lg:scale-[${scale}] transition-transform duration-300 ${
                        !isCameraOn ? 'cursor-pointer hover:scale-[1.6] md:hover:scale-[2.1]' : ''
                    }`}
                    title={!isCameraOn ? 'Click to wake up eye' : 'Camera active'}
                    role={!isCameraOn ? 'button' : undefined}
                    tabIndex={!isCameraOn ? 0 : undefined}
                    onKeyDown={e => {
                        if (!isCameraOn && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            toggleCamera?.();
                        }
                    }}
                >
                    <DynamicEyeLogo
                        id="central"
                        isFocused={isCameraOn}
                        size={200}
                        isOpen={isCameraOn && isTracked}
                        isCameraOn={isCameraOn}
                        animationState={animationState}
                    />
                </div>
            )}

            {/* Interactive Status & Perception Subtitles Anchored Below Center/Focus Eye */}
            <div
                className="fixed z-40 flex flex-col items-center gap-3 w-full max-w-lg px-4 pointer-events-none transform -translate-x-1/2"
                style={{
                    left: captionAnchorLeft,
                    top: captionAnchorTop,
                    transition: 'left 2.5s cubic-bezier(0.25, 1, 0.35, 1), top 2.5s cubic-bezier(0.25, 1, 0.35, 1), transform 2.5s cubic-bezier(0.25, 1, 0.35, 1)'
                }}
            >
                {cameraError ? (
                    <div className="pointer-events-auto px-4 py-2 rounded-xl bg-red-950/90 border border-red-500/60 text-red-200 text-xs md:text-sm flex items-center gap-2 shadow-2xl backdrop-blur-md max-w-md text-center">
                        <span>⚠️</span>
                        <span>{cameraError}</span>
                        <button
                            onClick={toggleCamera}
                            className="ml-2 px-2.5 py-1 rounded bg-red-600 hover:bg-red-500 text-white font-bold text-xs cursor-pointer shadow"
                        >
                            Retry
                        </button>
                    </div>
                ) : isLoading && loadingMessage ? (
                    <div className="pointer-events-auto px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/50 text-purple-200 text-xs md:text-sm flex items-center gap-2 animate-pulse backdrop-blur-md shadow-lg">
                        <div className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                        <span>{loadingMessage}</span>
                    </div>
                ) : !isCameraOn ? (
                    <button
                        onClick={toggleCamera}
                        className="pointer-events-auto px-5 py-2.5 rounded-full bg-purple-900/60 hover:bg-purple-800/80 border border-purple-400/40 text-purple-100 text-xs md:text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-xl backdrop-blur-md flex items-center gap-2 cursor-pointer"
                    >
                        <span>👁️</span>
                        <span>Click to start camera & eye tracking</span>
                    </button>
                ) : null}

                {/* Textual Perception Caption Scaled by Distance */}
                {showPerceptionText && perception && (
                    <PerceptionCaption perception={perception} scale={captionScale} />
                )}
            </div>

            {/* Debug Gaze Pointer – position updated via rAF from SignalStore (no React re-render needed) */}
            {isCameraOn && showGazePointer && (
                <div
                    ref={gazePointerRef}
                    className="fixed w-6 h-6 bg-red-500 rounded-full z-[100] pointer-events-none transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(255,0,0,0.8)] border-2 border-white opacity-80"
                    style={{ left: '50%', top: '50%' }}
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
