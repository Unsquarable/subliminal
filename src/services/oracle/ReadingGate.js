/**
 * ReadingGate
 *
 * Ensures the person has actually had time to read the typed message—and adapts
 * naturally to human communicative cues:
 *
 *   1. 2x calmer baseline reading window scaled by word count and `speedMultiplier`.
 *   2. Eye-contact end-of-reading signifier: looking back up into the Oracle eye
 *      after reading the text (`eyeContactReturn`), especially when accompanied by
 *      a nod, shake, or smile (`giving_feedback`), naturally signals "I've read it."
 *   3. Patient extension: if the person is still actively `reading` or `scanning`
 *      when the nominal timer finishes, the gate holds open up to `extendWhileReadingMs`
 *      (capped at `maxReadingMs`) so nobody is ever cut off mid-sentence.
 */

import { DEFAULT_ORACLE_CONFIG } from './oracleConfig.js';

export class ReadingGate {
    constructor(options = {}) {
        this.configure(options);
        this.reset();
    }

    configure(options = {}) {
        const defaults = DEFAULT_ORACLE_CONFIG.readingGate;
        this.speedMultiplier = Number(options.speedMultiplier) > 0 ? Number(options.speedMultiplier) : 1.0;
        this.requiredAttentiveMs = options.requiredAttentiveMs ?? defaults.requiredAttentiveMs;
        this.minPostTypeMs = options.minPostTypeMs ?? defaults.minPostTypeMs;
        this.msPerWord = options.msPerWord ?? defaults.msPerWord;
        this.maxReadingMs = options.maxReadingMs ?? defaults.maxReadingMs;
        this.extendWhileReadingMs = options.extendWhileReadingMs ?? defaults.extendWhileReadingMs;
        this.endOnEyeContact = options.endOnEyeContact ?? defaults.endOnEyeContact;
        this.endOnEyeContactWithFeedback = options.endOnEyeContactWithFeedback ?? defaults.endOnEyeContactWithFeedback;
    }

    reset() {
        this.active = false;
        this.startTime = 0;
        this.lastSampleTime = 0;
        this.minDurationMs = this.minPostTypeMs;
        this.effectiveMaxMs = this.maxReadingMs;
        this.attentiveMs = 0;
        this.isAttentiveNow = false;
        this.confirmed = false;
        this.confirmReason = null;
        this.isExtended = false;
    }

    /**
     * Begin verifying that the person reads the completed text.
     * @param {string} text - Full message text
     * @param {number} now - Timestamp in ms
     */
    start(text, now = performance.now()) {
        this.reset();
        const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
        const scaledMin = Math.round(this.minPostTypeMs * this.speedMultiplier);
        const scaledMax = Math.round(this.maxReadingMs * this.speedMultiplier);
        const scaledWordMs = this.msPerWord * this.speedMultiplier;

        this.minDurationMs = Math.max(scaledMin, Math.min(scaledMax, Math.round(words * scaledWordMs + 900 * this.speedMultiplier)));
        this.effectiveMaxMs = Math.max(this.minDurationMs, Math.min(scaledMax, this.minDurationMs + Math.round(this.extendWhileReadingMs * this.speedMultiplier)));
        this.startTime = now;
        this.lastSampleTime = now;
        this.active = true;
    }

    /**
     * Sample a vision frame during the reading gate.
     * @param {{
     *   hasFace: boolean,
     *   gazeX?: number,
     *   gazeY?: number,
     *   eyelidOpenness?: number,
     *   cognitiveState?: Object | null,
     *   timestamp?: number
     * }} sample
     */
    recordSample({
        hasFace = false,
        gazeX = 0.5,
        gazeY = 0.5,
        eyelidOpenness = 0.8,
        cognitiveState = null,
        timestamp = performance.now()
    }) {
        if (!this.active) {
            return {
                confirmed: this.confirmed,
                isAttentiveNow: this.isAttentiveNow,
                progress: this.confirmed ? 1 : 0,
                confirmReason: this.confirmReason,
                isExtended: this.isExtended
            };
        }

        const dtMs = Math.max(0, Math.min(200, timestamp - this.lastSampleTime));
        this.lastSampleTime = timestamp;

        const lookingAtScreen = hasFace
            && eyelidOpenness > 0.25
            && gazeX >= 0.08 && gazeX <= 0.92
            && gazeY >= 0.08 && gazeY <= 0.95;

        this.isAttentiveNow = lookingAtScreen;
        if (lookingAtScreen) {
            this.attentiveMs += dtMs;
        }

        const elapsedMs = Math.max(0, timestamp - this.startTime);
        const requiredAttentive = Math.round(this.requiredAttentiveMs * this.speedMultiplier);
        const earlyFloorMs = Math.round(Math.min(this.minDurationMs * 0.55, 1400 * this.speedMultiplier));

        // 1. Human communicative cue: looking at the eye while giving feedback (nod/shake/smile)
        if (
            this.endOnEyeContactWithFeedback
            && cognitiveState
            && cognitiveState.isLookingAtEye
            && cognitiveState.isGivingFeedback
            && elapsedMs >= earlyFloorMs
            && this.attentiveMs >= Math.round(requiredAttentive * 0.45)
        ) {
            this.confirmed = true;
            this.confirmReason = 'eye_contact_feedback';
            this.active = false;
        }
        // 2. Human end-of-reading cue: read the text, then looked back up to meet the eye
        else if (
            this.endOnEyeContact
            && cognitiveState
            && cognitiveState.eyeContactReturn
            && elapsedMs >= Math.round(this.minDurationMs * 0.65)
            && this.attentiveMs >= Math.round(requiredAttentive * 0.6)
        ) {
            this.confirmed = true;
            this.confirmReason = 'eye_contact_return';
            this.active = false;
        }
        // 3. Standard attentive reading completion — with patient extension if still reading/scanning
        else if (elapsedMs >= this.minDurationMs && this.attentiveMs >= requiredAttentive) {
            const stillActivelyReading = Boolean(
                cognitiveState
                && (cognitiveState.state === 'reading' || cognitiveState.state === 'scanning')
                && !cognitiveState.isLookingAtEye
            );

            if (stillActivelyReading && elapsedMs < this.effectiveMaxMs) {
                this.isExtended = true;
            } else {
                this.confirmed = true;
                this.confirmReason = this.isExtended ? 'extended_reading_complete' : 'reading_complete';
                this.active = false;
            }
        }

        const denom = this.isExtended ? this.effectiveMaxMs : this.minDurationMs;
        const timeProgress = Math.min(1, elapsedMs / Math.max(1, denom));
        const attentionProgress = Math.min(1, this.attentiveMs / Math.max(1, requiredAttentive));
        const progress = this.confirmed ? 1 : Math.min(timeProgress, attentionProgress);

        return {
            confirmed: this.confirmed,
            isAttentiveNow: this.isAttentiveNow,
            progress,
            confirmReason: this.confirmReason,
            isExtended: this.isExtended
        };
    }
}
