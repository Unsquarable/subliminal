import { CreateWebWorkerMLCEngine, hasModelInCache } from '@mlc-ai/web-llm';
import { DEFAULT_ORACLE_CONFIG } from './oracleConfig.js';
import { sanitizeEyeCommand } from './EyeController.js';

/**
 * Supported local in-browser WebLLM models (all prebuilt in @mlc-ai/web-llm).
 * Model weights are cached persistently in browser Cache Storage / IndexedDB
 * and recovered automatically across page reloads.
 */
export const ORACLE_MODELS = [
    {
        id: 'gemma3-1b-it-q4f16_1-MLC',
        name: 'Gemma 3 1B (Recommended)',
        sizeLabel: '~750 MB',
        description: 'Fastest Google Gemma model — quick one-time download, crisp reactions.'
    },
    {
        id: 'gemma-2-2b-it-q4f16_1-MLC',
        name: 'Gemma 2 2B',
        sizeLabel: '~1.5 GB',
        description: 'Richer, warmer conversational cold-reading and nuanced belief synthesis.'
    },
    {
        id: 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC',
        name: 'Qwen 2.5 1.5B',
        sizeLabel: '~1.0 GB',
        description: 'Strong structured JSON reliability with balanced speed.'
    }
];

export const DEFAULT_ORACLE_MODEL_ID = ORACLE_MODELS[0].id;

/**
 * Common local OpenAI-compatible inference server presets.
 */
export const LOCAL_SERVER_PRESETS = [
    { id: 'ollama', label: 'Ollama', baseUrl: 'http://localhost:11434/v1', placeholderModel: 'gemma3:4b' },
    { id: 'lmstudio', label: 'LM Studio', baseUrl: 'http://localhost:1234/v1', placeholderModel: 'local-model' },
    { id: 'llamacpp', label: 'llama.cpp / vLLM', baseUrl: 'http://localhost:8080/v1', placeholderModel: 'default' }
];

/**
 * Normalize a user-supplied OpenAI-compatible base URL.
 * Accepts e.g. `http://localhost:11434`, `http://localhost:11434/v1`,
 * or `http://localhost:11434/v1/chat/completions`.
 * @param {string} rawUrl
 * @returns {string}
 */
export function normalizeServerBaseUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') {
        throw new Error('Please enter a server URL (for example http://localhost:11434/v1).');
    }
    const trimmed = rawUrl.trim();
    let parsed;
    try {
        parsed = new URL(trimmed);
    } catch {
        throw new Error('Invalid URL. Include http:// or https:// (for example http://localhost:11434/v1).');
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new Error('Only http:// and https:// server URLs are supported.');
    }

    let pathname = parsed.pathname.replace(/\/+$/, '');
    pathname = pathname
        .replace(/\/chat\/completions$/i, '')
        .replace(/\/models$/i, '');

    return `${parsed.origin}${pathname}`;
}

/**
 * Safely extract and repair a JSON object from a small LLM's response text.
 * @param {string} rawText
 * @returns {Object | null}
 */
export function parseOracleJSON(rawText) {
    if (!rawText || typeof rawText !== 'string') return null;
    const trimmed = rawText.trim();

    // Direct parse
    try {
        return JSON.parse(trimmed);
    } catch {
        // Strip markdown fences or leading/trailing prose
    }

    const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch) {
        try {
            return JSON.parse(fenceMatch[1].trim());
        } catch {
            // fall through
        }
    }

    const firstBrace = trimmed.indexOf('{');
    const lastBrace = trimmed.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
        const candidate = trimmed.slice(firstBrace, lastBrace + 1);
        try {
            return JSON.parse(candidate);
        } catch {
            // Try removing trailing commas
            try {
                return JSON.parse(candidate.replace(/,\s*([}\]])/g, '$1'));
            } catch {
                return null;
            }
        }
    }
    return null;
}

