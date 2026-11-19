import React from 'react';
import { ORACLE_MODELS } from '../../services/oracle/LocalLLMEngine.js';

/**
 * ModelLoaderOverlay
 *
 * Simplified, standalone model setup screen rendered BEFORE the camera/game mounts.
 * Only asks the user to pick/load the local in-browser AI model—the Oracle itself
 * autonomously blends conversations, Tarot spreads, and storytelling scenes based
 * on what engages the user best.
 */
export const ModelLoaderOverlay = ({
    selectedModelId,
    onSelectModel,
    isWebGPUSupported,
    cachedModels = {},
    isLoading,
    loadProgress,
    loadStatusText,
    error,
    onStartWithLLM,
    onStartHeuristic
}) => {
    const pct = Math.round((loadProgress || 0) * 100);
    const isSelectedCached = Boolean(cachedModels[selectedModelId]);

    return (
        <div className="min-h-screen w-full bg-[#07070c] text-white flex items-start justify-center p-4 md:p-8 overflow-y-auto">
            <div className="w-full max-w-xl my-auto rounded-3xl bg-white/[0.04] border border-white/10 shadow-2xl p-6 md:p-8">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200 text-xs font-medium mb-3">
                            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                            Adaptive Zero-Input Showcase
                        </div>
                        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
                            Subliminal Oracle
                        </h1>
                        <p className="text-sm text-white/65 mt-1.5 leading-relaxed">
                            No typing, no speaking. The eye follows you, adapts between conversation,
                            visual storytelling cards, and symbolic tarot based on what engages you,
                            and remembers you locally.
                        </p>
                    </div>
                    <a
                        href="/eye"
                        className="shrink-0 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-white/70 transition-colors"
                    >
                        Classic Eye →
                    </a>
                </div>

                {/* Local AI Model Selection */}
                <div className="mb-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs uppercase tracking-wider text-white/50 font-semibold">
                            Choose Local Browser AI Model
                        </span>
                        {isWebGPUSupported ? (
                            isSelectedCached ? (
                                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300">
                                    Cached locally — instant reload
                                </span>
                            ) : (
                                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200">
                                    One-time download · persists on reload
                                </span>
                            )
                        ) : (
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-200">
                                WebGPU not detected — Heuristic mode ready
                            </span>
                        )}
                    </div>

                    <div className="space-y-2.5" role="radiogroup" aria-label="Local AI Model">
                        {ORACLE_MODELS.map((model) => {
                            const active = model.id === selectedModelId;
                            const cached = Boolean(cachedModels[model.id]);
                            return (
                                <button
                                    key={model.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={active}
                                    disabled={isLoading || !isWebGPUSupported}
                                    onClick={() => onSelectModel(model.id)}
                                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                                        !isWebGPUSupported
                                            ? 'opacity-45 cursor-not-allowed bg-white/[0.02] border-white/5'
                                            : active
                                                ? 'bg-emerald-500/12 border-emerald-400/80 ring-1 ring-emerald-400/40 cursor-pointer'
                                                : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07] cursor-pointer'
                                    }`}
                                >
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-semibold text-white">{model.name}</span>
                                            <span className="text-[11px] text-white/50">{model.sizeLabel}</span>
                                            {cached && (
                                                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                                                    Cached
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-white/55 mt-1 leading-snug">
                                            {model.description}
                                        </p>
                                    </div>
                                    {active && isWebGPUSupported && (
                                        <span className="text-sm font-bold text-emerald-300 shrink-0 mt-0.5">✓</span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Loading Progress Bar */}
                {isLoading && (
                    <div className="mb-6 p-4 rounded-2xl bg-purple-950/40 border border-purple-400/30">
                        <div className="flex items-center justify-between text-xs mb-2">
                            <span className="text-purple-200 font-medium truncate pr-4">
                                {loadStatusText || 'Preparing local model...'}
                            </span>
                            <span className="text-purple-300 font-mono shrink-0">{pct}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-400 transition-all duration-300"
                                style={{ width: `${Math.max(4, pct)}%` }}
                            />
                        </div>
                    </div>
                )}

                {error && (
                    <div className="mb-5 px-4 py-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs">
                        {error}
                    </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    {isWebGPUSupported && (
                        <button
                            type="button"
                            disabled={isLoading}
                            onClick={onStartWithLLM}
                            className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-50 text-white font-semibold text-sm shadow-lg shadow-purple-600/25 transition-all cursor-pointer border-0"
                        >
                            {isLoading
                                ? 'Loading Local AI...'
                                : isSelectedCached
                                    ? 'Wake the Oracle (Load from Cache)'
                                    : 'Download Model & Wake the Oracle'}
                        </button>
                    )}

                    <button
                        type="button"
                        disabled={isLoading}
                        onClick={onStartHeuristic}
                        className={`${
                            isWebGPUSupported ? 'sm:w-auto' : 'flex-1'
                        } py-3.5 px-5 rounded-2xl bg-white/10 hover:bg-white/15 disabled:opacity-50 text-white/90 font-medium text-sm border border-white/15 transition-all cursor-pointer`}
                    >
                        {isWebGPUSupported ? 'Instant Mode (No Download)' : 'Wake the Oracle (Heuristic Mode)'}
                    </button>
                </div>

                {/* Small links to other module views */}
                <div className="mt-6 pt-4 border-t border-white/8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-white/45">
                    <span className="text-white/30">Other views:</span>
                    <a href="/eye" className="text-white/55 hover:text-purple-300 transition-colors">Eye Showcase</a>
                    <a href="/studio" className="text-white/55 hover:text-purple-300 transition-colors">Studio</a>
                    <a href="/finetuning" className="text-white/55 hover:text-purple-300 transition-colors">Gesture Finetuning</a>
                    <a href="/simple-eye" className="text-white/55 hover:text-purple-300 transition-colors">Simple Eye</a>
                    <a href="/simple-camera" className="text-white/55 hover:text-purple-300 transition-colors">Simple Camera</a>
                </div>
            </div>
        </div>
    );
};
