import React, { useState } from 'react';

/**
 * Layer-based Debug Menu
 * Minimalistic islands for each layer with toggle switches
 */
export const LayerDebugMenu = ({ 
    setManualEmotion,
    analyzerManager,
    layersEnabled = {
        layer0: true,
        layer1: true,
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
            <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 0</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">Mirroring</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer0}
                        onChange={() => toggleLayerEnabled('layer0')}
                        className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-600"></div>
                </label>
            </div>

            {/* Layer 1: Emotions */}
            <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 1</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">Emotions</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer1}
                        onChange={() => toggleLayerEnabled('layer1')}
                        className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-600"></div>
                </label>
                {/* Emotion buttons - compact grid */}
                <div className="grid grid-cols-3 gap-1 mt-2">
                    <button
                        onClick={() => setManualEmotion(null)}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Clear"
                    >
                        :-|
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('happy');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Happy"
                    >
                        :)
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('sad');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Sad"
                    >
                        :'(
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('angry');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Angry"
                    >
                        &gt;:(
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('surprised');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Surprised"
                    >
                        O_O
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('thinking');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Thinking"
                    >
                        *_*
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('focused');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Focused"
                    >
                        •_•
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('bored');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Bored"
                    >
                        -_-
                    </button>
                </div>
            </div>

            {/* Layer 4: States */}
            <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 4</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">States</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer4}
                        onChange={() => toggleLayerEnabled('layer4')}
                        className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-600"></div>
                </label>
            </div>
        </div>
    );
};
