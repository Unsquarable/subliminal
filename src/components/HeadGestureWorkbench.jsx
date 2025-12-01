import React from 'react';
import { useSubliminal } from '../hooks/useSubliminal';
import { SubliminalEye } from './SubliminalEye';
import {
    layer0Config,
    layer1Config,
    layer3Config,
    layer4Config,
    orchestratorConfig,
} from '../config/layerBehaviorConfig.js';

/**
 * Head Gesture Workbench
 *
 * Developer-facing page to inspect and (later) fine-tune:
 * - Layer 3 (Meaning) head gesture detection thresholds
 * - Related Layer 0/1/4 parameters that influence perception
 *
 * First iteration: read-only view of config + live eye running the full pipeline.
 */
export const HeadGestureWorkbench = () => {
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
        resetCalibration,
        showGazePointer,
        setShowGazePointer,
        videoRef,
        analyzerManager,
        orchestrator,
        CALIBRATION_DOTS,
    } = useSubliminal({
        initialIsCameraOn: true,
        analysisFrequency: 30,
    });

    // Placeholder for future: subscribe to gesture/meaning events for live logs
    React.useEffect(() => {
        if (!orchestrator) return;
        const sub = orchestrator.getSynthesizedStream().subscribe(() => {
            // In a later iteration, we will collect per-frame meaning/gesture diagnostics here.
        });
        return () => sub.unsubscribe();
    }, [orchestrator]);

    return (
        <div className="flex h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-hidden">
            {/* Left: Live eye + camera */}
            <div className="flex-1 flex flex-col items-center justify-center border-r border-[var(--border)] relative">
                <div className="absolute top-4 left-4 text-xs px-2 py-1 rounded bg-[var(--bg-secondary)] border border-[var(--border)]">
                    Head Gesture Workbench (Layer 3)
                </div>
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
                    scale={3}
                />
                <div className="absolute bottom-4 left-4 text-[10px] text-[var(--text-secondary)] space-x-3">
                    <button
                        onClick={resetCalibration}
                        className="px-2 py-1 rounded border border-[var(--border)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)]"
                    >
                        Reset Calibration
                    </button>
                    <button
                        onClick={() => setShowGazePointer(!showGazePointer)}
                        className="px-2 py-1 rounded border border-[var(--border)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)]"
                    >
                        {showGazePointer ? 'Hide Gaze Pointer' : 'Show Gaze Pointer'}
                    </button>
                </div>
            </div>

            {/* Right: Config + (later) live gesture diagnostics */}
            <div className="w-[360px] md:w-[420px] lg:w-[460px] p-4 overflow-y-auto bg-[var(--bg-secondary)] border-l border-[var(--border)] text-xs space-y-4">
                <div>
                    <div className="text-[11px] font-semibold mb-1">Orchestrator</div>
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-2 space-y-1">
                        <div>timeWindow: <span className="font-mono">{orchestratorConfig.timeWindowMs} ms</span></div>
                        <div>priorityOrder:</div>
                        <div className="font-mono break-all">
                            {JSON.stringify(orchestratorConfig.priorityOrder)}
                        </div>
                    </div>
                </div>

                <div>
                    <div className="text-[11px] font-semibold mb-1">Layer 0 – Mirroring (excerpt)</div>
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-2 space-y-1">
                        <div className="font-semibold text-[10px]">Gaze</div>
                        <div className="font-mono break-all">
                            {JSON.stringify(layer0Config.gaze, null, 2)}
                        </div>
                        <div className="mt-2 font-semibold text-[10px]">Breathing</div>
                        <div className="font-mono break-all">
                            {JSON.stringify(layer0Config.breathing, null, 2)}
                        </div>
                    </div>
                </div>

                <div>
                    <div className="text-[11px] font-semibold mb-1">Layer 1 – Emotions (gating)</div>
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-2">
                        <div className="font-mono break-all">
                            {JSON.stringify(layer1Config.emotions, null, 2)}
                        </div>
                    </div>
                </div>

                <div>
                    <div className="text-[11px] font-semibold mb-1">Layer 3 – Meaning (Head Gestures)</div>
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-2 space-y-2">
                        <div className="font-semibold text-[10px]">Analyzer</div>
                        <div className="font-mono break-all mb-1">
                            {JSON.stringify(layer3Config.gestures.analyzer, null, 2)}
                        </div>
                        <div className="font-semibold text-[10px]">Detector Thresholds</div>
                        <div className="font-mono break-all">
                            {JSON.stringify(layer3Config.gestures.detector, null, 2)}
                        </div>
                    </div>
                </div>

                <div>
                    <div className="text-[11px] font-semibold mb-1">Layer 4 – States (Blink / Disengaged)</div>
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-2 space-y-2">
                        <div className="font-semibold text-[10px]">States</div>
                        <div className="font-mono break-all mb-1">
                            {JSON.stringify(layer4Config.states, null, 2)}
                        </div>
                        <div className="font-semibold text-[10px]">Blink</div>
                        <div className="font-mono break-all">
                            {JSON.stringify(layer4Config.blink, null, 2)}
                        </div>
                    </div>
                </div>

                <div className="text-[10px] text-[var(--text-secondary)]">
                    This workbench is WIP. Next steps: add sliders to modify these configs at runtime,
                    visualize pose/gesture signals, and export tuned parameters or labeled datasets.
                </div>
            </div>
        </div>
    );
};


