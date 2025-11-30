import React from 'react';
import { layerConfig } from '../orchestration/layerConfig.js';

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
    onLayerToggle
}) => {
    const toggleLayerEnabled = (layerId) => {
        if (onLayerToggle) {
            onLayerToggle(layerId, !layersEnabled[layerId]);
        }
    };

    return (
        <div className="fixed top-6 right-6 flex flex-col gap-3 z-50">
            {/* Layer 0: Mirroring */}
            <div className="bg-[var(--bg-secondary)] p-2.5 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-16">
                <div className="text-center mb-2">
                    <div className="text-[10px] font-semibold text-[var(--text-primary)] mb-0.5">Layer 0</div>
                    <div className="text-[9px] text-[var(--text-secondary)] mb-1.5">Mirroring</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center mb-2">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer0}
                        onChange={() => toggleLayerEnabled('layer0')}
                        className="sr-only peer"
                    />
                    <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-green-600"></div>
                </label>
                {/* Thinking and Focused buttons (pupil size) - stacked */}
                <div className="flex flex-col gap-1">
                    <button
                        onClick={() => {
                            setManualEmotion('thinking');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1 rounded text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-[10px]"
                        title="Thinking - enlarged pupils"
                    >
                        *_*
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('focused');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1 rounded text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-[10px]"
                        title="Focused - shrunken pupils"
                    >
                        •_•
                    </button>
                </div>
            </div>

            {/* Layer 1: Emotions */}
            <div className="bg-[var(--bg-secondary)] p-2.5 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-16">
                <div className="text-center mb-2">
                    <div className="text-[10px] font-semibold text-[var(--text-primary)] mb-0.5">Layer 1</div>
                    <div className="text-[9px] text-[var(--text-secondary)] mb-1.5">Emotions</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center mb-2">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer1}
                        onChange={() => toggleLayerEnabled('layer1')}
                        className="sr-only peer"
                    />
                    <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-green-600"></div>
                </label>
                {/* Emotion buttons - stacked vertically */}
                <div className="flex flex-col gap-1">
                    <button
                        onClick={() => setManualEmotion(null)}
                        className="p-1 rounded text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-[10px]"
                        title="Clear"
                    >
                        :-|
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('happy');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1 rounded text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-[10px]"
                        title="Happy"
                    >
                        :)
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('sad');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1 rounded text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-[10px]"
                        title="Sad"
                    >
                        :'(
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('angry');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1 rounded text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-[10px]"
                        title="Angry"
                    >
                        &gt;:(
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('surprised');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1 rounded text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-[10px]"
                        title="Surprised"
                    >
                        O_O
                    </button>
                </div>
            </div>

            {/* Layer 3: Meaning (Placeholder) */}
            <div className="bg-[var(--bg-secondary)] p-2.5 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-16 opacity-60">
                <div className="text-center mb-2">
                    <div className="text-[10px] font-semibold text-[var(--text-primary)] mb-0.5">Layer 3</div>
                    <div className="text-[9px] text-[var(--text-secondary)] mb-1.5">Meaning</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer3}
                        onChange={() => toggleLayerEnabled('layer3')}
                        className="sr-only peer"
                        disabled
                    />
                    <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-green-600 opacity-50"></div>
                </label>
                <div className="text-[8px] text-[var(--text-secondary)] text-center mt-2">Coming soon</div>
            </div>

            {/* Layer 4: States */}
            <div className="bg-[var(--bg-secondary)] p-2.5 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-16">
                <div className="text-center mb-2">
                    <div className="text-[10px] font-semibold text-[var(--text-primary)] mb-0.5">Layer 4</div>
                    <div className="text-[9px] text-[var(--text-secondary)] mb-1.5">States</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center mb-2">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer4}
                        onChange={() => toggleLayerEnabled('layer4')}
                        className="sr-only peer"
                    />
                    <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-green-600"></div>
                </label>
                {/* Disengaged button */}
                <button
                    onClick={() => {
                        setManualEmotion('disengaged');
                        setTimeout(() => setManualEmotion(null), 5000);
                    }}
                    className="p-1 rounded text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-[10px] w-full"
                    title="Disengaged - wandering gaze"
                >
                    -_-
                </button>
            </div>
        </div>
    );
};