/**
 * Deterministic, zero-download heuristic interpreter used as:
 *   1) Fallback when WebGPU is unavailable on the user's device, or
 *   2) Safety net if a small local LLM returns malformed JSON on a turn.
 */
export function runHeuristicTurn({
    lastSeed,
    nextSeed,
    chosenCard = null,
    reaction,
    beliefs = [],
    isRecapTurn = false,
    isIceBreaker = false,
    isCardFollowup = false,
    isReturning = false,
    userLabel = 'friend',
    config = DEFAULT_ORACLE_CONFIG
}) {
    // Visual card chosen by gaze -> offer warm interpretation / story beat
    if (chosenCard) {
        return {
            reactionRead: `Your eyes settled on ${chosenCard.title}.`,
            beliefUpdate: null,
            nextUtterance: chosenCard.probe,
            eyeCommand: { emotion: 'curious', gazeMode: 'follow_user', pupilScale: 1.16, blinkAction: 'slowBlink' },
            turnMode: 'probe'
        };
    }

    // Warm, explicit Ice Breaker opening
    if (isIceBreaker || !reaction) {
        if (isReturning && beliefs.length > 0) {
            const top = beliefs[0];
            return {
                reactionRead: `Welcome back, ${userLabel}!`,
                beliefUpdate: null,
                nextUtterance: `Hey, I remember you! Last time I learned you’re someone who ${top.claim.toLowerCase()}. Ready to teach me a little more about being human?`,
                eyeCommand: { emotion: 'happy', gazeMode: 'follow_user', pupilScale: 1.15, blinkAction: 'slowBlink' },
                turnMode: 'icebreaker'
            };
        }
        return {
            reactionRead: 'Nice to meet you.',
            beliefUpdate: null,
            nextUtterance: config?.prompts?.iceBreakerOpening || DEFAULT_ORACLE_CONFIG.prompts.iceBreakerOpening,
            eyeCommand: { emotion: 'warm', gazeMode: 'follow_user', pupilScale: 1.12, blinkAction: 'slowBlink' },
            turnMode: 'icebreaker'
        };
    }

    const verdict = reaction.verdict || 'poker_face';
    const isPositive = ['warm_affirmation', 'clear_affirmation', 'hesitant_affirmation', 'subtle_recognition_smile', 'caught_surprised'].includes(verdict);
    const isNegative = ['clear_denial', 'amused_denial', 'skeptical_miss'].includes(verdict);

    let reactionRead = 'You’re wonderfully calm—I’ll take that as a gentle "maybe."';
    let status = 'uncertain';
    let confidence = 0.55;
    let eyeCommand = { emotion: 'curious', gazeMode: 'follow_user', pupilScale: 1.14, blinkAction: 'none' };
    let claim = lastSeed?.claim || 'Keeps a calm, thoughtful expression';

    if (isPositive) {
        reactionRead = verdict === 'caught_surprised'
            ? 'Oh! That eyebrow lift tells me that really resonated.'
            : verdict === 'subtle_recognition_smile'
                ? 'I saw that warm smile—thank you, that helps me understand!'
                : 'Got it, I saw that nod—that makes a lot of sense.';
        status = 'confirmed';
        confidence = verdict === 'hesitant_affirmation' ? 0.74 : 0.88;
        eyeCommand = {
            emotion: 'happy',
            gazeMode: 'follow_user',
            pupilScale: 1.16,
            blinkAction: verdict === 'caught_surprised' ? 'doubleBlink' : 'slowBlink'
        };
    } else if (isNegative) {
        reactionRead = verdict === 'amused_denial'
            ? 'Haha, fair enough! Good to know I had that backwards.'
            : 'Ah, I caught that shake—thanks for correcting me!';
        status = 'corrected';
        confidence = 0.78;
        claim = lastSeed?.alternativeClaim || `Not quite: ${lastSeed?.claim}`;
        eyeCommand = {
            emotion: 'surprised',
            gazeMode: 'follow_user',
            pupilScale: 1.22,
            blinkAction: 'doubleBlink'
        };
    } else if (verdict === 'uncertain_pondering' || verdict === 'reflective_aversion') {
        reactionRead = 'That thoughtful pause feels like "it really depends on the day."';
        status = 'uncertain';
        confidence = 0.6;
        eyeCommand = { emotion: 'curious', gazeMode: 'follow_user', pupilScale: 1.15, blinkAction: 'none' };
    }

    const evidenceText = reaction.signals?.length > 0
        ? reaction.signals.join(', ')
        : 'Calm / thoughtful expression';

    const beliefUpdate = lastSeed
        ? {
            id: lastSeed.id,
            category: lastSeed.category,
            claim,
            confidence,
            status,
            evidence: evidenceText
        }
        : null;

    if (isRecapTurn) {
        const topBeliefs = [...beliefs, ...(beliefUpdate ? [beliefUpdate] : [])]
            .filter((b, idx, arr) => arr.findIndex((x) => x.id === b.id) === idx)
            .slice(-3);
        const summaryList = topBeliefs.map((b) => b.claim.toLowerCase()).join('; ');
        return {
            reactionRead,
            beliefUpdate,
            nextUtterance: `${reactionRead} Let me check what I’ve learned about you so far: you seem like someone who ${summaryList || 'takes life calmly'}. Did I get that right?`,
            eyeCommand: { emotion: 'warm', gazeMode: 'follow_user', pupilScale: 1.12, blinkAction: 'slowBlink' },
            turnMode: 'recap'
        };
    }

    if (isCardFollowup) {
        return {
            reactionRead,
            beliefUpdate,
            nextUtterance: reactionRead,
            eyeCommand,
            turnMode: 'card_deal'
        };
    }

    const nextProbe = nextSeed
        ? `${reactionRead} ${nextSeed.probe}`
        : `${reactionRead} Thank you for teaching me so much about what it’s like to be you—take a look at my Belief Recap to see how I did!`;

    return {
        reactionRead,
        beliefUpdate,
        nextUtterance: nextProbe,
        eyeCommand,
        turnMode: 'probe'
    };
}

