import React, { useState, useEffect } from 'react';
import { layerConfig } from '../config/layerBehaviorConfig.js';
import { debugLog, debugError } from '../utils/debug';

/**
 * Custom hook to implement a generic highlight system with smooth decay and hold times.
 * Supports fleeting events by forcing minimum visibility duration (e.g. 500ms).
 */
const useHighlight = (isActive, confidence = 1.0, minHoldTimeMs = 800) => {
    const [highlightState, setHighlightState] = useState({ active: false, opacity: 0 });

    useEffect(() => {
        let timeout;

        if (isActive) {
            // Instantly active with incoming confidence
            setHighlightState({ active: true, opacity: confidence });
        } else {
            if (highlightState.active) {
                // Decay the highlight after minHoldTimeMs if no longer active
                timeout = setTimeout(() => {
                    setHighlightState({ active: false, opacity: 0 });
                }, minHoldTimeMs);
            }
        }

        return () => clearTimeout(timeout);
    }, [isActive, confidence, minHoldTimeMs, highlightState.active]);

    return highlightState;
};

/**
 * Resilient menu button that pulses a dynamic green highlight 
 * mapped to the active state and confidence.
 */
const DebugMenuButton = ({ onClick, title, children, active, confidence = 1.0 }) => {
    const highlight = useHighlight(active, confidence);

    return (
        <button
            onClick={onClick}
            className="p-1.5 rounded-lg text-[var(--text-primary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap relative min-h-[32px] w-full"
            title={title}
        >
            <div
                className="absolute inset-0 rounded-lg bg-green-500 transition-opacity duration-300 pointer-events-none"
                style={{
                    opacity: highlight.active ? Math.max(0.15, highlight.opacity * 0.4) : 0
                }}
            />
            <div className={`absolute inset-0 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors pointer-events-none ${!highlight.active && 'bg-transparent'}`} />
            <span className="relative z-10">{children}</span>
        </button>
    );
};

/**
 * Layer-based Debug Menu
 * Minimalistic vertical islands for each layer with toggle switches
 */
