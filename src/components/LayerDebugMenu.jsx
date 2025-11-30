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
    onLayerToggle,
    analyzerManager
}) => {
    const toggleLayerEnabled = (layerId) => {
        if (onLayerToggle) {
            onLayerToggle(layerId, !layersEnabled[layerId]);
        }
    };

    return (
        <div className="fixed top-6 right-6 flex flex-col gap-4 z-50">
            {/* Layer 0: Mirroring */}
            <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 0</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">Mirroring</div>
                </div>
                <button
                    type="button"
                    role="switch"
                    aria-checked={layersEnabled.layer0}
                    onClick={() => toggleLayerEnabled('layer0')}
                    className="relative inline-flex items-center justify-center mb-2 w-full h-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-full p-0 border-0 bg-transparent"
                    style={{ padding: 0, border: 'none', background: 'transparent' }}
                >
                    <div className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out flex-shrink-0 ${layersEnabled.layer0 ? 'bg-green-600' : 'bg-gray-600'}`}>
                        <span className={`absolute top-[2px] left-[2px] bg-white rounded-full h-5 w-5 transition-transform duration-200 ease-in-out block ${layersEnabled.layer0 ? 'translate-x-5' : 'translate-x-0'}`}></span>
                    </div>
                </button>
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
                <button
                    type="button"
                    role="switch"
                    aria-checked={layersEnabled.layer1}
                    onClick={() => toggleLayerEnabled('layer1')}
                    className="relative inline-flex items-center justify-center mb-2 w-full h-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-full p-0 border-0 bg-transparent"
                    style={{ padding: 0, border: 'none', background: 'transparent' }}
                >
                    <div className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out flex-shrink-0 ${layersEnabled.layer1 ? 'bg-green-600' : 'bg-gray-600'}`}>
                        <span className={`absolute top-[2px] left-[2px] bg-white rounded-full h-5 w-5 transition-transform duration-200 ease-in-out block ${layersEnabled.layer1 ? 'translate-x-5' : 'translate-x-0'}`}></span>
                    </div>
                </button>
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
                <button
                    type="button"
                    role="switch"
                    aria-checked={layersEnabled.layer3}
                    onClick={() => toggleLayerEnabled('layer3')}
                    disabled
                    className="relative inline-flex items-center justify-center opacity-50 cursor-not-allowed w-full h-6 focus:outline-none rounded-full p-0 border-0 bg-transparent"
                    style={{ padding: 0, border: 'none', background: 'transparent' }}
                >
                    <div className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out flex-shrink-0 ${layersEnabled.layer3 ? 'bg-green-600' : 'bg-gray-600'}`}>
                        <span className={`absolute top-[2px] left-[2px] bg-white rounded-full h-5 w-5 transition-transform duration-200 ease-in-out block ${layersEnabled.layer3 ? 'translate-x-5' : 'translate-x-0'}`}></span>
                    </div>
                </button>
                <div className="text-[9px] text-[var(--text-secondary)] text-center mt-2">Coming soon</div>
            </div>

            {/* Layer 4: States */}
            <div className="bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-20">
                <div className="text-center mb-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">Layer 4</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">States</div>
                </div>
                <button
                    type="button"
                    role="switch"
                    aria-checked={layersEnabled.layer4}
                    onClick={() => toggleLayerEnabled('layer4')}
                    className="relative inline-flex items-center justify-center mb-2 w-full h-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-full p-0 border-0 bg-transparent"
                    style={{ padding: 0, border: 'none', background: 'transparent' }}
                >
                    <div className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out flex-shrink-0 ${layersEnabled.layer4 ? 'bg-green-600' : 'bg-gray-600'}`}>
                        <span className={`absolute top-[2px] left-[2px] bg-white rounded-full h-5 w-5 transition-transform duration-200 ease-in-out block ${layersEnabled.layer4 ? 'translate-x-5' : 'translate-x-0'}`}></span>
                    </div>
                </button>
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
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs w-full"
                        title="Blink - eye closure"
                    >
                        &gt;_&lt;
                    </button>
                    <button
                        onClick={() => {
                            setManualEmotion('disengaged');
                            setTimeout(() => setManualEmotion(null), 5000);
                        }}
                        className="p-1.5 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-xs w-full"
                        title="Disengaged - wandering gaze"
                    >
                        &gt;_&gt;
                    </button>
                </div>
            </div>
        </div>
    );
};
