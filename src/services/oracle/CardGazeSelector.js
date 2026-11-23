/**
 * CardGazeSelector (Auto-Calibrated Gaze + Head-Yaw Fusion)
 *
 * Improvements for high-precision hands-free card selection without manual calibration:
 *   1. Implicit Center Baseline: subtracts the user's resting center gazeX and head yaw
 *      (captured while looking at the center eye/text right before cards deal), eliminating
 *      camera-offset and eye-asymmetry bias.
 *   2. Wide-Angle Sensor Fusion: combines relative iris displacement + relative head yaw
 *      with exponential smoothing and zone hysteresis (deadband) to prevent boundary flicker.
 *   3. Exploration Grace Period (default 2.0s): lets users freely scan all cards first
 *      with live highlight feedback before the selection counter begins filling.
 *   4. Calm Dwell Counter (default 3.0s): slow enough to explore comfortably, fast enough
 *      to feel intentional when resting on a card.
 */

/**
 * Estimate normalized horizontal head yaw (-1 left .. +1 right in mirrored view)
 * from MediaPipe face landmarks.
 * @param {Array} landmarks - 478 MediaPipe landmarks
 * @returns {number} -1..1 (0 = facing straight ahead)
 */
export function estimateMirroredHeadYaw(landmarks) {
    if (!landmarks || landmarks.length < 455) return 0;
    const nose = landmarks[1];
    const leftCheek = landmarks[234];
    const rightCheek = landmarks[454];
    if (!nose || !leftCheek || !rightCheek) return 0;

    const midX = (leftCheek.x + rightCheek.x) / 2;
    const halfWidth = Math.max(0.01, Math.abs(rightCheek.x - leftCheek.x) / 2);
    const rawRatio = (midX - nose.x) / halfWidth;
    return Math.max(-1, Math.min(1, rawRatio * 1.4));
}

import { DEFAULT_ORACLE_CONFIG } from './oracleConfig.js';

export class CardGazeSelector {
    constructor(options = {}) {
        this.configure(options);
        this.reset();
    }

    configure(options = {}) {
        const defaults = DEFAULT_ORACLE_CONFIG.cardSelection;
        this.speedMultiplier = Number(options.speedMultiplier) > 0 ? Number(options.speedMultiplier) : 1.0;
        this.dwellThresholdMs = options.dwellThresholdMs ?? defaults.dwellThresholdMs;
        this.exploreGraceMs = options.exploreGraceMs ?? defaults.exploreGraceMs;
        this.decayRate = options.decayRate ?? defaults.decayRate;
        this.pauseDwellWhileScanning = options.pauseDwellWhileScanning ?? defaults.pauseDwellWhileScanning;
        this.scanningVelocityThreshold = options.scanningVelocityThreshold ?? defaults.scanningVelocityThreshold;
        this.gazeWeight = options.gazeWeight ?? defaults.gazeWeight;
        this.yawWeight = options.yawWeight ?? defaults.yawWeight;
        this.hysteresis = options.hysteresis ?? defaults.hysteresis;
    }

    reset() {
        this.active = false;
        this.cards = [];
        this.dwellMs = [];
        this.centerGazeX = 0.5;
        this.centerYaw = 0;
        this.smoothedOffset = 0; // -1 (far left) .. 0 (center) .. +1 (far right)
        this.focusedIndex = -1;
        this.selectedCard = null;
        this.startTime = 0;
        this.lastTimestamp = 0;
        this.isExploring = true;
    }

    /**
     * Begin card selection with an optional center baseline captured right before dealing.
     * @param {Array} cards
     * @param {number} now
     * @param {{ gazeX?: number, yaw?: number }} baseline
     */
    start(cards, now = performance.now(), baseline = null) {
        this.reset();
        this.cards = Array.isArray(cards) ? cards : [];
        this.dwellMs = this.cards.map(() => 0);
        this.centerGazeX = Number.isFinite(baseline?.gazeX) ? baseline.gazeX : 0.5;
        this.centerYaw = Number.isFinite(baseline?.yaw) ? baseline.yaw : 0;
        this.startTime = now;
        this.lastTimestamp = now;
        this.isExploring = this.exploreGraceMs > 0;
        this.active = this.cards.length > 0;
    }

