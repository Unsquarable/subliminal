/**
 * ReactionWindowCollector
 *
 * Bridges continuous 30Hz MediaPipe facial signals into a compact, turn-scoped
 * ReactionSummary for a local LLM.
 *
 * Flow per turn:
 *   1. startBaseline() — while the agent speaks/displays the prompt, record resting
 *      smile, frown, brow furrow, eye-wide, gaze center, and blink rate.
 *   2. startObservation() — opens a ~5.0s observation window after the prompt finishes.
 *      Tracks peak expression deltas above baseline, discrete head gestures (nod/shake/tilt),
 *      gaze aversion duration, blink bursts, and reaction latency.
 *   3. Early-exit: if a high-confidence verticalNod or horizontalShake arrives after 1.1s,
 *      signals readiness so the game feels responsive and natural.
 *   4. summarize() — outputs a structured ReactionSummary + human-readable interpretationHint.
 */

const getBlendshape = (blendshapes, name) => {
    const cats = blendshapes?.categories;
    if (!cats) return 0;
    const found = cats.find((c) => c.categoryName === name);
    return found ? found.score : 0;
};

export function extractExpressionScores(blendshapes) {
    const smile = (getBlendshape(blendshapes, 'mouthSmileLeft') + getBlendshape(blendshapes, 'mouthSmileRight')) / 2;
    const browFurrow = (getBlendshape(blendshapes, 'browDownLeft') + getBlendshape(blendshapes, 'browDownRight')) / 2;
    const browRaise = (
        getBlendshape(blendshapes, 'browInnerUp')
        + (getBlendshape(blendshapes, 'browOuterUpLeft') + getBlendshape(blendshapes, 'browOuterUpRight')) / 2
    ) / 2;
    const eyeWide = (getBlendshape(blendshapes, 'eyeWideLeft') + getBlendshape(blendshapes, 'eyeWideRight')) / 2;
    const frown = (getBlendshape(blendshapes, 'mouthFrownLeft') + getBlendshape(blendshapes, 'mouthFrownRight')) / 2;
    const eyeBlink = (getBlendshape(blendshapes, 'eyeBlinkLeft') + getBlendshape(blendshapes, 'eyeBlinkRight')) / 2;

    return {
        smile,
        skepticism: browFurrow * 0.7 + frown * 0.3,
        surprise: eyeWide * 0.5 + browRaise * 0.5,
        frown,
        eyeBlink
    };
}

import { DEFAULT_ORACLE_CONFIG } from './oracleConfig.js';

export class ReactionWindowCollector {
    constructor(options = {}) {
        this.configure(options);
        this.reset();
    }

    configure(options = {}) {
        const defaults = DEFAULT_ORACLE_CONFIG.reactionWindow;
        this.speedMultiplier = Number(options.speedMultiplier) > 0 ? Number(options.speedMultiplier) : 1.0;
        this.windowDurationMs = options.windowDurationMs ?? defaults.windowDurationMs;
        this.maxExtensionMs = options.maxExtensionMs ?? defaults.maxExtensionMs;
        this.earlyExitMinMs = options.earlyExitMinMs ?? defaults.earlyExitMinMs;
        this.feedbackSettleMs = options.feedbackSettleMs ?? defaults.feedbackSettleMs;
        this.extendWhileScanning = options.extendWhileScanning ?? defaults.extendWhileScanning;
        this.requireEyeContactForEarlyExit = options.requireEyeContactForEarlyExit ?? defaults.requireEyeContactForEarlyExit;
        this.smileThreshold = options.smileThreshold ?? defaults.smileThreshold;
        this.skepticismThreshold = options.skepticismThreshold ?? defaults.skepticismThreshold;
    }

    reset() {
        this.phase = 'idle'; // 'idle' | 'baseline' | 'observing'
        this.windowStartTime = 0;
        this.baselineSamples = [];
        this.baseline = {
            smile: 0,
            skepticism: 0,
            surprise: 0,
            frown: 0,
            gazeX: 0.5,
            gazeY: 0.5
        };

        this.peakDeltas = {
            smile: 0,
            skepticism: 0,
            surprise: 0,
            frown: 0
        };
        this.lastExpressionDelta = 0;
        this.gestures = []; // { type, meaning, atSec, confidence }
        this.blinkCount = 0;
        this._wasBlinking = false;
        this.gazeAversionMs = 0;
        this._lastSampleTime = 0;
        this.firstReactionSec = null;
        this.decisiveFeedbackAt = null;
        this.isExtended = false;
        this.liveSignals = [];
    }

