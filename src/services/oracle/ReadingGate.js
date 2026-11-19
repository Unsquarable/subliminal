/**
 * ReadingGate
 *
 * Ensures the user has actually had time to read the typed message—and was
 * visually attending to the screen—before the Oracle evaluates their reaction.
 *
 * Uses live biometric signals from subliminal-eye (face presence, eyelid openness,
 * and gaze coordinates) to accumulate confirmed reading time. If the user looks
 * away while the text finishes typing, the gate waits patiently until they look back.
 */
export class ReadingGate {
    constructor(options = {}) {
        this.requiredAttentiveMs = options.requiredAttentiveMs || 950;
        this.minPostTypeMs = options.minPostTypeMs || 1100;
        this.msPerWord = options.msPerWord || 75;
        this.reset();
    }

    reset() {
        this.active = false;
        this.startTime = 0;
        this.lastSampleTime = 0;
        this.minDurationMs = this.minPostTypeMs;
        this.attentiveMs = 0;
        this.isAttentiveNow = false;
        this.confirmed = false;
    }

    /**
     * Begin verifying that the user reads the completed text.
     * @param {string} text - Full message text
     * @param {number} now - Timestamp in ms
     */
    start(text, now = performance.now()) {
        this.reset();
        const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
        this.minDurationMs = Math.max(this.minPostTypeMs, Math.min(3600, words * this.msPerWord + 600));
        this.startTime = now;
        this.lastSampleTime = now;
        this.active = true;
    }

    /**
     * Sample a vision frame during the reading gate.
     * @param {{ hasFace: boolean, gazeX?: number, gazeY?: number, eyelidOpenness?: number, timestamp?: number }} sample
     * @returns {{ confirmed: boolean, isAttentiveNow: boolean, progress: number }}
     */
    recordSample({ hasFace = false, gazeX = 0.5, gazeY = 0.5, eyelidOpenness = 0.8, timestamp = performance.now() }) {
        if (!this.active) {
            return { confirmed: this.confirmed, isAttentiveNow: this.isAttentiveNow, progress: this.confirmed ? 1 : 0 };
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
        const timeProgress = Math.min(1, elapsedMs / this.minDurationMs);
        const attentionProgress = Math.min(1, this.attentiveMs / this.requiredAttentiveMs);
        const progress = Math.min(timeProgress, attentionProgress);

        if (elapsedMs >= this.minDurationMs && this.attentiveMs >= this.requiredAttentiveMs) {
            this.confirmed = true;
            this.active = false;
        }

        return {
            confirmed: this.confirmed,
            isAttentiveNow: this.isAttentiveNow,
            progress
        };
    }
}
