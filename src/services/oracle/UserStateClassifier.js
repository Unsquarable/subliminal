/**
 * UserStateClassifier
 *
 * Classifies what the person is doing in real time from 30Hz vision signals
 * so the Oracle paces itself like a patient human listener rather than a rigid timer:
 *
 *   - `away`:            No face visible or eyes off-screen / closed.
 *   - `giving_feedback`: Expressive reaction above baseline (smile, frown, brow raise)
 *                        or discrete head gesture (nod, shake, tilt) — strongest when
 *                        accompanied by eye contact with the Oracle eye.
 *   - `eye_contact`:     Looking directly at the Oracle eye (upper-center zone).
 *                        Returning gaze from the text/cards up to the eye (`eyeContactReturn`)
 *                        is a natural human signifier of "I've finished reading, I'm with you."
 *   - `reading`:         Steady gaze in the text band with small, rhythmic horizontal motion
 *                        and calm expression.
 *   - `scanning`:        Wide or rapid gaze/head sweep across the interface or card spread.
 *   - `deliberating`:    Alternating gaze between multiple horizontal regions (e.g. comparing cards)
 *                        or steady pensive pause.
 *   - `settling`:        Low gaze velocity holding steadily on a single region/target.
 */

import { DEFAULT_ORACLE_CONFIG } from './oracleConfig.js';

export class UserStateClassifier {
    constructor(options = {}) {
        this.configure(options);
        this.reset();
    }

    configure(options = {}) {
        const defaults = DEFAULT_ORACLE_CONFIG.cognitiveState;
        this.windowMs = options.windowMs ?? defaults.windowMs;
        this.eyeZoneMaxY = options.eyeZoneMaxY ?? defaults.eyeZoneMaxY;
        this.eyeZoneMarginX = options.eyeZoneMarginX ?? defaults.eyeZoneMarginX;
        this.eyeContactEndReadMs = options.eyeContactEndReadMs ?? defaults.eyeContactEndReadMs;
        this.readingVelocityMax = options.readingVelocityMax ?? defaults.readingVelocityMax;
        this.scanningVelocityMin = options.scanningVelocityMin ?? defaults.scanningVelocityMin;
        this.scanningSpanMin = options.scanningSpanMin ?? defaults.scanningSpanMin;
        this.settlingVelocityMax = options.settlingVelocityMax ?? defaults.settlingVelocityMax;
        this.expressionDeltaThreshold = options.expressionDeltaThreshold ?? defaults.expressionDeltaThreshold;
    }

    reset() {
        this.samples = [];
        this.lastTimestamp = 0;
        this.eyeContactMs = 0;
        this.textZoneMs = 0;
        this.lookedAtText = false;
        this.lastTextZoneAt = 0;
        this.lastGestureAt = 0;
        this.lastGestureType = null;
        this.state = 'away';
        this.confidence = 0;
    }

    /**
     * Record a discrete head gesture event (nod/shake/tilt) so the classifier knows
     * feedback is actively being communicated.
     */
    recordGesture(gestureType, timestamp = performance.now()) {
        if (!gestureType || gestureType === 'none') return;
        this.lastGestureType = gestureType;
        this.lastGestureAt = timestamp;
    }