    /**
     * Compute instantaneous peak expression delta above the resting baseline.
     * Useful for feeding live expression intensity into UserStateClassifier.
     */
    computeExpressionDelta(blendshapes) {
        const expr = extractExpressionScores(blendshapes);
        const dSmile = Math.max(0, expr.smile - this.baseline.smile);
        const dSkepticism = Math.max(0, expr.skepticism - this.baseline.skepticism);
        const dSurprise = Math.max(0, expr.surprise - this.baseline.surprise);
        const dFrown = Math.max(0, expr.frown - this.baseline.frown);
        return Math.max(dSmile, dSkepticism, dSurprise, dFrown);
    }

    startBaseline() {
        this.reset();
        this.phase = 'baseline';
    }

    startObservation(now = performance.now()) {
        // Compute averaged baseline from collected samples
        if (this.baselineSamples.length > 0) {
            const n = this.baselineSamples.length;
            const sum = this.baselineSamples.reduce(
                (acc, s) => ({
                    smile: acc.smile + s.smile,
                    skepticism: acc.skepticism + s.skepticism,
                    surprise: acc.surprise + s.surprise,
                    frown: acc.frown + s.frown,
                    gazeX: acc.gazeX + s.gazeX,
                    gazeY: acc.gazeY + s.gazeY
                }),
                { smile: 0, skepticism: 0, surprise: 0, frown: 0, gazeX: 0, gazeY: 0 }
            );
            this.baseline = {
                smile: sum.smile / n,
                skepticism: sum.skepticism / n,
                surprise: sum.surprise / n,
                frown: sum.frown / n,
                gazeX: sum.gazeX / n,
                gazeY: sum.gazeY / n
            };
        }

        this.phase = 'observing';
        this.windowStartTime = now;
        this._lastSampleTime = now;
    }

    /**
     * Feed a frame of blendshapes + continuous signals during baseline or observation.
     * @param {Object} frame - { blendshapes, gazeX, gazeY, isBlinking, timestamp }
     */
    recordFrame({ blendshapes, gazeX = 0.5, gazeY = 0.5, isBlinking = false, timestamp = performance.now() }) {
        if (this.phase === 'idle') return;

        const expr = extractExpressionScores(blendshapes);

        if (this.phase === 'baseline') {
            this.baselineSamples.push({ ...expr, gazeX, gazeY });
            if (this.baselineSamples.length > 45) this.baselineSamples.shift();
            return;
        }

        // Observing phase
        const elapsedSec = Math.max(0, (timestamp - this.windowStartTime) / 1000);
        const dtMs = Math.max(0, Math.min(200, timestamp - this._lastSampleTime));
        this._lastSampleTime = timestamp;

        const dSmile = Math.max(0, expr.smile - this.baseline.smile);
        const dSkepticism = Math.max(0, expr.skepticism - this.baseline.skepticism);
        const dSurprise = Math.max(0, expr.surprise - this.baseline.surprise);
        const dFrown = Math.max(0, expr.frown - this.baseline.frown);

        if (dSmile > this.peakDeltas.smile) this.peakDeltas.smile = dSmile;
        if (dSkepticism > this.peakDeltas.skepticism) this.peakDeltas.skepticism = dSkepticism;
        if (dSurprise > this.peakDeltas.surprise) this.peakDeltas.surprise = dSurprise;
        if (dFrown > this.peakDeltas.frown) this.peakDeltas.frown = dFrown;
        this.lastExpressionDelta = Math.max(dSmile, dSkepticism, dSurprise, dFrown);

        // First noticeable expression latency
        if (
            this.firstReactionSec === null
            && (dSmile > this.smileThreshold || dSkepticism > this.skepticismThreshold || dSurprise > 0.18)
        ) {
            this.firstReactionSec = Number(elapsedSec.toFixed(2));
        }

        // Blink counting
        const blinkingNow = isBlinking || expr.eyeBlink > 0.55;
        if (blinkingNow && !this._wasBlinking) {
            this.blinkCount += 1;
        }
        this._wasBlinking = blinkingNow;

        // Gaze aversion (deviation from baseline gaze > 0.18 normalized units)
        const gazeDist = Math.hypot(gazeX - this.baseline.gazeX, gazeY - this.baseline.gazeY);
        if (gazeDist > 0.18) {
            this.gazeAversionMs += dtMs;
        }

        this._refreshLiveSignals();
    }

