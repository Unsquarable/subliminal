import React from 'react';
import { layerConfig } from '../config/layerBehaviorConfig.js';

/**
 * Layer-based Debug Menu
 * Minimalistic vertical islands for each layer with toggle switches
 */
export const LayerDebugMenu = ({
    setManualEmotion,
    layersEnabled = {
        layer0: true,
        layer1: true,
        layer3: true,
        layer4: true
    },
    onLayerToggle,
    analyzerManager
}) => {
    const toggleLayerEnabled = (layerId) => {
        if (onLayerToggle) {
            onLayerToggle(layerId, !layersEnabled[layerId]);
        }
    };

    return (
        <>
            {/* Left side: Layer 0 and 1 */}
            <div className="fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
                {/* Layer 0: Mirroring */}
                <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                    <div className="text-center mb-2">
                        <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 0</div>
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
                        <button
                            onClick={() => {
                                setManualEmotion('thinking');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap"
                            title="Thinking - enlarged pupils"
                        >
                            *_*
                        </button>
                        <button
                            onClick={() => {
                                setManualEmotion('focused');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap"
                            title="Focused - shrunken pupils"
                        >
                            ·_·
                        </button>
                    </div>
                </div>

                {/* Layer 1: Emotions */}
                <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                    <div className="text-center mb-2">
                        <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 1</div>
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
                        <button
                            onClick={() => setManualEmotion(null)}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap"
                            title="Clear"
                        >
                            •_•
                        </button>
                        <button
                            onClick={() => {
                                setManualEmotion('happy');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap"
                            title="Happy"
                        >
                            ^_^
                        </button>
                        <button
                            onClick={() => {
                                setManualEmotion('sad');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap"
                            title="Sad"
                        >
                            ;_;
                        </button>
                        <button
                            onClick={() => {
                                setManualEmotion('angry');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap"
                            title="Angry"
                        >
                            •_•"
                        </button>
                        <button
                            onClick={() => {
                                setManualEmotion('surprised');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap"
                            title="Surprised"
                        >
                            O_O
                        </button>
                    </div>
                </div>
            </div>

            {/* Right side: Layer 3 and 4 */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
                {/* Layer 3: Meaning */}
                <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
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
                        <button
                            onClick={() => {
                                // Trigger meaning event through analyzer
                                if (analyzerManager) {
                                    const gestureAnalyzer = analyzerManager.getAnalyzer('gesture');
                                    if (gestureAnalyzer) {
                                        console.log('[LayerDebugMenu] Yes button clicked, triggering meaning:', {
                                            analyzer: !!gestureAnalyzer,
                                            hasTriggerMethod: !!gestureAnalyzer.triggerMeaning,
                                            enabled: gestureAnalyzer.isEnabled()
                                        });
                                        if (gestureAnalyzer.triggerMeaning) {
                                            gestureAnalyzer.triggerMeaning('yes');
                                        } else {
                                            console.error('[LayerDebugMenu] triggerMeaning method not found on gesture analyzer');
                                        }
                                    } else {
                                        console.error('[LayerDebugMenu] Gesture analyzer not found');
                                    }
                                } else {
                                    console.error('[LayerDebugMenu] AnalyzerManager not available');
                                }
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap"
                            title="Yes - single blink"
                        >
                            Yes
                        </button>
                        <button
                            onClick={() => {
                                // Trigger meaning event through analyzer
                                if (analyzerManager) {
                                    const gestureAnalyzer = analyzerManager.getAnalyzer('gesture');
                                    if (gestureAnalyzer) {
                                        console.log('[LayerDebugMenu] No button clicked, triggering meaning:', {
                                            analyzer: !!gestureAnalyzer,
                                            hasTriggerMethod: !!gestureAnalyzer.triggerMeaning,
                                            enabled: gestureAnalyzer.isEnabled()
                                        });
                                        if (gestureAnalyzer.triggerMeaning) {
                                            gestureAnalyzer.triggerMeaning('no');
                                        } else {
                                            console.error('[LayerDebugMenu] triggerMeaning method not found on gesture analyzer');
                                        }
                                    } else {
                                        console.error('[LayerDebugMenu] Gesture analyzer not found');
                                    }
                                } else {
                                    console.error('[LayerDebugMenu] AnalyzerManager not available');
                                }
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs flex items-center justify-center whitespace-nowrap"
                            title="No - double blink"
                        >
                            No
                        </button>
                    </div>
                </div>

                {/* Layer 4: States */}
                <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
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
                        <button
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
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs w-full flex items-center justify-center whitespace-nowrap"
                            title="Blink - eye closure"
                        >
                            &gt;_&lt;
                        </button>
                        <button
                            onClick={() => {
                                setManualEmotion('disengaged');
                                setTimeout(() => setManualEmotion(null), 5000);
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs w-full flex items-center justify-center whitespace-nowrap"
                            title="Disengaged - wandering gaze"
                        >
                            &gt;_&gt;
                        </button>
                        <button
                            onClick={() => {
                                // Trigger reading meaning event
                                if (analyzerManager) {
                                    const gestureAnalyzer = analyzerManager.getAnalyzer('gesture');
                                    if (gestureAnalyzer && gestureAnalyzer.triggerMeaning) {
                                        gestureAnalyzer.triggerMeaning('reading');
                                    } else {
                                        console.error('[LayerDebugMenu] Gesture analyzer missing or cannot trigger meaning');
                                    }
                                }
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs w-full flex items-center justify-center whitespace-nowrap"
                            title="Reading - scan text"
                        >
                            [¬_¬]
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
