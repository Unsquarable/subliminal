import React, { useState } from 'react';

/**
 * Layer-based Debug Menu
 * Organizes controls by layer with toggles to enable/disable entire layers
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
    const [expandedLayers, setExpandedLayers] = useState({
        layer0: true,
        layer1: true,
        layer4: true
    });

    const toggleLayer = (layerId) => {
        setExpandedLayers(prev => ({
            ...prev,
            [layerId]: !prev[layerId]
        }));
    };

    const toggleLayerEnabled = (layerId) => {
        if (onLayerToggle) {
            onLayerToggle(layerId, !layersEnabled[layerId]);
        }
    };

    return (
        <div
            className="fixed top-6 right-6 z-50 bg-[var(--bg-secondary)] rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 max-h-[90vh] overflow-y-auto"
            style={{ width: '320px' }}
        >
            <div className="p-4 border-b border-[var(--border)]">
                <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">Layer Debug</h2>
                <p className="text-xs text-[var(--text-secondary)]">Toggle layers to see how the eye works</p>
            </div>

            {/* Layer 0: Mirroring */}
            <div className="border-b border-[var(--border)]">
                <div className="flex items-center justify-between p-3 hover:bg-[var(--bg-tertiary)] transition-colors">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => toggleLayer('layer0')}
                            className="text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors"
                        >
                            {expandedLayers.layer0 ? '▼' : '▶'}
                        </button>
                        <span className="font-semibold text-[var(--text-primary)]">Layer 0: Mirroring</span>
                        <span className="text-xs text-[var(--text-secondary)]">(Base)</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={layersEnabled.layer0}
                            onChange={() => toggleLayerEnabled('layer0')}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                    </label>
                </div>
                {expandedLayers.layer0 && (
                    <div className="px-3 pb-3 space-y-2">
                        <div className="text-xs text-[var(--text-secondary)] pl-6">
                            <p>• Eyelid Openness (blendshapes)</p>
                            <p>• Gaze Position (iris landmarks)</p>
                            <p>• Pupil Dilation (geometric)</p>
                            <p>• Breathing Rate & Phase (nose tip)</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Layer 1: Emotions */}
            <div className="border-b border-[var(--border)]">
                <div className="flex items-center justify-between p-3 hover:bg-[var(--bg-tertiary)] transition-colors">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => toggleLayer('layer1')}
                            className="text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors"
                        >
                            {expandedLayers.layer1 ? '▼' : '▶'}
                        </button>
                        <span className="font-semibold text-[var(--text-primary)]">Layer 1: Emotions</span>
                        <span className="text-xs text-[var(--text-secondary)]">(1s+ sustained)</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={layersEnabled.layer1}
                            onChange={() => toggleLayerEnabled('layer1')}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                    </label>
                </div>
                {expandedLayers.layer1 && (
                    <div className="px-3 pb-3 space-y-2">
                        <div className="text-xs text-[var(--text-secondary)] pl-6 mb-3">
                            <p>Only active when sustained 1s+ with confidence ≥ 0.6</p>
                        </div>
                        <div className="grid grid-cols-3 gap-2 pl-6">
                            <button
                                onClick={() => setManualEmotion(null)}
                                className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-sm"
                                title="Clear emotion"
                            >
                                :-|
                            </button>
                            <button
                                onClick={() => {
                                    setManualEmotion('happy');
                                    setTimeout(() => setManualEmotion(null), 5000);
                                }}
                                className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-sm"
                                title="Happy"
                            >
                                :)
                            </button>
                            <button
                                onClick={() => {
                                    setManualEmotion('sad');
                                    setTimeout(() => setManualEmotion(null), 5000);
                                }}
                                className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-sm"
                                title="Sad"
                            >
                                :'(
                            </button>
                            <button
                                onClick={() => {
                                    setManualEmotion('angry');
                                    setTimeout(() => setManualEmotion(null), 5000);
                                }}
                                className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-sm"
                                title="Angry"
                            >
                                &gt;:(
                            </button>
                            <button
                                onClick={() => {
                                    setManualEmotion('surprised');
                                    setTimeout(() => setManualEmotion(null), 5000);
                                }}
                                className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-sm"
                                title="Surprised"
                            >
                                O_O
                            </button>
                            <button
                                onClick={() => {
                                    setManualEmotion('thinking');
                                    setTimeout(() => setManualEmotion(null), 5000);
                                }}
                                className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-sm"
                                title="Thinking"
                            >
                                *_*
                            </button>
                            <button
                                onClick={() => {
                                    setManualEmotion('focused');
                                    setTimeout(() => setManualEmotion(null), 5000);
                                }}
                                className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-sm"
                                title="Focused"
                            >
                                •_•
                            </button>
                            <button
                                onClick={() => {
                                    setManualEmotion('bored');
                                    setTimeout(() => setManualEmotion(null), 5000);
                                }}
                                className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 text-sm"
                                title="Bored"
                            >
                                -_-
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Layer 4: States */}
            <div className="border-b border-[var(--border)]">
                <div className="flex items-center justify-between p-3 hover:bg-[var(--bg-tertiary)] transition-colors">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => toggleLayer('layer4')}
                            className="text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors"
                        >
                            {expandedLayers.layer4 ? '▼' : '▶'}
                        </button>
                        <span className="font-semibold text-[var(--text-primary)]">Layer 4: States</span>
                        <span className="text-xs text-[var(--text-secondary)]">(Highest priority)</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={layersEnabled.layer4}
                            onChange={() => toggleLayerEnabled('layer4')}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                    </label>
                </div>
                {expandedLayers.layer4 && (
                    <div className="px-3 pb-3 space-y-2">
                        <div className="text-xs text-[var(--text-secondary)] pl-6">
                            <p>• Blinking (overrides all)</p>
                            <p>• Engaged (no modifications)</p>
                            <p>• Disengaged (wandering gaze)</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Layer 3: Meaning (Future) */}
            <div className="opacity-50">
                <div className="flex items-center justify-between p-3">
                    <div className="flex items-center gap-2">
                        <span className="text-[var(--text-primary)]">▶</span>
                        <span className="font-semibold text-[var(--text-primary)]">Layer 3: Meaning</span>
                        <span className="text-xs text-[var(--text-secondary)]">(Future)</span>
                    </div>
                    <span className="text-xs text-[var(--text-secondary)]">Coming soon</span>
                </div>
            </div>
        </div>
    );
};