    /**
     * Feed a discrete head gesture event from HeadGestureAnalyzer / EventOrchestrator.
     * @param {{ type: string, meaning?: string, confidence?: number }} gesture
     * @param {number} timestamp
     * @returns {boolean} True if this gesture qualifies for early-exit completion
     */
    recordGesture(gesture, timestamp = performance.now()) {
        if (this.phase !== 'observing' || !gesture) return false;

        const elapsedMs = Math.max(0, timestamp - this.windowStartTime);
        const atSec = Number((elapsedMs / 1000).toFixed(2));
        const normalizedType = this._normalizeGesture(gesture.type || gesture.meaning);

        if (!normalizedType) return false;

        // Avoid duplicate rapid-fire recordings of the same gesture within 0.6s
        const recentSame = this.gestures.find(
            (g) => g.type === normalizedType && Math.abs(g.atSec - atSec) < 0.6
        );
        if (recentSame) return false;

        const entry = {
            type: normalizedType,
            confidence: Number((gesture.confidence ?? 0.8).toFixed(2)),
            atSec
        };
        this.gestures.push(entry);

        if (this.firstReactionSec === null) {
            this.firstReactionSec = atSec;
        }

        this._refreshLiveSignals();

        // Decisive nod or shake after minimum grace time allows smooth early completion
        const scaledEarlyExitMin = Math.round(this.earlyExitMinMs * this.speedMultiplier);
        const isDecisive = (normalizedType === 'nod' || normalizedType === 'shake') && entry.confidence >= 0.65;
        if (isDecisive && elapsedMs >= scaledEarlyExitMin && this.decisiveFeedbackAt === null) {
            this.decisiveFeedbackAt = timestamp;
        }
        return isDecisive && elapsedMs >= scaledEarlyExitMin;
    }

    /**
     * Evaluate whether the observation window should close now, settle, or soft-extend
     * based on elapsed time and the person's live cognitive state.
     * @param {number} [now]
     * @param {Object | null} [cognitiveState]
     * @returns {{ shouldClose: boolean, reason: string | null, progress: number, isExtended: boolean, isSettling: boolean }}
     */
    evaluateWindow(now = performance.now(), cognitiveState = null) {
        if (this.phase !== 'observing') {
            return { shouldClose: false, reason: null, progress: 0, isExtended: false, isSettling: false };
        }

        const elapsedMs = Math.max(0, now - this.windowStartTime);
        const scaledWindowMs = Math.round(this.windowDurationMs * this.speedMultiplier);
        const scaledMaxWindowMs = scaledWindowMs + Math.round(this.maxExtensionMs * this.speedMultiplier);
        const scaledEarlyExitMin = Math.round(this.earlyExitMinMs * this.speedMultiplier);
        const scaledSettleMs = Math.round(this.feedbackSettleMs * this.speedMultiplier);

        // If eye contact is required for early exit, only arm decisive early exit when looking at the eye
        const eyeContactOk = !this.requireEyeContactForEarlyExit
            || !cognitiveState
            || cognitiveState.isLookingAtEye;

        // Strong expression while making eye contact after earlyExitMin can also arm settle tail
        if (
            this.decisiveFeedbackAt === null
            && elapsedMs >= scaledEarlyExitMin
            && eyeContactOk
            && cognitiveState?.isLookingAtEye
            && (this.peakDeltas.smile >= this.smileThreshold + 0.06 || this.peakDeltas.skepticism >= this.skepticismThreshold + 0.06)
        ) {
            this.decisiveFeedbackAt = now;
        }

        // Wait a natural settle tail after decisive feedback so the user finishes their nod/smile
        if (this.decisiveFeedbackAt !== null && eyeContactOk) {
            const sinceFeedback = Math.max(0, now - this.decisiveFeedbackAt);
            if (sinceFeedback >= scaledSettleMs) {
                return {
                    shouldClose: true,
                    reason: 'feedback_settled',
                    progress: 1,
                    isExtended: this.isExtended,
                    isSettling: false
                };
            }
            return {
                shouldClose: false,
                reason: null,
                progress: Math.min(0.98, Math.max(elapsedMs / Math.max(1, scaledWindowMs), sinceFeedback / Math.max(1, scaledSettleMs))),
                isExtended: this.isExtended,
                isSettling: true
            };
        }

        // Nominal window reached: soft-extend if the person is still reading or scanning
        if (elapsedMs >= scaledWindowMs) {
            const stillExploring = Boolean(
                this.extendWhileScanning
                && cognitiveState
                && (cognitiveState.state === 'reading' || cognitiveState.state === 'scanning' || cognitiveState.state === 'deliberating')
            );

            if (stillExploring && elapsedMs < scaledMaxWindowMs) {
                this.isExtended = true;
                return {
                    shouldClose: false,
                    reason: null,
                    progress: Math.min(0.95, elapsedMs / Math.max(1, scaledMaxWindowMs)),
                    isExtended: true,
                    isSettling: false
                };
            }

            return {
                shouldClose: true,
                reason: this.isExtended ? 'extended_window_complete' : 'window_complete',
                progress: 1,
                isExtended: this.isExtended,
                isSettling: false
            };
        }

        return {
            shouldClose: false,
            reason: null,
            progress: Math.min(1, elapsedMs / Math.max(1, scaledWindowMs)),
            isExtended: this.isExtended,
            isSettling: false
        };
    }