/**
 * LocalLLMEngine
 *
 * Manages WebLLM inside a dedicated Web Worker with persistent browser caching.
 * Gracefully degrades to Heuristic Mode if WebGPU is unavailable.
 */
export class LocalLLMEngine {
    constructor() {
        this.engine = null;
        this.worker = null;
        this.modelId = DEFAULT_ORACLE_MODEL_ID;
        this.serverConfig = null; // { baseUrl, model, apiKey }
        this.mode = 'idle'; // 'idle' | 'webllm' | 'server' | 'heuristic'
        this.isReady = false;
    }

    static isWebGPUSupported() {
        return typeof navigator !== 'undefined' && Boolean(navigator.gpu);
    }

    /**
     * Discover available models from an OpenAI-compatible local/remote server
     * (Ollama, LM Studio, llama.cpp, vLLM, etc.).
     * @param {string} rawBaseUrl
     * @param {string} [apiKey]
     * @param {typeof fetch} [fetchImpl]
     * @returns {Promise<{ baseUrl: string, models: string[] }>}
     */
    static async fetchServerModels(rawBaseUrl, apiKey = '', fetchImpl = fetch) {
        const normalized = normalizeServerBaseUrl(rawBaseUrl);
        const candidates = /\/v\d+$/i.test(normalized)
            ? [normalized]
            : [`${normalized}/v1`, normalized];

        const headers = { Accept: 'application/json' };
        if (apiKey && apiKey.trim()) {
            headers.Authorization = `Bearer ${apiKey.trim()}`;
        }

        let lastError = null;
        for (const base of candidates) {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 5000);
            try {
                const res = await fetchImpl(`${base}/models`, {
                    method: 'GET',
                    headers,
                    signal: controller.signal
                });
                clearTimeout(timer);

                if (!res.ok) {
                    lastError = new Error(`Server responded with HTTP ${res.status} at ${base}/models.`);
                    continue;
                }

                const data = await res.json();
                const list = Array.isArray(data?.data)
                    ? data.data.map((m) => m?.id).filter(Boolean)
                    : Array.isArray(data?.models)
                        ? data.models.map((m) => m?.id || m?.name).filter(Boolean)
                        : [];

                return { baseUrl: base, models: list };
            } catch (err) {
                clearTimeout(timer);
                lastError = err;
            }
        }

