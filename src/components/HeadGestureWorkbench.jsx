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

    // Workbench state: which layer is being fine-tuned, and whether we are in "test" mode
    const [focusedLayer, setFocusedLayer] = React.useState('layer3'); // default: Meaning
    const [isTestMode, setIsTestMode] = React.useState(false);
    const [layerStates, setLayerStates] = React.useState({
        layer0: true,
        layer1: true,
        layer3: true,
        layer4: true,
    });
    const savedLayerStatesRef = React.useRef(null);

    // Keep orchestrator layers in sync with workbench focus state
    React.useEffect(() => {
        if (!orchestrator) return;

        // If test mode is on, all layers should be enabled
        if (isTestMode) {
            const allTrue = { layer0: true, layer1: true, layer3: true, layer4: true };
            Object.entries(allTrue).forEach(([id, enabled]) => {
                orchestrator.setLayerEnabled(id, enabled);
            });
            setLayerStates(allTrue);
            return;
        }

        // When not in test mode, enable only the focused layer (fine-tuning mode)
        const nextStates = {
            layer0: focusedLayer === 'layer0',
            layer1: focusedLayer === 'layer1',
            layer3: focusedLayer === 'layer3',
            layer4: focusedLayer === 'layer4',
        };

        Object.entries(nextStates).forEach(([id, enabled]) => {
            orchestrator.setLayerEnabled(id, enabled);
        });
        setLayerStates(nextStates);
    }, [orchestrator, focusedLayer, isTestMode]);

    const handleFocusedLayerChange = (layerId) => {
        setFocusedLayer(layerId);
    };

    const handleTestModeToggle = () => {
        setIsTestMode(prev => {
            const next = !prev;
            if (next) {
                // Entering test mode: save current focused-only states
                savedLayerStatesRef.current = layerStates;
            } else if (savedLayerStatesRef.current && orchestrator) {
                // Leaving test mode: restore previous per-layer states
                const restored = savedLayerStatesRef.current;
                Object.entries(restored).forEach(([id, enabled]) => {
                    orchestrator.setLayerEnabled(id, enabled);
                });
                setLayerStates(restored);
            }
            return next;
        });
    };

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
                {/* Global workbench controls */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="text-[11px] font-semibold">Workbench Mode</div>
                        <div className="flex items-center gap-2 text-[10px]">
                            <span className="text-[var(--text-secondary)]">Test all layers</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={isTestMode}
                                    onChange={handleTestModeToggle}
                                />
                                <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 rounded-full peer-checked:bg-green-600 transition-colors duration-200 ease-in-out">
                                    <div className={`h-3 w-3 bg-white rounded-full border border-gray-300 transform transition-transform duration-200 ease-in-out translate-y-0.5 ${isTestMode ? 'translate-x-4' : 'translate-x-0.5'}`} />
                                </div>
                            </label>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                        {['layer0', 'layer1', 'layer3', 'layer4'].map(id => (
                            <button
                                key={id}
                                type="button"
                                onClick={() => handleFocusedLayerChange(id)}
                                className={`px-2 py-1 rounded border text-[10px] ${
                                    focusedLayer === id && !isTestMode
                                        ? 'bg-green-700 border-green-500 text-white'
                                        : 'bg-[var(--bg-secondary)] border-[var(--border)] text-[var(--text-secondary)]'
                                }`}
                                disabled={isTestMode}
                            >
                                {id === 'layer0' && 'Layer 0 – Mirroring'}
                                {id === 'layer1' && 'Layer 1 – Emotions'}
                                {id === 'layer3' && 'Layer 3 – Meaning'}
                                {id === 'layer4' && 'Layer 4 – States'}
                            </button>
                        ))}
                    </div>
                    <div className="text-[10px] text-[var(--text-secondary)] mt-1">
                        Fine‑tune by focusing one layer at a time (others disabled). Enable <b>Test all layers</b> to
                        temporarily reactivate everything and see combined behavior.
                    </div>
                </div>

                {/* Orchestrator config */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="text-[11px] font-semibold mb-1">Orchestrator</div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Time window (ms)</label>
                            <input
                                type="number"
                                value={orchestratorConfig.timeWindowMs}
                                readOnly
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Blending enabled</label>
                            <input
                                type="text"
                                readOnly
                                value={orchestratorConfig.enableBlending ? 'true' : 'false'}
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                    </div>
                    <div className="mt-2">
                        <label className="text-[10px] text-[var(--text-secondary)]">Priority order</label>
                        <div className="mt-1 font-mono text-[10px] break-all bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5">
                            {JSON.stringify(orchestratorConfig.priorityOrder)}
                        </div>
                    </div>
                </div>

                {/* Layer 0 – Mirroring */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="text-[11px] font-semibold">Layer 0 – Mirroring (Gaze & Breathing)</div>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${layerStates.layer0 ? 'bg-green-700 text-white' : 'bg-gray-700 text-gray-300'}`}>
                            {layerStates.layer0 ? 'Active' : 'Disabled'}
                        </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Gaze sensitivity</label>
                            <input
                                type="number"
                                readOnly
                                value={layer0Config.gaze.sensitivity}
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Gaze center X</label>
                            <input
                                type="number"
                                readOnly
                                value={layer0Config.gaze.centerX}
                                step="0.01"
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Gaze center Y</label>
                            <input
                                type="number"
                                readOnly
                                value={layer0Config.gaze.centerY}
                                step="0.01"
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Gaze smoothing α</label>
                            <input
                                type="number"
                                readOnly
                                value={layer0Config.gaze.smoothingAlpha}
                                step="0.01"
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Breathing min BPM</label>
                            <input
                                type="number"
                                readOnly
                                value={layer0Config.breathing.minBreathingRate}
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Breathing max BPM</label>
                            <input
                                type="number"
                                readOnly
                                value={layer0Config.breathing.maxBreathingRate}
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                    </div>
                </div>

                {/* Layer 1 – Emotions */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="text-[11px] font-semibold">Layer 1 – Emotions</div>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${layerStates.layer1 ? 'bg-green-700 text-white' : 'bg-gray-700 text-gray-300'}`}>
                            {layerStates.layer1 ? 'Active' : 'Disabled'}
                        </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Neutral threshold</label>
                            <input
                                type="number"
                                readOnly
                                value={layer1Config.emotions.neutralThreshold}
                                step="0.01"
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Confidence smoothing</label>
                            <input
                                type="number"
                                readOnly
                                value={layer1Config.emotions.confidenceSmoothing}
                                step="0.01"
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Min duration (ms)</label>
                            <input
                                type="number"
                                readOnly
                                value={layer1Config.emotions.minDurationMs}
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Min confidence</label>
                            <input
                                type="number"
                                readOnly
                                value={layer1Config.emotions.minConfidence}
                                step="0.01"
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                    </div>
                </div>

                {/* Layer 3 – Meaning (Head Gestures) */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="text-[11px] font-semibold">Layer 3 – Meaning (Head Gestures)</div>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${layerStates.layer3 ? 'bg-green-700 text-white' : 'bg-gray-700 text-gray-300'}`}>
                            {layerStates.layer3 ? 'Active' : 'Disabled'}
                        </span>
                    </div>
                    {/* Analyzer-level settings */}
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Min confidence</label>
                            <input
                                type="number"
                                readOnly
                                value={layer3Config.gestures.analyzer.minConfidence}
                                step="0.01"
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Cooldown (ms)</label>
                            <input
                                type="number"
                                readOnly
                                value={layer3Config.gestures.analyzer.cooldownMs}
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Sensitivity</label>
                            <input
                                type="number"
                                readOnly
                                value={layer3Config.gestures.analyzer.sensitivity}
                                step="0.01"
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                    </div>

                    {/* Gesture detector thresholds (subset for yes/no) */}
                    <div className="mt-2 border-t border-[var(--border)] pt-2 space-y-2">
                        <div className="text-[10px] font-semibold">Vertical Nod (Yes)</div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Min amplitude (°)</label>
                                <input
                                    type="number"
                                    readOnly
                                    value={layer3Config.gestures.detector.verticalNod.minAmplitude}
                                    step="0.1"
                                    className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Min freq (Hz)</label>
                                <input
                                    type="number"
                                    readOnly
                                    value={layer3Config.gestures.detector.verticalNod.minFrequency}
                                    step="0.1"
                                    className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Max freq (Hz)</label>
                                <input
                                    type="number"
                                    readOnly
                                    value={layer3Config.gestures.detector.verticalNod.maxFrequency}
                                    step="0.1"
                                    className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                                />
                            </div>
                        </div>

                        <div className="text-[10px] font-semibold mt-2">Horizontal Shake (No)</div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Min amplitude (°)</label>
                                <input
                                    type="number"
                                    readOnly
                                    value={layer3Config.gestures.detector.horizontalShake.minAmplitude}
                                    step="0.1"
                                    className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Large amp (°)</label>
                                <input
                                    type="number"
                                    readOnly
                                    value={layer3Config.gestures.detector.horizontalShake.largeAmplitudeThreshold}
                                    step="0.1"
                                    className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Amp tolerance (°)</label>
                                <input
                                    type="number"
                                    readOnly
                                    value={layer3Config.gestures.detector.horizontalShake.amplitudeTolerance}
                                    step="0.1"
                                    className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Layer 4 – States */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="text-[11px] font-semibold">Layer 4 – States (Blink / Disengaged)</div>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${layerStates.layer4 ? 'bg-green-700 text-white' : 'bg-gray-700 text-gray-300'}`}>
                            {layerStates.layer4 ? 'Active' : 'Disabled'}
                        </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Disengaged timeout (ms)</label>
                            <input
                                type="number"
                                readOnly
                                value={layer4Config.states.disengagedTimeoutMs}
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Blink threshold</label>
                            <input
                                type="number"
                                readOnly
                                value={layer4Config.blink.blinkThreshold}
                                step="0.01"
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Blink window (ms)</label>
                            <input
                                type="number"
                                readOnly
                                value={layer4Config.blink.blinkWindowMs}
                                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono"
                            />
                        </div>
                    </div>
                </div>

                <div className="text-[10px] text-[var(--text-secondary)]">
                    Each box corresponds to a feature group per layer. Focus mode disables all other layers while you
                    fine‑tune one; the test toggle temporarily reactivates everything to see how the system behaves
                    end‑to‑end. In a next step, these read‑only fields can become live sliders backed by this
                    configuration.
                </div>
            </div>
        </div>
    );
};