    /**
     * Feed a vision frame and compute the current cognitive state snapshot.
     * @param {{
     *   hasFace?: boolean,
     *   gazeX?: number,
     *   gazeY?: number,
     *   yaw?: number,
     *   eyelidOpenness?: number,
     *   expressionDelta?: number,
     *   timestamp?: number
     * }} sample
     */
    recordSample({
        hasFace = false,
        gazeX = 0.5,
        gazeY = 0.5,
        yaw = 0,
        eyelidOpenness = 0.8,
        expressionDelta = 0,
        timestamp = performance.now()
    } = {}) {
        const dtMs = this.lastTimestamp > 0
            ? Math.max(0, Math.min(200, timestamp - this.lastTimestamp))
            : 0;
        this.lastTimestamp = timestamp;

        const safeGazeX = Number.isFinite(gazeX) ? gazeX : 0.5;
        const safeGazeY = Number.isFinite(gazeY) ? gazeY : 0.5;
        const safeYaw = Number.isFinite(yaw) ? yaw : 0;
        const safeExpr = Number.isFinite(expressionDelta) ? expressionDelta : 0;

        const lookingAtScreen = Boolean(hasFace)
            && eyelidOpenness > 0.22
            && safeGazeX >= 0.06 && safeGazeX <= 0.94
            && safeGazeY >= 0.06 && safeGazeY <= 0.96;

        if (!lookingAtScreen) {
            this.eyeContactMs = Math.max(0, this.eyeContactMs - dtMs * 1.5);
            this.state = 'away';
            this.confidence = 0.9;
            return this._snapshot({
                lookingAtScreen: false,
                isLookingAtEye: false,
                isLookingAtText: false,
                eyeContactReturn: false,
                isGivingFeedback: false,
                gazeVelocity: 0,
                gazeSpanX: 0,
                directionReversals: 0,
                expressionDelta: safeExpr
            });
        }

        // Push into rolling window
        this.samples.push({
            timestamp,
            gazeX: safeGazeX,
            gazeY: safeGazeY,
            yaw: safeYaw,
            expressionDelta: safeExpr
        });

        const cutoff = timestamp - this.windowMs;
        while (this.samples.length > 0 && this.samples[0].timestamp < cutoff) {
            this.samples.shift();
        }

        // Spatial zone detection:
        // Upper-center = Eye contact with the Oracle eye
        // Lower band   = Text / Cards zone
        const isLookingAtEye = safeGazeY <= this.eyeZoneMaxY
            && Math.abs(safeGazeX - 0.5) <= this.eyeZoneMarginX;
        const isLookingAtText = safeGazeY > this.eyeZoneMaxY;

        if (isLookingAtText) {
            this.textZoneMs += dtMs;
            if (this.textZoneMs >= 350) {
                this.lookedAtText = true;
            }
            this.lastTextZoneAt = timestamp;
            this.eyeContactMs = Math.max(0, this.eyeContactMs - dtMs);
        } else if (isLookingAtEye) {
            this.eyeContactMs += dtMs;
        } else {
            this.eyeContactMs = Math.max(0, this.eyeContactMs - dtMs * 0.5);
        }

        // Gaze kinematics over rolling window
        let totalDist = 0;
        let totalDtSec = 0;
        let minX = safeGazeX;
        let maxX = safeGazeX;
        let directionReversals = 0;
        let lastDir = 0;

        for (let i = 1; i < this.samples.length; i++) {
            const prev = this.samples[i - 1];
            const curr = this.samples[i];
            const dx = (curr.gazeX - prev.gazeX) + (curr.yaw - prev.yaw) * 0.35;
            const dy = curr.gazeY - prev.gazeY;
            const dtSec = Math.max(0.001, (curr.timestamp - prev.timestamp) / 1000);
            totalDist += Math.hypot(dx, dy);
            totalDtSec += dtSec;

            if (curr.gazeX < minX) minX = curr.gazeX;
            if (curr.gazeX > maxX) maxX = curr.gazeX;

            if (Math.abs(dx) > 0.025) {
                const dir = dx > 0 ? 1 : -1;
                if (lastDir !== 0 && dir !== lastDir) {
                    directionReversals += 1;
                }
                lastDir = dir;
            }
        }

        const gazeVelocity = totalDtSec > 0.05 ? totalDist / totalDtSec : 0;
        const gazeSpanX = maxX - minX;

        const recentGesture = this.lastGestureAt > 0 && (timestamp - this.lastGestureAt) <= 1300;
        const isGivingFeedback = recentGesture || safeExpr >= this.expressionDeltaThreshold;

        // Eye-contact return: user was reading text/cards recently and has now met the eye
        const eyeContactReturn = isLookingAtEye
            && this.lookedAtText
            && this.eyeContactMs >= this.eyeContactEndReadMs;

        // Priority-ordered cognitive state classification
        let state = 'settling';
        let confidence = 0.65;

        if (isGivingFeedback) {
            state = 'giving_feedback';
            confidence = Math.min(0.98, 0.72 + (recentGesture ? 0.2 : 0) + (isLookingAtEye ? 0.08 : 0));
        } else if (gazeVelocity >= this.scanningVelocityMin || gazeSpanX >= this.scanningSpanMin) {
            if (directionReversals >= 2) {
                state = 'deliberating';
                confidence = Math.min(0.92, 0.65 + directionReversals * 0.08);
            } else {
                state = 'scanning';
                confidence = Math.min(0.95, 0.65 + gazeVelocity * 0.3);
            }
        } else if (isLookingAtEye) {
            state = 'eye_contact';
            confidence = Math.min(0.95, 0.65 + Math.min(0.3, this.eyeContactMs / 1000));
        } else if (isLookingAtText && gazeVelocity <= this.readingVelocityMax && gazeVelocity >= 0.02) {
            state = 'reading';
            confidence = 0.8;
        } else if (gazeVelocity <= this.settlingVelocityMax) {
            state = 'settling';
            confidence = 0.78;
        } else if (isLookingAtText) {
            state = 'reading';
            confidence = 0.68;
        }

        this.state = state;
        this.confidence = Number(confidence.toFixed(2));

        return this._snapshot({
            lookingAtScreen: true,
            isLookingAtEye,
            isLookingAtText,
            eyeContactReturn,
            isGivingFeedback,
            gazeVelocity: Number(gazeVelocity.toFixed(3)),
            gazeSpanX: Number(gazeSpanX.toFixed(3)),
            directionReversals,
            expressionDelta: Number(safeExpr.toFixed(3))
        });
    }

    _snapshot(metrics) {
        return {
            state: this.state,
            confidence: this.confidence,
            eyeContactMs: Math.round(this.eyeContactMs),
            textZoneMs: Math.round(this.textZoneMs),
            lookedAtText: this.lookedAtText,
            ...metrics
        };
    }
}