        if (lastError?.name === 'AbortError') {
            throw new Error(`Timed out connecting to ${normalized}. Make sure your local server is running.`);
        }
        const msg = lastError?.message || 'Unable to reach server.';
        if (/failed to fetch|networkerror|load failed/i.test(msg)) {
            throw new Error(
                `Could not connect to ${normalized}. Ensure the server is running and CORS is enabled (for Ollama: OLLAMA_ORIGINS="*" ollama serve).`
            );
        }
        throw lastError || new Error(`Could not connect to ${normalized}.`);
    }

    async isModelCached(modelId = this.modelId) {
        if (!LocalLLMEngine.isWebGPUSupported()) return false;
        try {
            return await hasModelInCache(modelId);
        } catch {
            return false;
        }
    }

    /**
     * Initialize WebLLM in a Web Worker. First run downloads & caches weights;
     * subsequent reloads recover from local browser cache automatically.
     */
    async init(modelId = DEFAULT_ORACLE_MODEL_ID, onProgress = () => {}) {
        this.modelId = modelId;
        this.serverConfig = null;

        if (!LocalLLMEngine.isWebGPUSupported()) {
            this.mode = 'heuristic';
            this.isReady = true;
            onProgress({ progress: 1, text: 'WebGPU unavailable — running in Instant Heuristic Mode.' });
            return { mode: 'heuristic', fromCache: true };
        }

        const cached = await this.isModelCached(modelId);

        if (this.engine) {
            try {
                await this.engine.unload();
            } catch {
                // ignore
            }
        }

        if (!this.worker) {
            this.worker = new Worker(new URL('./llm.worker.js', import.meta.url), { type: 'module' });
        }

        this.engine = await CreateWebWorkerMLCEngine(this.worker, modelId, {
            initProgressCallback: (report) => {
                onProgress({
                    progress: report.progress ?? 0,
                    text: report.text || (cached ? 'Restoring model from local cache...' : 'Downloading model...')
                });
            }
        });

        this.mode = 'webllm';
        this.isReady = true;
        return { mode: 'webllm', fromCache: cached };
    }

    /**
     * Connect to an OpenAI-compatible local/custom inference server (e.g. Ollama, LM Studio, llama.cpp).
     * Verifies reachability and resolves the model name before entering the session.
     * @param {{ baseUrl: string, model?: string, apiKey?: string }} config
     * @param {(progress: { progress: number, text: string }) => void} [onProgress]
     * @param {typeof fetch} [fetchImpl]
     */
    async initLocalServer({ baseUrl, model = '', apiKey = '' }, onProgress = () => {}, fetchImpl = fetch) {
        onProgress({ progress: 0.25, text: 'Connecting to local inference server...' });

        // Unload any in-browser WebLLM worker to free VRAM
        if (this.engine) {
            try {
                await this.engine.unload();
            } catch {
                // ignore
            }
            this.engine = null;
        }
        if (this.worker) {
            this.worker.terminate();
            this.worker = null;
        }

        const { baseUrl: resolvedBaseUrl, models } = await LocalLLMEngine.fetchServerModels(
            baseUrl,
            apiKey,
            fetchImpl
        );

        const chosenModel = (model && model.trim()) || models[0] || '';
        if (!chosenModel) {
            throw new Error(
                `Connected to ${resolvedBaseUrl}, but no models were listed. Pull/load a model or enter its name manually.`
            );
        }

        this.serverConfig = {
            baseUrl: resolvedBaseUrl,
            model: chosenModel,
            apiKey: apiKey ? apiKey.trim() : '',
            fetchImpl
        };
        this.modelId = chosenModel;
        this.mode = 'server';
        this.isReady = true;

        onProgress({ progress: 1, text: `Connected to ${chosenModel}` });
        return { mode: 'server', model: chosenModel, baseUrl: resolvedBaseUrl, availableModels: models };
    }

    useHeuristicMode() {
        this.serverConfig = null;
        this.mode = 'heuristic';
        this.isReady = true;
    }

    /**
     * Execute a single chat completion against whichever backend is active.
     * @private
     */
    async _requestCompletion(promptText, temperature, maxTokens) {
        if (this.mode === 'webllm' && this.engine) {
            const response = await this.engine.chat.completions.create({
                messages: [{ role: 'user', content: promptText }],
                temperature,
                max_tokens: maxTokens
            });
            return response?.choices?.[0]?.message?.content || '';
        }

        if (this.mode === 'server' && this.serverConfig) {
            const { baseUrl, model, apiKey, fetchImpl = fetch } = this.serverConfig;
            const headers = { 'Content-Type': 'application/json' };
            if (apiKey) {
                headers.Authorization = `Bearer ${apiKey}`;
            }

            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 20000);
            try {
                const res = await fetchImpl(`${baseUrl}/chat/completions`, {
                    method: 'POST',
                    headers,
                    body: JSON.stringify({
                        model,
                        messages: [{ role: 'user', content: promptText }],
                        temperature,
                        max_tokens: maxTokens,
                        stream: false
                    }),
                    signal: controller.signal
                });
                clearTimeout(timer);

                if (!res.ok) {
                    throw new Error(`Local server HTTP ${res.status}`);
                }
                const data = await res.json();
                return data?.choices?.[0]?.message?.content || '';
            } catch (err) {
                clearTimeout(timer);
                throw err;
            }
        }

        return '';
    }

    /**
     * Generate the next guessing-game turn using Gemma/WebLLM with strict JSON output,
     * falling back seamlessly to the heuristic engine if parsing fails or in heuristic mode.
     */
    async generateTurn(context) {
        const {
            deckName,
            lastPrompt,
            lastSeed,
            nextSeed,
            chosenCard = null,
            reaction,
            beliefs = [],
            isRecapTurn = false,
            isIceBreaker = false,
            isCardFollowup = false,
            isReturning = false,
            userLabel = 'Visitor',
            config = DEFAULT_ORACLE_CONFIG
        } = context;

        // Ice-breaker opening uses the configured friendly greeting directly for instant warmth
        const hasLiveLLM =
            (this.mode === 'webllm' && Boolean(this.engine)) ||
            (this.mode === 'server' && Boolean(this.serverConfig));
        if (isIceBreaker || !hasLiveLLM) {
            return runHeuristicTurn(context);
        }

        const prompts = config?.prompts || DEFAULT_ORACLE_CONFIG.prompts;
        const compactBeliefs = beliefs.slice(-5).map((b) => ({
            id: b.id,
            category: b.category,
            claim: b.claim,
            status: b.status,
            confidence: b.confidence
        }));

        const instruction = [
            prompts.personaPrompt,
            `Conversation theme (weave gently, never like a quiz): ${deckName}.`,
            'You also directly control your own expressive eye via the `eyeCommand` tool field.',
            'Respond ONLY with a single valid JSON object (no markdown, no extra text) using this exact schema:',
            '{',
            '  "reactionRead": "1 short kind observation of their facial reaction (max 16 words)",',
            '  "beliefUpdate": { "claim": "concise human trait/preference learned (max 12 words)", "status": "confirmed|corrected|uncertain", "confidence": 0.0-1.0 } or null,',
            '  "nextUtterance": "1-2 short, warm conversational sentences (max 32 words)",',
            '  "eyeCommand": {',
            '    "emotion": "warm|curious|happy|thinking|surprised|focused|neutral",',
            '    "gazeMode": "follow_user|look_at_text|glance_away",',
            '    "pupilScale": 0.85-1.5,',
            '    "blinkAction": "none|slowBlink|doubleBlink"',
            '  }',
            '}',
            'Rules:',
            '- Never ask the user to type, click, or speak.',
            '- If they shook their head or looked skeptical, warmly thank them for correcting you and update your belief.',
            isRecapTurn
                ? `- ${prompts.recapInstruction}`
                : chosenCard
                    ? `- The human just chose the visual card "${chosenCard.title}" (${chosenCard.sceneSummary}) simply by looking at it. Warmly note their choice and offer a gentle, playful interpretation or short story beat based on nextSeedProbe.`
                    : isCardFollowup
                        ? '- Warmly acknowledge their reaction to the previous card in 1 brief sentence so we can deal the next visual spread.'
                        : '- Gently weave the idea from nextSeedProbe into a curious question about human experience.'
        ].join('\n');

        const userPayload = JSON.stringify({
            userLabel,
            isReturning,
            isRecapTurn,
            chosenCard: chosenCard ? { title: chosenCard.title, sceneSummary: chosenCard.sceneSummary } : null,
            currentBeliefs: compactBeliefs,
            lastPrompt: lastPrompt || null,
            lastSeed: lastSeed ? { category: lastSeed.category, claim: lastSeed.claim, alternativeClaim: lastSeed.alternativeClaim } : null,
            observedReaction: reaction || 'Initial greeting',
            nextSeedProbe: nextSeed ? { category: nextSeed.category, probe: nextSeed.probe } : null
        });

        try {
            const promptText = `${instruction}\n\nTURN_DATA:\n${userPayload}\n\nJSON:`;
            const raw = await this._requestCompletion(
                promptText,
                Number(prompts.temperature) || 0.65,
                Number(prompts.maxTokens) || 240
            );
            const parsed = parseOracleJSON(raw);

            if (!parsed || typeof parsed.nextUtterance !== 'string' || parsed.nextUtterance.trim().length < 5) {
                return runHeuristicTurn(context);
            }

            const eyeCommand = sanitizeEyeCommand(parsed.eyeCommand) || {
                emotion: 'curious',
                gazeMode: 'follow_user',
                pupilScale: 1.1,
                blinkAction: 'none'
            };

            let beliefUpdate = null;
            if (lastSeed && parsed.beliefUpdate && typeof parsed.beliefUpdate.claim === 'string') {
                const validStatuses = ['confirmed', 'corrected', 'uncertain'];
                beliefUpdate = {
                    id: lastSeed.id,
                    category: lastSeed.category,
                    claim: parsed.beliefUpdate.claim.slice(0, 120),
                    status: validStatuses.includes(parsed.beliefUpdate.status) ? parsed.beliefUpdate.status : 'uncertain',
                    confidence: Math.max(0.1, Math.min(0.99, Number(parsed.beliefUpdate.confidence) || 0.7)),
                    evidence: reaction?.signals?.length ? reaction.signals.join(', ') : (reaction?.verdict || 'Observed')
                };
            }

            return {
                reactionRead: typeof parsed.reactionRead === 'string' ? parsed.reactionRead : '',
                beliefUpdate,
                nextUtterance: parsed.nextUtterance.trim(),
                eyeCommand,
                turnMode: isRecapTurn ? 'recap' : 'probe'
            };
        } catch (err) {
            console.warn('[LocalLLMEngine] Inference error, falling back to heuristic turn:', err);
            return runHeuristicTurn(context);
        }
    }

    async dispose() {
        if (this.engine) {
            try {
                await this.engine.unload();
            } catch {
                // ignore
            }
            this.engine = null;
        }
        if (this.worker) {
            this.worker.terminate();
            this.worker = null;
        }
        this.serverConfig = null;
        this.isReady = false;
        this.mode = 'idle';
    }
}