export const LayerDebugMenu = ({
    hasFace = false,
    setManualEmotion,
    layersEnabled = {
        layer0: true,
        layer1: true,
        layer3: true,
        layer4: true
    },
    onLayerToggle,
    analyzerManager,
    animationState
}) => {
    // Unpack states for active highlights
    const isBlinking = animationState?.parameters?.isBlinking || false;
    const isDisengaged = animationState?.parameters?.isDisengaged || false;
    const currentEmotion = animationState?.parameters?.emotion || 'neutral';
    const emotionConfidence = animationState?.parameters?.emotionConfidence || 0;
    const currentMeaning = animationState?.parameters?.meaning || null;
    const meaningConfidence = animationState?.parameters?.meaningConfidence || 0;
    const pupilScale = animationState?.parameters?.pupilScale || 1.0;

    const toggleLayerEnabled = (layerId) => {
        if (onLayerToggle) {
            onLayerToggle(layerId, !layersEnabled[layerId]);
        }
    };

    return (
        <>
            {/* Left side: Layer 1 and 2 */}
            <div className="fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
                {/* Layer 1: Mirroring */}
                <div id="layer-panel-1" className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                    <div className="text-center mb-2">
                        <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 1</div>
                        <div className="text-[10px] text-[var(--text-secondary)]">Mirroring</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer justify-center mb-2 w-full">
                        <input
                            type="checkbox"
                            checked={layersEnabled.layer0}
                            onChange={() => toggleLayerEnabled('layer0')}
                            className="sr-only peer"
                        />
                        <div className={`relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${layersEnabled.layer0 ? 'bg-green-600' : 'bg-gray-600'}`}>
                            <div className={`absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${layersEnabled.layer0 ? 'translate-x-4' : 'translate-x-0'}`}></div>
                        </div>
                    </label>
                    {/* Thinking and Focused buttons (pupil size) - stacked */}
                    <div className="flex flex-col gap-1">
                        <DebugMenuButton
                            onClick={() => {
                                setManualEmotion('thinking');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            title="Thinking - enlarged pupils"
                            active={hasFace && pupilScale > 1.1} // e.g. enlarged
                            confidence={Math.min(1, (pupilScale - 1.1) * 2)} // scale highlight
                        >
                            *_*
                        </DebugMenuButton>
                        <DebugMenuButton
                            onClick={() => {
                                setManualEmotion('focused');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            title="Focused - shrunken pupils"
                            active={hasFace && pupilScale < 0.9} // e.g. shrunken
                            confidence={Math.min(1, (0.9 - pupilScale) * 2)}
                        >
                            ·_·
                        </DebugMenuButton>
                    </div>
                </div>

                {/* Layer 2: Emotions */}
                <div id="layer-panel-2" className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                    <div className="text-center mb-2">
                        <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 2</div>
                        <div className="text-[10px] text-[var(--text-secondary)]">Emotions</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer justify-center mb-2 w-full">
                        <input
                            type="checkbox"
                            checked={layersEnabled.layer1}
                            onChange={() => toggleLayerEnabled('layer1')}
                            className="sr-only peer"
                        />
                        <div className={`relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${layersEnabled.layer1 ? 'bg-green-600' : 'bg-gray-600'}`}>
                            <div className={`absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${layersEnabled.layer1 ? 'translate-x-4' : 'translate-x-0'}`}></div>
                        </div>
                    </label>
                    {/* Emotion buttons - stacked vertically */}
                    <div className="flex flex-col gap-1">
                        <DebugMenuButton
                            onClick={() => setManualEmotion(null)}
                            title="Clear"
                            active={hasFace && currentEmotion === 'neutral'}
                            confidence={1.0}
                        >
                            •_•
                        </DebugMenuButton>
                        <DebugMenuButton
                            onClick={() => {
                                setManualEmotion('happy');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            title="Happy"
                            active={hasFace && currentEmotion === 'happy'}
                            confidence={emotionConfidence}
                        >
                            ^_^
                        </DebugMenuButton>
                        <DebugMenuButton
                            onClick={() => {
                                setManualEmotion('sad');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            title="Sad"
                            active={hasFace && currentEmotion === 'sad'}
                            confidence={emotionConfidence}
                        >
                            ;_;
                        </DebugMenuButton>
                        <DebugMenuButton
                            onClick={() => {
                                setManualEmotion('angry');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            title="Angry"
                            active={hasFace && currentEmotion === 'angry'}
                            confidence={emotionConfidence}
                        >
                            •_•"
                        </DebugMenuButton>
                        <DebugMenuButton
                            onClick={() => {
                                setManualEmotion('surprised');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            title="Surprised"
                            active={hasFace && currentEmotion === 'surprised'}
                            confidence={emotionConfidence}
                        >
                            O_O
                        </DebugMenuButton>
                    </div>
                </div>
            </div>

            {/* Right side: Layer 3 and 4 */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
                {/* Layer 3: Meaning */}
                <div id="layer-panel-3" className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                    <div className="text-center mb-2">
                        <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 3</div>
                        <div className="text-[10px] text-[var(--text-secondary)]">Meaning</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer justify-center mb-2 w-full">
                        <input
                            type="checkbox"
                            checked={layersEnabled.layer3}
                            onChange={() => toggleLayerEnabled('layer3')}
                            className="sr-only peer"
                        />
                        <div className={`relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${layersEnabled.layer3 ? 'bg-green-600' : 'bg-gray-600'}`}>
                            <div className={`absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${layersEnabled.layer3 ? 'translate-x-4' : 'translate-x-0'}`}></div>
                        </div>
                    </label>
                    {/* Yes and No buttons - stacked */}
                    <div className="flex flex-col gap-1">
                        <DebugMenuButton
                            onClick={() => {
                                // Trigger meaning event through analyzer
                                if (analyzerManager) {
                                    const gestureAnalyzer = analyzerManager.getAnalyzer('gesture');
                                    if (gestureAnalyzer) {
                                        debugLog('App', '[LayerDebugMenu] Yes button clicked, triggering meaning:', {
                                            analyzer: !!gestureAnalyzer,
                                            hasTriggerMethod: !!gestureAnalyzer.triggerMeaning,
                                            enabled: gestureAnalyzer.isEnabled()
                                        });
                                        if (gestureAnalyzer.triggerMeaning) {
                                            gestureAnalyzer.triggerMeaning('yes');
                                        } else {
                                            debugError('LayerDebugMenu', ' triggerMeaning method not found on gesture analyzer');
                                        }
                                    } else {
                                        debugError('LayerDebugMenu', ' Gesture analyzer not found');
                                    }
                                } else {
                                    debugError('LayerDebugMenu', ' AnalyzerManager not available');
                                }
                            }}
                            title="Yes - single blink"
                            active={hasFace && currentMeaning === 'yes'}
                            confidence={currentMeaning === 'yes' ? meaningConfidence : 0}
                        >
                            Yes
                        </DebugMenuButton>
                        <DebugMenuButton
                            onClick={() => {
                                // Trigger meaning event through analyzer
                                if (analyzerManager) {
                                    const gestureAnalyzer = analyzerManager.getAnalyzer('gesture');
                                    if (gestureAnalyzer) {
                                        debugLog('App', '[LayerDebugMenu] No button clicked, triggering meaning:', {
                                            analyzer: !!gestureAnalyzer,
                                            hasTriggerMethod: !!gestureAnalyzer.triggerMeaning,
                                            enabled: gestureAnalyzer.isEnabled()
                                        });
                                        if (gestureAnalyzer.triggerMeaning) {
                                            gestureAnalyzer.triggerMeaning('no');
                                        } else {
                                            debugError('LayerDebugMenu', ' triggerMeaning method not found on gesture analyzer');
                                        }
                                    } else {
                                        debugError('LayerDebugMenu', ' Gesture analyzer not found');
                                    }
                                } else {
                                    debugError('LayerDebugMenu', ' AnalyzerManager not available');
                                }
                            }}
                            title="No - double blink"
                            active={hasFace && currentMeaning === 'no'}
                            confidence={currentMeaning === 'no' ? meaningConfidence : 0}
                        >
                            No
                        </DebugMenuButton>
                    </div>
                </div>

                {/* Layer 4: States */}
                <div id="layer-panel-4" className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                    <div className="text-center mb-2">
                        <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 4</div>
                        <div className="text-[10px] text-[var(--text-secondary)]">States</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer justify-center mb-2 w-full">
                        <input
                            type="checkbox"
                            checked={layersEnabled.layer4}
                            onChange={() => toggleLayerEnabled('layer4')}
                            className="sr-only peer"
                        />
                        <div className={`relative w-9 h-5 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-500 peer-focus:ring-offset-2 transition-colors duration-200 ease-in-out ${layersEnabled.layer4 ? 'bg-green-600' : 'bg-gray-600'}`}>
                            <div className={`absolute top-[2px] left-[2px] bg-white border border-gray-300 rounded-full h-4 w-4 transition-transform duration-200 ease-in-out ${layersEnabled.layer4 ? 'translate-x-4' : 'translate-x-0'}`}></div>
                        </div>
                    </label>
                    {/* Blink and Disengaged buttons - stacked */}
                    <div className="flex flex-col gap-1">
                        <DebugMenuButton
                            onClick={() => {
                                // Trigger blink event through analyzer
                                if (analyzerManager) {
                                    const blinkAnalyzer = analyzerManager.getAnalyzer('blink');
                                    if (blinkAnalyzer && blinkAnalyzer.triggerBlink) {
                                        // Use 300ms for a more visible blink (longer than animation config 200ms for better visibility)
                                        blinkAnalyzer.triggerBlink(300);
                                    }
                                }
                            }}
                            title="Blink - eye closure"
                            active={hasFace && isBlinking}
                            confidence={1.0}
                        >
                            &gt;_&lt;
                        </DebugMenuButton>
                        <DebugMenuButton
                            onClick={() => {
                                setManualEmotion('disengaged');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            title="Disengaged - wandering gaze"
                            active={hasFace && isDisengaged}
                            confidence={1.0}
                        >
                            &gt;_&gt;
                        </DebugMenuButton>
                        <DebugMenuButton
                            onClick={() => {
                                // Trigger reading meaning event
                                if (analyzerManager) {
                                    const gestureAnalyzer = analyzerManager.getAnalyzer('gesture');
                                    if (gestureAnalyzer && gestureAnalyzer.triggerMeaning) {
                                        gestureAnalyzer.triggerMeaning('reading');
                                    } else {
                                        debugError('LayerDebugMenu', ' Gesture analyzer missing or cannot trigger meaning');
                                    }
                                }
                            }}
                            title="Reading - scan text"
                            active={hasFace && currentMeaning === 'reading'}
                            confidence={currentMeaning === 'reading' ? meaningConfidence : 0}
                        >
                            [¬_¬]
                        </DebugMenuButton>
                    </div>
                </div>
            </div>
        </>
    );
};
