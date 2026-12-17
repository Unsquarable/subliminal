import React, { useState } from 'react';
import {
    ORACLE_MODELS,
    LOCAL_SERVER_PRESETS,
    LocalLLMEngine
} from '../../services/oracle/LocalLLMEngine.js';
import { getBuildVersionInfo, isDevEnvironment } from '../../services/oracle/oracleConfig.js';

/**
 * ModelLoaderOverlay
 *
 * Simplified, standalone model setup screen rendered BEFORE the camera/game mounts.
 * Supports either in-browser WebGPU models (WebLLM) or an OpenAI-compatible local
 * inference server (Ollama, LM Studio, llama.cpp, vLLM).
 */
export const ModelLoaderOverlay = ({
    provider = 'webllm',
    onSelectProvider,
    selectedModelId,
    onSelectModel,
    serverUrl,
    onChangeServerUrl,
    serverModel,
    onChangeServerModel,
    serverApiKey,
    onChangeServerApiKey,
    isWebGPUSupported,
    cachedModels = {},
    isLoading,
    loadProgress,
    loadStatusText,
    error,
    onStartWithLLM,
    onStartWithServer,
    onStartHeuristic
}) => {
    const [discoveredModels, setDiscoveredModels] = useState([]);
    const [isCheckingServer, setIsCheckingServer] = useState(false);
    const [serverCheckStatus, setServerCheckStatus] = useState(null); // { ok: boolean, message: string }
    const [showApiKey, setShowApiKey] = useState(false);

    const pct = Math.round((loadProgress || 0) * 100);
    const isSelectedCached = Boolean(cachedModels[selectedModelId]);
    const isServerMode = provider === 'server';
    const buildInfo = getBuildVersionInfo();
    const isDev = isDevEnvironment();

    const handleCheckServer = async () => {
        setIsCheckingServer(true);
        setServerCheckStatus(null);
        try {
            const { baseUrl, models } = await LocalLLMEngine.fetchServerModels(serverUrl, serverApiKey);
            if (baseUrl !== serverUrl) {
                onChangeServerUrl?.(baseUrl);
            }
            setDiscoveredModels(models);
            if (models.length > 0 && !models.includes(serverModel)) {
                onChangeServerModel?.(models[0]);
            }
            setServerCheckStatus({
                ok: true,
                message: models.length > 0
                    ? `Connected · found ${models.length} model${models.length === 1 ? '' : 's'}`
                    : 'Connected · enter a model name below'
            });
        } catch (err) {
            setDiscoveredModels([]);
            setServerCheckStatus({
                ok: false,
                message: err?.message || 'Could not reach local server.'
            });
        } finally {
            setIsCheckingServer(false);
        }
    };

    const handleApplyPreset = (preset) => {
        onChangeServerUrl?.(preset.baseUrl);
        setServerCheckStatus(null);
        setDiscoveredModels([]);
    };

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
                        href="#/"
                        className="shrink-0 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-white/70 transition-colors"
                    >
                        ← Overview
                    </a>
                </div>

                {/* Provider Switcher: Browser AI vs Local Server */}
                <div
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-white/[0.04] border border-white/10 mb-5"
                    role="tablist"
                    aria-label="AI Runtime"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={!isServerMode}
                        disabled={isLoading}
                        onClick={() => onSelectProvider?.('webllm')}
                        className={`py-2 px-3 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                            !isServerMode
                                ? 'bg-purple-500/20 border-purple-400/50 text-white shadow-sm'
                                : 'bg-transparent border-transparent text-white/55 hover:text-white/80'
                        }`}
                    >
                        Browser AI (WebGPU)
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={isServerMode}
                        disabled={isLoading}
                        onClick={() => onSelectProvider?.('server')}
                        className={`py-2 px-3 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                            isServerMode
                                ? 'bg-emerald-500/20 border-emerald-400/50 text-white shadow-sm'
                                : 'bg-transparent border-transparent text-white/55 hover:text-white/80'
                        }`}
                    >
                        Local Server (Ollama / LM Studio)
                    </button>
                </div>

                {/* Browser WebLLM Model Selection */}
                {!isServerMode ? (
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
                                    WebGPU not detected — try Local Server or Heuristic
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
                ) : (
                    /* Local OpenAI-Compatible Server Panel */
                    <div className="mb-6 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs uppercase tracking-wider text-white/50 font-semibold">
                                OpenAI-Compatible Endpoint
                            </span>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {LOCAL_SERVER_PRESETS.map((preset) => {
                                    const active = serverUrl?.trim().replace(/\/+$/, '') === preset.baseUrl;
                                    return (
                                        <button
                                            key={preset.id}
                                            type="button"
                                            disabled={isLoading}
                                            onClick={() => handleApplyPreset(preset)}
                                            className={`px-2.5 py-0.5 rounded-full text-[11px] border transition-colors cursor-pointer ${
                                                active
                                                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                                                    : 'bg-white/[0.04] border-white/10 text-white/60 hover:text-white/90'
                                            }`}
                                        >
                                            {preset.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Server URL + Check */}
                        <div>
                            <label htmlFor="oracle-server-url" className="block text-xs text-white/65 mb-1.5">
                                Server Base URL
                            </label>
                            <div className="flex gap-2">
                                <input
                                    id="oracle-server-url"
                                    type="url"
                                    value={serverUrl}
                                    disabled={isLoading}
                                    onChange={(e) => onChangeServerUrl?.(e.target.value)}
                                    placeholder="http://localhost:11434/v1"
                                    className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400/70 focus:outline-none text-sm text-white placeholder:text-white/30 font-mono"
                                />
                                <button
                                    type="button"
                                    disabled={isLoading || isCheckingServer || !serverUrl?.trim()}
                                    onClick={handleCheckServer}
                                    className="shrink-0 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 disabled:opacity-45 border border-white/15 text-xs font-medium text-white transition-colors cursor-pointer"
                                >
                                    {isCheckingServer ? 'Checking...' : 'Load Models'}
                                </button>
                            </div>
                            {serverCheckStatus && (
                                <p
                                    className={`mt-1.5 text-xs ${
                                        serverCheckStatus.ok ? 'text-emerald-300' : 'text-rose-300'
                                    }`}
                                >
                                    {serverCheckStatus.message}
                                </p>
                            )}
                        </div>

                        {/* Model Name (text input + discovered model chips) */}
                        <div>
                            <label htmlFor="oracle-server-model" className="block text-xs text-white/65 mb-1.5">
                                Model Name <span className="text-white/35">(leave blank to use first available)</span>
                            </label>
                            <input
                                id="oracle-server-model"
                                type="text"
                                value={serverModel}
                                disabled={isLoading}
                                onChange={(e) => onChangeServerModel?.(e.target.value)}
                                placeholder="e.g. gemma3:4b, llama3.2, qwen2.5:3b"
                                className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400/70 focus:outline-none text-sm text-white placeholder:text-white/30 font-mono"
                            />

                            {discoveredModels.length > 0 && (
                                <div className="mt-2 flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                                    {discoveredModels.map((m) => {
                                        const selected = m === serverModel;
                                        return (
                                            <button
                                                key={m}
                                                type="button"
                                                disabled={isLoading}
                                                onClick={() => onChangeServerModel?.(m)}
                                                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                                                    selected
                                                        ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                                                        : 'bg-white/[0.04] border-white/10 text-white/70 hover:bg-white/10'
                                                }`}
                                            >
                                                {m}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* Optional API Key (collapsible) */}
                        <div>
                            <button
                                type="button"
                                onClick={() => setShowApiKey((v) => !v)}
                                className="text-[11px] text-white/45 hover:text-white/75 transition-colors cursor-pointer"
                            >
                                {showApiKey ? '▾ Hide API Key (optional)' : '▸ Add API Key (optional, not saved)'}
                            </button>
                            {showApiKey && (
                                <input
                                    type="password"
                                    value={serverApiKey}
                                    disabled={isLoading}
                                    onChange={(e) => onChangeServerApiKey?.(e.target.value)}
                                    placeholder="Bearer token (leave blank for local Ollama / LM Studio)"
                                    className="mt-1.5 w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/15 focus:border-emerald-400/70 focus:outline-none text-xs text-white placeholder:text-white/30 font-mono"
                                />
                            )}
                        </div>

                        <p className="text-[11px] text-white/40 leading-relaxed">
                            Runs any GGUF or Hugging Face model on your own machine with zero browser download.
                            If Ollama blocks browser requests, start it with{' '}
                            <code className="px-1.5 py-0.5 rounded bg-white/[0.06] text-white/65">
                                OLLAMA_ORIGINS=&quot;*&quot; ollama serve
                            </code>
                            .
                        </p>
                    </div>
                )}

                {/* Loading Progress Bar */}
                {isLoading && (
                    <div className="mb-6 p-4 rounded-2xl bg-purple-950/40 border border-purple-400/30">
                        <div className="flex items-center justify-between text-xs mb-2">
                            <span className="text-purple-200 font-medium truncate pr-4">
                                {loadStatusText || (isServerMode ? 'Connecting to local server...' : 'Preparing local model...')}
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
                    {isServerMode ? (
                        <button
                            type="button"
                            disabled={isLoading || !serverUrl?.trim()}
                            onClick={onStartWithServer}
                            className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-semibold text-sm shadow-lg shadow-emerald-600/25 transition-all cursor-pointer border-0"
                        >
                            {isLoading ? 'Connecting to Server...' : 'Connect Server & Wake the Oracle'}
                        </button>
                    ) : (
                        isWebGPUSupported && (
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
                        )
                    )}

                    <button
                        type="button"
                        disabled={isLoading}
                        onClick={onStartHeuristic}
                        className={`${
                            isServerMode || isWebGPUSupported ? 'sm:w-auto' : 'flex-1'
                        } py-3.5 px-5 rounded-2xl bg-white/10 hover:bg-white/15 disabled:opacity-50 text-white/90 font-medium text-sm border border-white/15 transition-all cursor-pointer`}
                    >
                        {isServerMode || isWebGPUSupported ? 'Instant Mode' : 'Wake the Oracle (Heuristic Mode)'}
                    </button>
                </div>

                {/* Small links to other module views & version flag */}
                <div className="mt-6 pt-4 border-t border-white/8 flex flex-col items-center gap-2 text-[11px] text-white/45">
                    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
                        <span className="text-white/30">Other views:</span>
                        {isDev && (
                            <a href="#/episodes" className="text-emerald-300/85 hover:text-emerald-200 font-medium transition-colors">
                                Episodes Studio (Dev)
                            </a>
                        )}
                        <a href="#/eye" className="text-white/55 hover:text-purple-300 transition-colors">Eye Showcase</a>
                        <a href="#/studio" className="text-white/55 hover:text-purple-300 transition-colors">Studio</a>
                        <a href="#/finetuning" className="text-white/55 hover:text-purple-300 transition-colors">Gesture Finetuning</a>
                        <a href="#/simple-eye" className="text-white/55 hover:text-purple-300 transition-colors">Simple Eye</a>
                        <a href="#/simple-camera" className="text-white/55 hover:text-purple-300 transition-colors">Simple Camera</a>
                    </div>
                    <div
                        className="text-[10px] font-mono text-white/30 tracking-wide"
                        title={`App v${buildInfo.appVersion} · Params ${buildInfo.paramVersion} · Commit ${buildInfo.gitHash}`}
                    >
                        v{buildInfo.appVersion} · params {buildInfo.paramVersion} · {buildInfo.gitHash}
                        {buildInfo.isDev ? ' · dev' : ''}
                    </div>
                </div>
            </div>
        </div>
    );
};
