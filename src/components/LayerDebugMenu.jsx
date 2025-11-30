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
            <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 0</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">Mirroring</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center mb-2">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer0}
                        onChange={() => toggleLayerEnabled('layer0')}
                        className="sr-only peer"
                    />
                    <div className="relative w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-green-600 transition-colors">
                        <div className={`absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full transition-transform ${layersEnabled.layer0 ? 'translate-x-full' : 'translate-x-0'}`}></div>
                    </div>
                </label>
                {/* Thinking and Focused buttons (pupil size) - stacked */}
                <div className="flex flex-col gap-1">
                    <button
                        onClick={() => {
                            setManualEmotion('thinking');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Thinking - enlarged pupils"
                    >
                        *_*
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('focused');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs"
                        title="Focused - shrunken pupils"
                    >
                        •_•
                    </button>
                </div>
            </div>

            {/* Layer 1: Emotions */}
            <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 1</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">Emotions</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center mb-2">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer1}
                        onChange={() => toggleLayerEnabled('layer1')}
                        className="sr-only peer"
                    />
                    <div className="relative w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-green-600 transition-colors">
                        <div className={`absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full transition-transform ${layersEnabled.layer1 ? 'translate-x-full' : 'translate-x-0'}`}></div>
                    </div>
                </label>
                {/* Emotion buttons - stacked vertically */}
                <div className="flex flex-col gap-1">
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
                </div>
            </div>

            {/* Layer 3: Meaning (Placeholder) */}
            <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20 opacity-60">
                <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 3</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">Meaning</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer3}
                        onChange={() => toggleLayerEnabled('layer3')}
                        className="sr-only peer"
                        disabled
                    />
                    <div className="relative w-11 h-6 bg-gray-600 rounded-full opacity-50">
                        <div className={`absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full transition-transform ${layersEnabled.layer3 ? 'translate-x-full' : 'translate-x-0'}`}></div>
                    </div>
                </label>
                <div className="text-[9px] text-[var(--text-secondary)] text-center mt-2">Coming soon</div>
            </div>

            {/* Layer 4: States */}
            <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 4</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">States</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer w-full justify-center mb-2">
                    <input
                        type="checkbox"
                        checked={layersEnabled.layer4}
                        onChange={() => toggleLayerEnabled('layer4')}
                        className="sr-only peer"
                    />
                    <div className="relative w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-green-600 transition-colors">
                        <div className={`absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full transition-transform ${layersEnabled.layer4 ? 'translate-x-full' : 'translate-x-0'}`}></div>
                    </div>
                </label>
                {/* Disengaged button */}
                <button
                    onClick={() => {
                        setManualEmotion('disengaged');
                        setTimeout(() => setManualEmotion(null), 5000);
                    }}
                    className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs w-full"
                    title="Disengaged - wandering gaze"
                >
                    -_-
                </button>
            </div>
        </div>
    );
};
