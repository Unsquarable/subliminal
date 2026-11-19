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
        this.mode = 'idle'; // 'idle' | 'webllm' | 'heuristic'
        this.isReady = false;
    }

    static isWebGPUSupported() {
        return typeof navigator !== 'undefined' && Boolean(navigator.gpu);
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

    useHeuristicMode() {
        this.mode = 'heuristic';
        this.isReady = true;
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
        if (isIceBreaker || this.mode !== 'webllm' || !this.engine) {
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
            const response = await this.engine.chat.completions.create({
                messages: [
                    { role: 'user', content: `${instruction}\n\nTURN_DATA:\n${userPayload}\n\nJSON:` }
                ],
                temperature: Number(prompts.temperature) || 0.65,
                max_tokens: Number(prompts.maxTokens) || 240
            });

            const raw = response?.choices?.[0]?.message?.content || '';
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
        this.isReady = false;
        this.mode = 'idle';
    }
}
