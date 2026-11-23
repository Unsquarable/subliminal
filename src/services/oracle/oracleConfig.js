/**
 * Centralized, Versioned Oracle UX, Cognitive-State, Eye Control & LLM Configuration
 *
 * Canonical source of truth: `src/config/oracleParams.json` (statically bundled into
 * production builds).
 *
 * - In local dev (`npm run dev`), the Episodes Finetuning Studio can save tuned
 *   parameters directly to `src/config/oracleParams.json` via `/__dev/oracle-params`,
 *   or keep temporary drafts in localStorage.
 * - In production builds (`npm run build:app`), the statically compiled `oracleParams.json`
 *   is always used by default (unless `?draft=1` is passed) so online deployments never
 *   get stuck on stale localStorage sliders.
 */

import staticOracleParams from '../../config/oracleParams.json';

const CONFIG_STORAGE_KEY = 'subliminal_oracle_finetune_config_v2';

export const STATIC_ORACLE_PARAMS = staticOracleParams;

function buildUxView(cfg) {
    return {
        typingMsPerChar: cfg.pacing.typingMsPerChar,
        readingMinMs: cfg.readingGate.minPostTypeMs,
        readingRequiredAttentiveMs: cfg.readingGate.requiredAttentiveMs,
        observationDurationMs: cfg.reactionWindow.windowDurationMs,
        recapInterval: cfg.pacing.recapInterval,
        distractedThresholdMs: cfg.pacing.distractedThresholdMs
    };
}

export const DEFAULT_ORACLE_CONFIG = {
    schemaVersion: staticOracleParams.schemaVersion || 1,
    paramVersion: staticOracleParams.paramVersion || '1.4.0-p1',
    updatedAt: staticOracleParams.updatedAt || null,
    notes: staticOracleParams.notes || '',
    pacing: { ...staticOracleParams.pacing },
    cognitiveState: { ...staticOracleParams.cognitiveState },
    readingGate: { ...staticOracleParams.readingGate },
    reactionWindow: { ...staticOracleParams.reactionWindow },
    cardSelection: { ...staticOracleParams.cardSelection },
    eye: { ...staticOracleParams.eye },
    handGestures: { ...staticOracleParams.handGestures },
    prompts: { ...staticOracleParams.prompts },
    ux: buildUxView(staticOracleParams)
};

/**
 * Scale any duration in milliseconds by the global pacing speedMultiplier.
 * speedMultiplier > 1.0 makes the experience slower/calmer; < 1.0 makes it faster.
 */
export function scaleDuration(ms, config = DEFAULT_ORACLE_CONFIG) {
    const mult = Number(config?.pacing?.speedMultiplier);
    const safeMult = Number.isFinite(mult) && mult > 0 ? Math.max(0.4, Math.min(3.0, mult)) : 1.0;
    return Math.round(ms * safeMult);
}

/**
 * Increment a parameter version tag, e.g. "1.4.0-p1" -> "1.4.0-p2".
 */
export function bumpParamVersion(version = DEFAULT_ORACLE_CONFIG.paramVersion) {
    const str = String(version || '1.4.0-p1').trim();
    const match = str.match(/^(.*-p)(\d+)$/i);
    if (match) {
        return `${match[1]}${Number(match[2]) + 1}`;
    }
    return `${str}-p2`;
}

/**
 * Merge a partial config object onto the static defaults, keeping the legacy `ux`
 * mirror synchronized with `pacing`, `readingGate`, and `reactionWindow`.
 */
