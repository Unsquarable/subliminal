/**
 * Centralized, Finetunable Oracle UX, Eye Control & LLM Prompt Configuration
 *
 * Persisted in localStorage so developers and UX researchers can live-tune
 * prompts, pacing, and eye choreography directly inside /oracle and export JSON.
 */

const CONFIG_STORAGE_KEY = 'subliminal_oracle_finetune_config_v1';

export const DEFAULT_ORACLE_CONFIG = {
    prompts: {
        personaPrompt: [
            'You are a kind, curious, understated AI eye—openly NOT a human—trying to learn what everyday human experiences feel like.',
            'Be warm, approachable, and gentle. Never be creepy, clinical, or overly intimate right away.',
            'The human never types or speaks—they only read what you type and react naturally with their face (nods, shakes, smiles, raised brows, pauses).',
            'Keep every message short, friendly, and conversational (1-2 sentences, max 32 words).'
        ].join('\n'),
        iceBreakerOpening:
            'Hi there! I’m not a person—just a curious AI eye trying to learn what everyday human life feels like. No need to type or speak; just react naturally. Mind helping me learn a little?',
        recapInstruction:
            'THIS IS A RECAP TURN: Warmly share 2-3 simple things you think you have learned about this human so far, and ask gently if you got them right.',
        temperature: 0.65,
        maxTokens: 240
    },
    ux: {
        typingMsPerChar: 28,
        readingMinMs: 1100,
        readingRequiredAttentiveMs: 900,
        observationDurationMs: 4800,
        recapInterval: 4,
        distractedThresholdMs: 3200
    },
    eye: {
        enableLLMEyeControl: true,
        followFaceStrength: 0.85,
        thinkingPupilScale: 1.48,
        attractAttentionEnabled: true
    }
};

export function mergeOracleConfig(partial = {}) {
    return {
        prompts: { ...DEFAULT_ORACLE_CONFIG.prompts, ...(partial.prompts || {}) },
        ux: { ...DEFAULT_ORACLE_CONFIG.ux, ...(partial.ux || {}) },
        eye: { ...DEFAULT_ORACLE_CONFIG.eye, ...(partial.eye || {}) }
    };
}

export function loadOracleConfig() {
    if (typeof localStorage === 'undefined') {
        return mergeOracleConfig();
    }
    try {
        const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
        if (!raw) return mergeOracleConfig();
        return mergeOracleConfig(JSON.parse(raw));
    } catch {
        return mergeOracleConfig();
    }
}

export function saveOracleConfig(config) {
    const merged = mergeOracleConfig(config);
    if (typeof localStorage !== 'undefined') {
        try {
            localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(merged));
        } catch {
            // ignore quota errors
        }
    }
    return merged;
}

export function resetOracleConfig() {
    if (typeof localStorage !== 'undefined') {
        try {
            localStorage.removeItem(CONFIG_STORAGE_KEY);
        } catch {
            // ignore
        }
    }
    return mergeOracleConfig();
}