    _normalizeGesture(raw) {
        if (!raw) return null;
        const s = String(raw).toLowerCase();
        if (s.includes('nod') || s === 'yes' || s === 'agreement' || s === 'affirmation') return 'nod';
        if (s.includes('shake') || s === 'no' || s === 'disagreement' || s === 'negation') return 'shake';
        if (s.includes('tilt') || s.includes('wobble') || s === 'maybe' || s === 'uncertainty') return 'tilt';
        return null;
    }

    _refreshLiveSignals() {
        const pills = [];
        if (this.gestures.some((g) => g.type === 'nod')) pills.push('Nod');
        if (this.gestures.some((g) => g.type === 'shake')) pills.push('Head Shake');
        if (this.gestures.some((g) => g.type === 'tilt')) pills.push('Head Tilt');
        if (this.peakDeltas.smile >= 0.16) pills.push(`Smile +${Math.round(this.peakDeltas.smile * 100)}%`);
        if (this.peakDeltas.surprise >= 0.16) pills.push(`Surprise +${Math.round(this.peakDeltas.surprise * 100)}%`);
        if (this.peakDeltas.skepticism >= 0.15) pills.push(`Skeptical +${Math.round(this.peakDeltas.skepticism * 100)}%`);
        if (this.gazeAversionMs >= 900) pills.push(`Gaze Shift ${(this.gazeAversionMs / 1000).toFixed(1)}s`);
        this.liveSignals = pills;
    }

    getLiveSignals() {
        return this.liveSignals;
    }

    /**
     * Close the observation window and return a compact, LLM-friendly ReactionSummary.
     */
    summarize() {
        this.phase = 'idle';

        const hasNod = this.gestures.some((g) => g.type === 'nod');
        const hasShake = this.gestures.some((g) => g.type === 'shake');
        const hasTilt = this.gestures.some((g) => g.type === 'tilt');
        const smile = Number(this.peakDeltas.smile.toFixed(2));
        const skepticism = Number(this.peakDeltas.skepticism.toFixed(2));
        const surprise = Number(this.peakDeltas.surprise.toFixed(2));
        const gazeAversionSec = Number((this.gazeAversionMs / 1000).toFixed(2));

        let verdict = 'poker_face';
        let hint = 'Minimal facial movement — either poker face, neutral, or deeply thinking.';

        if (hasNod && !hasShake) {
            verdict = smile >= 0.15 ? 'warm_affirmation' : (this.firstReactionSec > 2.2 ? 'hesitant_affirmation' : 'clear_affirmation');
            hint = smile >= 0.15
                ? 'Clear nod paired with a smile — strong agreement and recognition.'
                : 'Head nod detected — user agrees with the statement.';
        } else if (hasShake && !hasNod) {
            verdict = smile >= 0.18 ? 'amused_denial' : 'clear_denial';
            hint = smile >= 0.18
                ? 'Head shake with a smile — amused disagreement, or playfully denying a near-miss.'
                : 'Head shake detected — user disagrees; revise this assumption.';
        } else if (hasTilt) {
            verdict = 'uncertain_pondering';
            hint = 'Head tilt/wobble — user feels partially seen or conflicted ("maybe / it depends").';
        } else if (surprise >= 0.22) {
            verdict = 'caught_surprised';
            hint = 'Raised brows / widened eyes — statement surprised them or hit unexpectedly close.';
        } else if (smile >= 0.20 && skepticism < 0.15) {
            verdict = 'subtle_recognition_smile';
            hint = 'Genuine smile without a shake — likely resonates or feels true.';
        } else if (skepticism >= 0.18) {
            verdict = 'skeptical_miss';
            hint = 'Furrowed brow / frown — skeptical reaction; the guess likely missed the mark.';
        } else if (gazeAversionSec >= 1.2) {
            verdict = 'reflective_aversion';
            hint = 'Looked away while processing — reflective hesitation or mildly guarded response.';
        }

        return {
            verdict,
            gestures: [...this.gestures],
            expressionDeltas: { smile, skepticism, surprise },
            gazeAversionSec,
            blinkCount: this.blinkCount,
            reactionLatencySec: this.firstReactionSec,
            signals: [...this.liveSignals],
            interpretationHint: hint
        };
    }
}
