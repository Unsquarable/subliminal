import React, { useState } from 'react';

/**
 * OracleFinetunePanel
 *
 * Live UX, Eye Control, and LLM Prompt finetuning drawer for /oracle.
 * Changes persist automatically to localStorage and take effect on the very next turn.
 */
export const OracleFinetunePanel = ({
    config,
    onChangeConfig,
    onResetConfig,
    lastEyeCommand,
    isOpen,
    onToggleOpen
}) => {
    const [tab, setTab] = useState('prompts'); // 'prompts' | 'ux' | 'eye'
    const [copied, setCopied] = useState(false);

    const updateSection = (section, key, value) => {
        onChangeConfig({
            ...config,
            [section]: {
                ...config[section],
                [key]: value
            }
        });
    };

    const handleCopyJSON = () => {
        try {
            navigator.clipboard?.writeText(JSON.stringify(config, null, 2));
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {
            // ignore
        }
    };

    return (
        <>
            {/* Left-side Finetune Toggle Button */}
            <button
                type="button"
                onClick={onToggleOpen}
                className="fixed bottom-5 left-4 z-40 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white/85 text-xs font-medium backdrop-blur-md cursor-pointer transition-all"
            >
                {isOpen ? 'Close Finetune' : '⚙ Finetune UX & Prompts'}
            </button>

            <aside
                className={`fixed top-16 left-4 bottom-20 z-30 w-88 max-w-[calc(100vw-2rem)] rounded-3xl bg-[#0d0d16]/90 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
                    isOpen ? 'translate-x-0 opacity-100' : '-translate-x-[115%] opacity-0 pointer-events-none'
                }`}
            >
                {/* Header & Tabs */}
                <div className="px-4 pt-4 pb-3 border-b border-white/10">
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-sm font-semibold text-white">Finetune Experience</h2>
                        <span className="text-[10px] text-white/45">Auto-saved</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.04]">
                        {[
                            { id: 'prompts', label: 'Prompts' },
                            { id: 'ux', label: 'UX Pacing' },
                            { id: 'eye', label: 'Eye Tool' }
                        ].map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setTab(t.id)}
                                className={`py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                                    tab === t.id
                                        ? 'bg-purple-500/25 text-purple-200 border border-purple-400/40'
                                        : 'bg-transparent text-white/55 hover:text-white/85 border border-transparent'
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4 text-xs">
                    {tab === 'prompts' && (
                        <>
                            <div>
                                <label className="block text-[11px] text-white/65 mb-1.5 font-medium">
                                    System Persona Prompt
                                </label>
                                <textarea
                                    rows={5}
                                    value={config.prompts.personaPrompt}
                                    onChange={(e) => updateSection('prompts', 'personaPrompt', e.target.value)}
                                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-xs text-white/90 leading-relaxed outline-none focus:border-purple-400/60"
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] text-white/65 mb-1.5 font-medium">
                                    Ice-Breaker Opening Message
                                </label>
                                <textarea
                                    rows={3}
                                    value={config.prompts.iceBreakerOpening}
                                    onChange={(e) => updateSection('prompts', 'iceBreakerOpening', e.target.value)}
                                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-xs text-white/90 leading-relaxed outline-none focus:border-purple-400/60"
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] text-white/65 mb-1.5 font-medium">
                                    Recap Turn Instruction
                                </label>
                                <textarea
                                    rows={2}
                                    value={config.prompts.recapInstruction}
                                    onChange={(e) => updateSection('prompts', 'recapInstruction', e.target.value)}
                                    className="w-full rounded-xl bg-black/40 border border-white/10 p-2.5 text-xs text-white/90 leading-relaxed outline-none focus:border-purple-400/60"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <div className="flex justify-between text-[11px] text-white/65 mb-1">
                                        <span>Temperature</span>
                                        <span className="font-mono">{config.prompts.temperature}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0.1"
                                        max="1.2"
                                        step="0.05"
                                        value={config.prompts.temperature}
                                        onChange={(e) => updateSection('prompts', 'temperature', Number(e.target.value))}
                                        className="w-full accent-purple-400"
                                    />
                                </div>
                                <div>
                                    <div className="flex justify-between text-[11px] text-white/65 mb-1">
                                        <span>Max Tokens</span>
                                        <span className="font-mono">{config.prompts.maxTokens}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="120"
                                        max="400"
                                        step="20"
                                        value={config.prompts.maxTokens}
                                        onChange={(e) => updateSection('prompts', 'maxTokens', Number(e.target.value))}
                                        className="w-full accent-purple-400"
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {tab === 'ux' && (
                        <>
                            <div>
                                <div className="flex justify-between text-[11px] text-white/65 mb-1">
                                    <span>Typing Speed (ms/char)</span>
                                    <span className="font-mono">{config.ux.typingMsPerChar}ms</span>
                                </div>
                                <input
                                    type="range"
                                    min="12"
                                    max="65"
                                    step="2"
                                    value={config.ux.typingMsPerChar}
                                    onChange={(e) => updateSection('ux', 'typingMsPerChar', Number(e.target.value))}
                                    className="w-full accent-purple-400"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between text-[11px] text-white/65 mb-1">
                                    <span>Reading Gate Attention Required</span>
                                    <span className="font-mono">{config.ux.readingRequiredAttentiveMs}ms</span>
                                </div>
                                <input
                                    type="range"
                                    min="400"
                                    max="2500"
                                    step="100"
                                    value={config.ux.readingRequiredAttentiveMs}
                                    onChange={(e) => updateSection('ux', 'readingRequiredAttentiveMs', Number(e.target.value))}
                                    className="w-full accent-purple-400"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between text-[11px] text-white/65 mb-1">
                                    <span>Reaction Window Duration</span>
                                    <span className="font-mono">{(config.ux.observationDurationMs / 1000).toFixed(1)}s</span>
                                </div>
                                <input
                                    type="range"
                                    min="2500"
                                    max="8000"
                                    step="250"
                                    value={config.ux.observationDurationMs}
                                    onChange={(e) => updateSection('ux', 'observationDurationMs', Number(e.target.value))}
                                    className="w-full accent-purple-400"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between text-[11px] text-white/65 mb-1">
                                    <span>Belief Recap Frequency</span>
                                    <span className="font-mono">Every {config.ux.recapInterval} turns</span>
                                </div>
                                <input
                                    type="range"
                                    min="2"
                                    max="8"
                                    step="1"
                                    value={config.ux.recapInterval}
                                    onChange={(e) => updateSection('ux', 'recapInterval', Number(e.target.value))}
                                    className="w-full accent-purple-400"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between text-[11px] text-white/65 mb-1">
                                    <span>Distracted Attention-Seek Delay</span>
                                    <span className="font-mono">{(config.ux.distractedThresholdMs / 1000).toFixed(1)}s</span>
                                </div>
                                <input
                                    type="range"
                                    min="1500"
                                    max="7000"
                                    step="250"
                                    value={config.ux.distractedThresholdMs}
                                    onChange={(e) => updateSection('ux', 'distractedThresholdMs', Number(e.target.value))}
                                    className="w-full accent-purple-400"
                                />
                            </div>
                        </>
                    )}

                    {tab === 'eye' && (
                        <>
                            <div>
                                <div className="flex justify-between text-[11px] text-white/65 mb-1">
                                    <span>Person-Following Strength</span>
                                    <span className="font-mono">{Math.round(config.eye.followFaceStrength * 100)}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="1.2"
                                    step="0.05"
                                    value={config.eye.followFaceStrength}
                                    onChange={(e) => updateSection('eye', 'followFaceStrength', Number(e.target.value))}
                                    className="w-full accent-purple-400"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between text-[11px] text-white/65 mb-1">
                                    <span>Thinking Pupil Dilation</span>
                                    <span className="font-mono">{config.eye.thinkingPupilScale.toFixed(2)}x</span>
                                </div>
                                <input
                                    type="range"
                                    min="1.0"
                                    max="1.6"
                                    step="0.04"
                                    value={config.eye.thinkingPupilScale}
                                    onChange={(e) => updateSection('eye', 'thinkingPupilScale', Number(e.target.value))}
                                    className="w-full accent-purple-400"
                                />
                            </div>
                            <label className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer">
                                <span className="text-white/80">LLM Direct Eye Control (`eyeCommand`)</span>
                                <input
                                    type="checkbox"
                                    checked={config.eye.enableLLMEyeControl}
                                    onChange={(e) => updateSection('eye', 'enableLLMEyeControl', e.target.checked)}
                                    className="accent-purple-500"
                                />
                            </label>
                            <label className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer">
                                <span className="text-white/80">Attract Attention When Distracted</span>
                                <input
                                    type="checkbox"
                                    checked={config.eye.attractAttentionEnabled}
                                    onChange={(e) => updateSection('eye', 'attractAttentionEnabled', e.target.checked)}
                                    className="accent-purple-500"
                                />
                            </label>

                            {/* Live LLM Eye Command Inspector */}
                            <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                                <div className="text-[10px] uppercase tracking-wider text-white/45 mb-1.5">
                                    Latest LLM Eye Tool Directive
                                </div>
                                <pre className="text-[10px] font-mono text-emerald-300/90 overflow-x-auto whitespace-pre-wrap">
                                    {lastEyeCommand
                                        ? JSON.stringify(lastEyeCommand, null, 2)
                                        : 'Waiting for first turn...'}
                                </pre>
                            </div>
                        </>
                    )}
                </div>

                {/* Footer */}
                <div className="p-3.5 border-t border-white/10 flex items-center gap-2">
                    <button
                        type="button"
                        onClick={handleCopyJSON}
                        className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white/90 text-xs font-medium cursor-pointer transition-colors"
                    >
                        {copied ? 'Copied JSON ✓' : 'Copy Config JSON'}
                    </button>
                    <button
                        type="button"
                        onClick={onResetConfig}
                        className="py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-rose-500/20 text-white/60 hover:text-rose-200 text-xs cursor-pointer transition-colors"
                    >
                        Reset
                    </button>
                </div>
            </aside>
        </>
    );
};
