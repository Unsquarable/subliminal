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
 * Finetuning Workbench
 *
 * Developer-facing page to inspect and fine-tune:
 * - Layer 3 (Meaning) head gesture detection thresholds
 * - Related Layer 0/1/4 parameters that influence perception
 *
 * Supports:
 * - Focus mode: enable only one layer at a time for isolation
 * - Test mode: temporarily enable all layers to see combined behavior
 * - Editable parameters for the focused layer
 * - Export of the current layer behavior configuration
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

    // Per-gesture toggles for Layer 3 (Meaning)
    const [gestureToggles, setGestureToggles] = React.useState({
        verticalNod: true,
        horizontalShake: true,
    });

    // Live log of recent meaning events (for visual feedback)
    const [eventLog, setEventLog] = React.useState([]);
    const [selectedEvent, setSelectedEvent] = React.useState(null);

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

    const forceRender = React.useReducer(x => x + 1, 0)[1];

    const makeEditableNumberInput = ({ layerId, path, value, step = '0.01', min, max }) => {
        const isEditable = focusedLayer === layerId;

        const handleChange = (e) => {
            if (!isEditable) return;
            const next = parseFloat(e.target.value);
            if (Number.isNaN(next)) return;

            // Update nested config object in place by path like 'layer0Config.gaze.sensitivity'
            const segments = path.split('.');
            const rootName = segments.shift();
            const rootMap = {
                orchestratorConfig,
                layer0Config,
                layer1Config,
                layer3Config,
                layer4Config,
            };
            let obj = rootMap[rootName];
            while (segments.length > 1 && obj) {
                obj = obj[segments.shift()];
            }
            if (obj && segments.length === 1) {
                obj[segments[0]] = next;
                forceRender();
            }
        };

        return (
            <input
                type="number"
                value={value}
                step={step}
                min={min}
                max={max}
                readOnly={!isEditable}
                onChange={handleChange}
                className={`bg-[var(--bg-secondary)] border border-[var(--border)] rounded px-1 py-0.5 text-[10px] font-mono ${
                    isEditable ? 'focus:outline-none focus:ring-1 focus:ring-green-500' : 'opacity-70'
                }`}
            />
        );
    };

    // Sync gesture toggles with analyzer (if available)
    React.useEffect(() => {
        if (!analyzerManager) return;
        const gestureAnalyzer = analyzerManager.getAnalyzer
            ? analyzerManager.getAnalyzer('gesture')
            : null;
        if (gestureAnalyzer && gestureAnalyzer.getEnabledGestures) {
            const enabled = gestureAnalyzer.getEnabledGestures();
            setGestureToggles(prev => ({
                ...prev,
                verticalNod: enabled.verticalNod !== undefined ? enabled.verticalNod : prev.verticalNod,
                horizontalShake: enabled.horizontalShake !== undefined ? enabled.horizontalShake : prev.horizontalShake,
            }));
        }
    }, [analyzerManager]);

    const handleGestureToggle = (gestureType) => {
        setGestureToggles(prev => {
            const nextEnabled = !prev[gestureType];
            const next = { ...prev, [gestureType]: nextEnabled };

            if (analyzerManager?.getAnalyzer) {
                const gestureAnalyzer = analyzerManager.getAnalyzer('gesture');
                if (gestureAnalyzer && gestureAnalyzer.setGestureEnabled) {
                    gestureAnalyzer.setGestureEnabled(gestureType, nextEnabled);
                }
            }

            return next;
        });
    };

    const handleExportConfig = () => {
        const content =
`// Tuned layer behavior configuration
// Generated by Finetuning Workbench

export const orchestratorConfig = ${JSON.stringify(orchestratorConfig, null, 2)};

export const layer0Config = ${JSON.stringify(layer0Config, null, 2)};

export const layer1Config = ${JSON.stringify(layer1Config, null, 2)};

export const layer3Config = ${JSON.stringify(layer3Config, null, 2)};

export const layer4Config = ${JSON.stringify(layer4Config, null, 2)};

`;
        const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'layerBehaviorConfig.tuned.js';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    // Subscribe to orchestrator stream for visual feedback of latest meaning events
    React.useEffect(() => {
        if (!orchestrator) return;
        const sub = orchestrator.getSynthesizedStream().subscribe(synthesized => {
            const meaningEvents = (synthesized.events || []).filter(e => e.type === 'meaning');
            if (meaningEvents.length === 0) return;
            const latest = meaningEvents[meaningEvents.length - 1];
            const data = latest.data || {};

            const entry = {
                id: `${synthesized.timestamp}:${data.meaning || ''}:${data.gestureType || ''}`,
                timestamp: synthesized.timestamp,
                meaning: data.meaning,
                gestureType: data.gestureType,
                confidence: data.confidence,
                speed: data.speed,
                raw: data,
            };

            setEventLog(prev => {
                const updated = [entry, ...prev];
                return updated.slice(0, 10);
            });
        });
        return () => sub.unsubscribe();
    }, [orchestrator]);

    return (
        <div className="flex h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-hidden">
            {/* Left: Live eye + camera */}
            <div className="flex-1 flex flex-col items-center justify-center border-r border-[var(--border)] relative">
                <div className="absolute top-4 left-4 text-xs px-2 py-1 rounded bg-[var(--bg-secondary)] border border-[var(--border)]">
                    Finetuning Workbench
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
                {/* Visual feedback: latest meaning events (stacked list) */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-72 max-h-64 overflow-y-auto text-[10px]">
                    {eventLog.length === 0 ? (
                        <div className="text-[10px] text-[var(--text-secondary)] text-center">
                            No gestures detected yet.
                        </div>
                    ) : (
                        <ul className="space-y-0.5">
                            {eventLog.map((e, idx) => (
                                <li
                                    key={e.id}
                                    className={`cursor-pointer px-2 py-0.5 rounded ${
                                        idx === 0
                                            ? 'text-[11px]'
                                            : 'text-[9px] opacity-70'
                                    } ${
                                        selectedEvent && selectedEvent.id === e.id
                                            ? 'bg-[var(--bg-secondary)] bg-opacity-70'
                                            : 'hover:bg-[var(--bg-secondary)] hover:bg-opacity-40'
                                    }`}
                                    onClick={() => setSelectedEvent(e)}
                                >
                                    <span className="font-mono">
                                        {e.meaning || '—'}{' '}
                                        {e.gestureType ? `(${e.gestureType})` : ''}
                                    </span>
                                    {e.confidence !== undefined && e.confidence !== null && (
                                        <span className="ml-1 text-[var(--text-secondary)]">
                                            {typeof e.confidence === 'number'
                                                ? `· ${(e.confidence * 100).toFixed(0)}%`
                                                : ''}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Overlay with selected event details */}
                {selectedEvent && (
                    <div className="absolute top-20 left-4 w-64 max-h-64 overflow-y-auto rounded-lg bg-[var(--bg-secondary)] bg-opacity-95 border border-[var(--border)] text-[10px] p-2">
                        <div className="flex items-center justify-between mb-1">
                            <div className="text-[10px] font-semibold">
                                Event details
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedEvent(null)}
                                className="text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="space-y-1">
                            <div>
                                <span className="font-semibold">Meaning:</span>{' '}
                                <span className="font-mono">{selectedEvent.meaning || '—'}</span>
                            </div>
                            <div>
                                <span className="font-semibold">Gesture:</span>{' '}
                                <span className="font-mono">{selectedEvent.gestureType || '—'}</span>
                            </div>
                            {selectedEvent.confidence !== undefined && (
                                <div>
                                    <span className="font-semibold">Confidence:</span>{' '}
                                    <span className="font-mono">
                                        {typeof selectedEvent.confidence === 'number'
                                            ? selectedEvent.confidence.toFixed(2)
                                            : selectedEvent.confidence}
                                    </span>
                                </div>
                            )}
                            {selectedEvent.speed && (
                                <div>
                                    <span className="font-semibold">Speed:</span>{' '}
                                    <span className="font-mono">{selectedEvent.speed}</span>
                                </div>
                            )}
                            <div className="mt-1">
                                <span className="font-semibold">Raw:</span>
                                <pre className="mt-0.5 text-[9px] font-mono whitespace-pre-wrap bg-[var(--bg-primary)] bg-opacity-90 border border-[var(--border)] rounded px-1 py-0.5 max-h-32 overflow-y-auto">
                                    {JSON.stringify(selectedEvent.raw, null, 2)}
                                </pre>
                            </div>
                        </div>
                    </div>
                )}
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

                {/* Export configuration */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="text-[11px] font-semibold">Export Configuration</div>
                        <button
                            type="button"
                            onClick={handleExportConfig}
                            className="px-2 py-1 rounded border border-[var(--border)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-[10px]"
                        >
                            Download tuned config
                        </button>
                    </div>
                    <div className="text-[10px] text-[var(--text-secondary)]">
                        Exports a JS module containing the current orchestrator and layer configs. You can drop this in
                        as <code>layerBehaviorConfig.js</code> (or diff it) to deploy tuned parameters.
                    </div>
                </div>

                {/* Orchestrator config */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="text-[11px] font-semibold mb-1">Orchestrator</div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Time window (ms)</label>
                            {makeEditableNumberInput({
                                layerId: 'layer0', // orchestrator is global; treat as always editable; use any layerId
                                path: 'orchestratorConfig.timeWindowMs',
                                value: orchestratorConfig.timeWindowMs,
                                step: '1',
                            })}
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
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={isTestMode ? layerStates.layer0 : focusedLayer === 'layer0'}
                                onChange={() => !isTestMode && handleFocusedLayerChange('layer0')}
                            />
                            <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 rounded-full peer-checked:bg-green-600 transition-colors duration-200 ease-in-out">
                                <div className={`h-3 w-3 bg-white rounded-full border border-gray-300 transform transition-transform duration-200 ease-in-out translate-y-0.5 ${
                                    (isTestMode ? layerStates.layer0 : focusedLayer === 'layer0') ? 'translate-x-4' : 'translate-x-0.5'
                                }`} />
                            </div>
                        </label>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Gaze sensitivity</label>
                            {makeEditableNumberInput({
                                layerId: 'layer0',
                                path: 'layer0Config.gaze.sensitivity',
                                value: layer0Config.gaze.sensitivity,
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Gaze center X</label>
                            {makeEditableNumberInput({
                                layerId: 'layer0',
                                path: 'layer0Config.gaze.centerX',
                                value: layer0Config.gaze.centerX,
                                step: '0.01',
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Gaze center Y</label>
                            {makeEditableNumberInput({
                                layerId: 'layer0',
                                path: 'layer0Config.gaze.centerY',
                                value: layer0Config.gaze.centerY,
                                step: '0.01',
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Gaze smoothing α</label>
                            {makeEditableNumberInput({
                                layerId: 'layer0',
                                path: 'layer0Config.gaze.smoothingAlpha',
                                value: layer0Config.gaze.smoothingAlpha,
                                step: '0.01',
                            })}
                        </div>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Breathing min BPM</label>
                            {makeEditableNumberInput({
                                layerId: 'layer0',
                                path: 'layer0Config.breathing.minBreathingRate',
                                value: layer0Config.breathing.minBreathingRate,
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Breathing max BPM</label>
                            {makeEditableNumberInput({
                                layerId: 'layer0',
                                path: 'layer0Config.breathing.maxBreathingRate',
                                value: layer0Config.breathing.maxBreathingRate,
                            })}
                        </div>
                    </div>
                </div>

                {/* Layer 1 – Emotions */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="text-[11px] font-semibold">Layer 1 – Emotions</div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={isTestMode ? layerStates.layer1 : focusedLayer === 'layer1'}
                                onChange={() => !isTestMode && handleFocusedLayerChange('layer1')}
                            />
                            <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 rounded-full peer-checked:bg-green-600 transition-colors duration-200 ease-in-out">
                                <div className={`h-3 w-3 bg-white rounded-full border border-gray-300 transform transition-transform duration-200 ease-in-out translate-y-0.5 ${
                                    (isTestMode ? layerStates.layer1 : focusedLayer === 'layer1') ? 'translate-x-4' : 'translate-x-0.5'
                                }`} />
                            </div>
                        </label>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Neutral threshold</label>
                            {makeEditableNumberInput({
                                layerId: 'layer1',
                                path: 'layer1Config.emotions.neutralThreshold',
                                value: layer1Config.emotions.neutralThreshold,
                                step: '0.01',
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Confidence smoothing</label>
                            {makeEditableNumberInput({
                                layerId: 'layer1',
                                path: 'layer1Config.emotions.confidenceSmoothing',
                                value: layer1Config.emotions.confidenceSmoothing,
                                step: '0.01',
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Min duration (ms)</label>
                            {makeEditableNumberInput({
                                layerId: 'layer1',
                                path: 'layer1Config.emotions.minDurationMs',
                                value: layer1Config.emotions.minDurationMs,
                                step: '10',
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Min confidence</label>
                            {makeEditableNumberInput({
                                layerId: 'layer1',
                                path: 'layer1Config.emotions.minConfidence',
                                value: layer1Config.emotions.minConfidence,
                                step: '0.01',
                            })}
                        </div>
                    </div>
                </div>

                {/* Layer 3 – Meaning (Head Gestures) */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="text-[11px] font-semibold">Layer 3 – Meaning (Head Gestures)</div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={isTestMode ? layerStates.layer3 : focusedLayer === 'layer3'}
                                onChange={() => !isTestMode && handleFocusedLayerChange('layer3')}
                            />
                            <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 rounded-full peer-checked:bg-green-600 transition-colors duration-200 ease-in-out">
                                <div className={`h-3 w-3 bg-white rounded-full border border-gray-300 transform transition-transform duration-200 ease-in-out translate-y-0.5 ${
                                    (isTestMode ? layerStates.layer3 : focusedLayer === 'layer3') ? 'translate-x-4' : 'translate-x-0.5'
                                }`} />
                            </div>
                        </label>
                    </div>
                    {/* Analyzer-level settings */}
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Min confidence</label>
                            {makeEditableNumberInput({
                                layerId: 'layer3',
                                path: 'layer3Config.gestures.analyzer.minConfidence',
                                value: layer3Config.gestures.analyzer.minConfidence,
                                step: '0.01',
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Cooldown (ms)</label>
                            {makeEditableNumberInput({
                                layerId: 'layer3',
                                path: 'layer3Config.gestures.analyzer.cooldownMs',
                                value: layer3Config.gestures.analyzer.cooldownMs,
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Sensitivity</label>
                            {makeEditableNumberInput({
                                layerId: 'layer3',
                                path: 'layer3Config.gestures.analyzer.sensitivity',
                                value: layer3Config.gestures.analyzer.sensitivity,
                                step: '0.01',
                            })}
                        </div>
                    </div>

                    {/* Gesture detector thresholds (subset for yes/no) */}
                    <div className="mt-2 border-t border-[var(--border)] pt-2 space-y-2">
                        {/*
                          Gesture-level toggles should clearly reflect when the whole layer is off.
                          If Layer 3 is not active (in focus mode or test mode), these toggles are
                          visually disabled and do not change analyzer state.
                        */}
                        {(() => {
                            const layer3Active = isTestMode ? layerStates.layer3 : focusedLayer === 'layer3';
                            return (
                                <>
                        <div className="flex items-center justify-between">
                            <div className="text-[10px] font-semibold">Vertical Nod (Yes)</div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={gestureToggles.verticalNod}
                                    disabled={!layer3Active}
                                    onChange={() => layer3Active && handleGestureToggle('verticalNod')}
                                />
                                <div className={`w-7 h-3.5 ${layer3Active ? 'bg-gray-600 peer-checked:bg-green-600' : 'bg-gray-700 opacity-60'} peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-green-500 rounded-full transition-colors duration-200 ease-in-out`}>
                                    <div className={`h-2.5 w-2.5 bg-white rounded-full border border-gray-300 transform transition-transform duration-200 ease-in-out translate-y-0.5 ${
                                        gestureToggles.verticalNod ? 'translate-x-3.5' : 'translate-x-0.5'
                                    }`} />
                                </div>
                            </label>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Min amplitude (°)</label>
                                {makeEditableNumberInput({
                                    layerId: 'layer3',
                                    path: 'layer3Config.gestures.detector.verticalNod.minAmplitude',
                                    value: layer3Config.gestures.detector.verticalNod.minAmplitude,
                                    step: '0.1',
                                })}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Min freq (Hz)</label>
                                {makeEditableNumberInput({
                                    layerId: 'layer3',
                                    path: 'layer3Config.gestures.detector.verticalNod.minFrequency',
                                    value: layer3Config.gestures.detector.verticalNod.minFrequency,
                                    step: '0.1',
                                })}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Max freq (Hz)</label>
                                {makeEditableNumberInput({
                                    layerId: 'layer3',
                                    path: 'layer3Config.gestures.detector.verticalNod.maxFrequency',
                                    value: layer3Config.gestures.detector.verticalNod.maxFrequency,
                                    step: '0.1',
                                })}
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                            <div className="text-[10px] font-semibold">Horizontal Shake (No)</div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={gestureToggles.horizontalShake}
                                    disabled={!layer3Active}
                                    onChange={() => layer3Active && handleGestureToggle('horizontalShake')}
                                />
                                <div className={`w-7 h-3.5 ${layer3Active ? 'bg-gray-600 peer-checked:bg-green-600' : 'bg-gray-700 opacity-60'} peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-green-500 rounded-full transition-colors duration-200 ease-in-out`}>
                                    <div className={`h-2.5 w-2.5 bg-white rounded-full border border-gray-300 transform transition-transform duration-200 ease-in-out translate-y-0.5 ${
                                        gestureToggles.horizontalShake ? 'translate-x-3.5' : 'translate-x-0.5'
                                    }`} />
                                </div>
                            </label>
                        </div>
                                </>
                            );
                        })()}
                        <div className="grid grid-cols-3 gap-2">
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Min amplitude (°)</label>
                                {makeEditableNumberInput({
                                    layerId: 'layer3',
                                    path: 'layer3Config.gestures.detector.horizontalShake.minAmplitude',
                                    value: layer3Config.gestures.detector.horizontalShake.minAmplitude,
                                    step: '0.1',
                                })}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Large amp (°)</label>
                                {makeEditableNumberInput({
                                    layerId: 'layer3',
                                    path: 'layer3Config.gestures.detector.horizontalShake.largeAmplitudeThreshold',
                                    value: layer3Config.gestures.detector.horizontalShake.largeAmplitudeThreshold,
                                    step: '0.1',
                                })}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-[10px] text-[var(--text-secondary)]">Amp tolerance (°)</label>
                                {makeEditableNumberInput({
                                    layerId: 'layer3',
                                    path: 'layer3Config.gestures.detector.horizontalShake.amplitudeTolerance',
                                    value: layer3Config.gestures.detector.horizontalShake.amplitudeTolerance,
                                    step: '0.1',
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Layer 4 – States */}
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                        <div className="text-[11px] font-semibold">Layer 4 – States (Blink / Disengaged)</div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={isTestMode ? layerStates.layer4 : focusedLayer === 'layer4'}
                                onChange={() => !isTestMode && handleFocusedLayerChange('layer4')}
                            />
                            <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 rounded-full peer-checked:bg-green-600 transition-colors duration-200 ease-in-out">
                                <div className={`h-3 w-3 bg-white rounded-full border border-gray-300 transform transition-transform duration-200 ease-in-out translate-y-0.5 ${
                                    (isTestMode ? layerStates.layer4 : focusedLayer === 'layer4') ? 'translate-x-4' : 'translate-x-0.5'
                                }`} />
                            </div>
                        </label>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Disengaged timeout (ms)</label>
                            {makeEditableNumberInput({
                                layerId: 'layer4',
                                path: 'layer4Config.states.disengagedTimeoutMs',
                                value: layer4Config.states.disengagedTimeoutMs,
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Blink threshold</label>
                            {makeEditableNumberInput({
                                layerId: 'layer4',
                                path: 'layer4Config.blink.blinkThreshold',
                                value: layer4Config.blink.blinkThreshold,
                                step: '0.01',
                            })}
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-[var(--text-secondary)]">Blink window (ms)</label>
                            {makeEditableNumberInput({
                                layerId: 'layer4',
                                path: 'layer4Config.blink.blinkWindowMs',
                                value: layer4Config.blink.blinkWindowMs,
                            })}
                        </div>
                    </div>
                </div>

                <div className="text-[10px] text-[var(--text-secondary)]">
                    Each box corresponds to a feature group per layer. Focus mode disables all other layers while you
                    fine‑tune one; the test toggle temporarily reactivates everything to see how the system behaves
                    end‑to‑end. Inputs for the focused layer are editable; other layers are read-only.
                </div>
            </div>
        </div>
    );
};