export function mergeOracleConfig(partial = {}) {
    const uxOverride = partial.ux || {};

    const pacing = {
        ...DEFAULT_ORACLE_CONFIG.pacing,
        ...(uxOverride.typingMsPerChar !== undefined ? { typingMsPerChar: uxOverride.typingMsPerChar } : {}),
        ...(uxOverride.recapInterval !== undefined ? { recapInterval: uxOverride.recapInterval } : {}),
        ...(uxOverride.distractedThresholdMs !== undefined ? { distractedThresholdMs: uxOverride.distractedThresholdMs } : {}),
        ...(partial.pacing || {})
    };

    const readingGate = {
        ...DEFAULT_ORACLE_CONFIG.readingGate,
        ...(uxOverride.readingMinMs !== undefined ? { minPostTypeMs: uxOverride.readingMinMs } : {}),
        ...(uxOverride.readingRequiredAttentiveMs !== undefined
            ? { requiredAttentiveMs: uxOverride.readingRequiredAttentiveMs }
            : {}),
        ...(partial.readingGate || {})
    };

    const reactionWindow = {
        ...DEFAULT_ORACLE_CONFIG.reactionWindow,
        ...(uxOverride.observationDurationMs !== undefined
            ? { windowDurationMs: uxOverride.observationDurationMs }
            : {}),
        ...(partial.reactionWindow || {})
    };

    const cognitiveState = {
        ...DEFAULT_ORACLE_CONFIG.cognitiveState,
        ...(partial.cognitiveState || {})
    };

    const cardSelection = {
        ...DEFAULT_ORACLE_CONFIG.cardSelection,
        ...(partial.cardSelection || {})
    };

    const eye = {
        ...DEFAULT_ORACLE_CONFIG.eye,
        ...(partial.eye || {})
    };

    const handGestures = {
        ...DEFAULT_ORACLE_CONFIG.handGestures,
        ...(partial.handGestures || {})
    };

    const prompts = {
        ...DEFAULT_ORACLE_CONFIG.prompts,
        ...(partial.prompts || {})
    };

    const merged = {
        schemaVersion: partial.schemaVersion || DEFAULT_ORACLE_CONFIG.schemaVersion,
        paramVersion: partial.paramVersion || DEFAULT_ORACLE_CONFIG.paramVersion,
        updatedAt: partial.updatedAt ?? DEFAULT_ORACLE_CONFIG.updatedAt,
        notes: partial.notes ?? DEFAULT_ORACLE_CONFIG.notes,
        pacing,
        cognitiveState,
        readingGate,
        reactionWindow,
        cardSelection,
        eye,
        handGestures,
        prompts
    };

    merged.ux = buildUxView(merged);
    return merged;
}

/**
 * Strip the derived `ux` mirror before serializing to `src/config/oracleParams.json`.
 */
export function serializeStaticParams(config) {
    const merged = mergeOracleConfig(config);
    return {
        schemaVersion: merged.schemaVersion,
        paramVersion: merged.paramVersion,
        updatedAt: merged.updatedAt || new Date().toISOString(),
        notes: merged.notes || '',
        pacing: merged.pacing,
        cognitiveState: merged.cognitiveState,
        readingGate: merged.readingGate,
        reactionWindow: merged.reactionWindow,
        cardSelection: merged.cardSelection,
        eye: merged.eye,
        handGestures: merged.handGestures,
        prompts: merged.prompts
    };
}

export function isDevEnvironment() {
    try {
        return Boolean(import.meta.env && import.meta.env.DEV);
    } catch {
        return false;
    }
}

/**
 * Return static build & parameter version info injected at compile time,
 * and expose it on `window.__SUBLIMINAL_VERSION__` for deployed inspection.
 */
export function getBuildVersionInfo() {
    const injected = typeof __SUBLIMINAL_BUILD_INFO__ !== 'undefined' ? __SUBLIMINAL_BUILD_INFO__ : null;
    const info = {
        appVersion: injected?.appVersion || '1.3.1',
        paramVersion: DEFAULT_ORACLE_CONFIG.paramVersion,
        paramsUpdatedAt: DEFAULT_ORACLE_CONFIG.updatedAt,
        gitHash: injected?.gitHash || 'local',
        builtAt: injected?.builtAt || null,
        isDev: isDevEnvironment()
    };

    if (typeof window !== 'undefined') {
        window.__SUBLIMINAL_VERSION__ = info;
    }
    return info;
}

function shouldUseLocalDraft() {
    if (isDevEnvironment()) return true;
    if (typeof window !== 'undefined' && window.location?.search) {
        return new URLSearchParams(window.location.search).get('draft') === '1';
    }
    return false;
}

export function loadOracleConfig() {
    if (typeof localStorage === 'undefined' || !shouldUseLocalDraft()) {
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
            localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(serializeStaticParams(merged)));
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

/**
 * Persist tuned parameters directly into `src/config/oracleParams.json` via the
 * Vite dev-server middleware (works locally in `npm run dev`).
 */
export async function saveOracleParamsToDisk(config, fetchImpl = fetch) {
    const payload = serializeStaticParams(config);
    payload.updatedAt = new Date().toISOString();

    const res = await fetchImpl('/__dev/oracle-params', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!res.ok) {
        let errText = `HTTP ${res.status}`;
        try {
            const errBody = await res.json();
            if (errBody?.error) errText = errBody.error;
        } catch {
            // ignore
        }
        throw new Error(`Could not write static config (${errText}). Run locally via npm run dev to save directly to disk.`);
    }

    const data = await res.json();
    saveOracleConfig(data.params || payload);
    return data;
}