    /**
     * Feed a vision frame with iris gazeX and landmarks for baseline-subtracted fusion.
     * @param {{ gazeX?: number, landmarks?: Array, hasFace?: boolean, timestamp?: number }} sample
     * @returns {{ focusedIndex: number, progress: number[], focusX: number, isExploring: boolean, selectedCard: Object | null }}
     */
    recordSample({ gazeX = 0.5, landmarks = null, hasFace = true, cognitiveState = null, timestamp = performance.now() }) {
        const scaledDwellMs = Math.max(400, Math.round(this.dwellThresholdMs * this.speedMultiplier));
        const scaledExploreMs = Math.max(0, Math.round(this.exploreGraceMs * this.speedMultiplier));

        if (!this.active || this.cards.length === 0) {
            return {
                focusedIndex: this.focusedIndex,
                progress: this.dwellMs.map((ms) => Math.min(1, ms / scaledDwellMs)),
                focusX: Math.max(0, Math.min(1, 0.5 + this.smoothedOffset * 0.5)),
                isExploring: false,
                isPausedByScan: false,
                selectedCard: this.selectedCard
            };
        }

        const dtMs = Math.max(0, Math.min(200, timestamp - this.lastTimestamp));
        this.lastTimestamp = timestamp;
        const elapsedMs = Math.max(0, timestamp - this.startTime);
        this.isExploring = elapsedMs < scaledExploreMs;

        if (!hasFace) {
            this.dwellMs = this.dwellMs.map((ms) => Math.max(0, ms - dtMs * this.decayRate));
            this.focusedIndex = -1;
            return {
                focusedIndex: -1,
                progress: this.dwellMs.map((ms) => Math.min(1, ms / scaledDwellMs)),
                focusX: Math.max(0, Math.min(1, 0.5 + this.smoothedOffset * 0.5)),
                isExploring: this.isExploring,
                isPausedByScan: false,
                selectedCard: null
            };
        }

        // Relative deltas from the user's personal center baseline
        const safeGazeX = Number.isFinite(gazeX) ? gazeX : this.centerGazeX;
        const deltaGaze = (safeGazeX - this.centerGazeX) * 2.2;
        const currentYaw = landmarks ? estimateMirroredHeadYaw(landmarks) : this.centerYaw;
        const deltaYaw = landmarks ? (currentYaw - this.centerYaw) * 1.35 : 0;

        // Weighted fusion: head yaw is very stable for wide-spread cards, iris adds fine precision
        const weightSum = Math.max(0.01, this.gazeWeight + this.yawWeight);
        const rawOffset = landmarks
            ? Math.max(-1, Math.min(1, (deltaGaze * this.gazeWeight + deltaYaw * this.yawWeight) / weightSum))
            : Math.max(-1, Math.min(1, deltaGaze));

        // Smooth jitter
        this.smoothedOffset += (rawOffset - this.smoothedOffset) * 0.18;

        // Map smoothedOffset (-1..+1) to card index with hysteresis deadband
        let idx = this.focusedIndex;
        const hyst = this.hysteresis;

        if (this.cards.length === 1) {
            idx = 0;
        } else if (this.cards.length === 2) {
            // Left (< -0.06) vs Right (> +0.06), small neutral deadzone in middle
            if (this.smoothedOffset < -0.06 - (idx === 1 ? hyst : 0)) idx = 0;
            else if (this.smoothedOffset > 0.06 + (idx === 0 ? hyst : 0)) idx = 1;
        } else {
            // 3 wide-spread cards: Left (< -0.22), Center (-0.22..+0.22), Right (> +0.22)
            const leftBound = -0.22 + (idx === 0 ? hyst : -hyst);
            const rightBound = 0.22 + (idx === 2 ? -hyst : hyst);
            if (this.smoothedOffset < leftBound) idx = 0;
            else if (this.smoothedOffset > rightBound) idx = 2;
            else idx = 1;
        }

        this.focusedIndex = idx;

        // Pause dwell accumulation while the user is actively scanning/deliberating across cards
        const isPausedByScan = Boolean(
            this.pauseDwellWhileScanning
            && cognitiveState
            && (
                cognitiveState.state === 'scanning'
                || cognitiveState.state === 'deliberating'
                || (cognitiveState.gazeVelocity ?? 0) >= this.scanningVelocityThreshold
            )
        );

        // During exploration grace period or active scanning, highlight cards freely without locking in
        if (!this.isExploring && !isPausedByScan) {
            for (let i = 0; i < this.cards.length; i++) {
                if (i === idx) {
                    this.dwellMs[i] = Math.min(scaledDwellMs, this.dwellMs[i] + dtMs);
                } else {
                    this.dwellMs[i] = Math.max(0, this.dwellMs[i] - dtMs * this.decayRate);
                }
            }

            if (idx >= 0 && this.dwellMs[idx] >= scaledDwellMs) {
                this.selectedCard = this.cards[idx];
                this.active = false;
            }
        } else if (isPausedByScan) {
            // Gently decay dwell while scanning so switching cards feels clean
            this.dwellMs = this.dwellMs.map((ms) => Math.max(0, ms - dtMs * this.decayRate * 0.4));
        }

        return {
            focusedIndex: this.focusedIndex,
            progress: this.dwellMs.map((ms) => Math.min(1, ms / scaledDwellMs)),
            focusX: Math.max(0, Math.min(1, 0.5 + this.smoothedOffset * 0.5)),
            isExploring: this.isExploring,
            isPausedByScan,
            selectedCard: this.selectedCard
        };
    }
}
