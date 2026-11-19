/**
 * EyeController — In-Process Tool Interface for LLM-Driven Eye Expression
 *
 * Uses a clean, MCP-compatible tool schema (`eyeCommand`) executed directly in-browser
 * with zero transport latency. If an external MCP host is ever added later, these exact
 * tool definitions map 1:1 to MCP tools.
 *
 * Behaviors:
 *   - Follows the user's actual face position (mirrored 1 - cx, cy) so the eye looks AT you.
 *   - Dilates pupil while thinking (configurable via `thinkingPupilScale`).
 *   - Wanders gently when nobody is in frame (`!hasFace`).
 *   - Alternates between looking mildly distracted and glancing back at you with a friendly
 *     blink when you are in frame but not paying attention to the screen.
 */

export const EYE_TOOL_SCHEMA = {
    name: 'control_eye',
    description: 'Control the expressive AI eye emotion, gaze target mode, pupil dilation, and blink gesture.',
    parameters: {
        emotion: ['neutral', 'warm', 'curious', 'happy', 'thinking', 'surprised', 'focused'],
        gazeMode: ['follow_user', 'look_at_text', 'glance_away', 'attract_attention', 'wander'],
        pupilScale: { min: 0.75, max: 1.6 },
        blinkAction: ['none', 'slowBlink', 'doubleBlink']
    }
};

export function sanitizeEyeCommand(cmd) {
    if (!cmd || typeof cmd !== 'object') return null;
    const emotion = EYE_TOOL_SCHEMA.parameters.emotion.includes(cmd.emotion) ? cmd.emotion : 'curious';
    const gazeMode = EYE_TOOL_SCHEMA.parameters.gazeMode.includes(cmd.gazeMode) ? cmd.gazeMode : 'follow_user';
    const blinkAction = EYE_TOOL_SCHEMA.parameters.blinkAction.includes(cmd.blinkAction) ? cmd.blinkAction : 'none';
    const rawScale = Number(cmd.pupilScale);
    const pupilScale = Number.isFinite(rawScale)
        ? Math.max(0.75, Math.min(1.6, rawScale))
        : null;

    return { emotion, gazeMode, pupilScale, blinkAction };
}

/**
 * Compute the target gaze coordinates and pupil scale for the expressive eye.
 *
 * @param {Object} params
 * @param {string} params.phase - 'identifying' | 'typing' | 'reading' | 'observing' | 'thinking' | 'paused'
 * @param {{ cx: number, cy: number } | null} params.facePos - Normalized camera centroid of the user's face
 * @param {boolean} params.hasFace - Whether a face is currently detected
 * @param {boolean} params.isUserDistracted - User is in frame but looking away for > distractedThresholdMs
 * @param {number} params.typingProgress - 0..1 progress while typing
 * @param {Object | null} params.llmEyeCommand - Latest sanitized eyeCommand from the LLM
 * @param {Object} params.eyeConfig - `oracleConfig.eye`
 * @param {number} params.now - Timestamp in ms
 */
export function computeEyeDirective({
    phase,
    facePos,
    hasFace,
    isUserDistracted = false,
    typingProgress = 0,
    focusedCardIndex = -1,
    cardCount = 0,
    llmEyeCommand = null,
    eyeConfig = {},
    now = Date.now()
}) {
    const followStrength = eyeConfig.followFaceStrength ?? 0.85;
    const thinkingPupilScale = eyeConfig.thinkingPupilScale ?? 1.48;
    const enableLLMCtrl = eyeConfig.enableLLMEyeControl !== false;
    const attractEnabled = eyeConfig.attractAttentionEnabled !== false;

    // Convert camera-space face centroid to mirrored eye-gaze target looking AT the user
    const userLookX = facePos
        ? 0.5 + ((1 - facePos.cx) - 0.5) * followStrength
        : 0.5;
    const userLookY = facePos
        ? 0.5 + (facePos.cy - 0.5) * followStrength * 0.8
        : 0.48;

    // 1. Nobody in frame -> gentle distracted wander
    if (!hasFace) {
        const wanderX = 0.5 + Math.sin(now / 2600) * 0.24;
        const wanderY = 0.48 + Math.cos(now / 3400) * 0.14;
        return {
            gazeTarget: { x: wanderX, y: wanderY },
            emotion: 'disengaged',
            pupilScale: 0.95,
            shouldAttractBlink: false
        };
    }

    // 2. Person is present, but looking away / distracted ->
    //    Look slightly distracted for ~2.5s, then snap back to look right AT them to attract attention!
    if (isUserDistracted && attractEnabled && (phase === 'reading' || phase === 'observing')) {
        const cycleMs = now % 4600;
        const seekingAttention = cycleMs > 2200;
        if (seekingAttention) {
            return {
                gazeTarget: { x: userLookX, y: userLookY },
                emotion: 'curious',
                pupilScale: 1.18,
                shouldAttractBlink: cycleMs > 2250 && cycleMs < 2450
            };
        }
        return {
            gazeTarget: {
                x: Math.max(0.2, Math.min(0.8, userLookX + 0.18)),
                y: Math.max(0.25, Math.min(0.75, userLookY - 0.08))
            },
            emotion: 'neutral',
            pupilScale: 0.96,
            shouldAttractBlink: false
        };
    }

    // 3. Thinking phase -> pupil clearly dilated + subtle contemplative glance, still aware of user
    if (phase === 'thinking') {
        return {
            gazeTarget: {
                x: Math.max(0.22, Math.min(0.78, userLookX - 0.11)),
                y: Math.max(0.22, Math.min(0.72, userLookY - 0.10))
            },
            emotion: 'thinking',
            pupilScale: thinkingPupilScale,
            shouldAttractBlink: false
        };
    }

    // 3b. Choosing a card -> eye glances down at whichever card the user is considering!
    if (phase === 'choosing_card' && cardCount > 0) {
        let cardX = 0.5;
        if (focusedCardIndex >= 0) {
            if (cardCount === 2) cardX = focusedCardIndex === 0 ? 0.34 : 0.66;
            else if (cardCount >= 3) cardX = focusedCardIndex === 0 ? 0.28 : (focusedCardIndex === 1 ? 0.5 : 0.72);
        } else {
            cardX = userLookX;
        }
        return {
            gazeTarget: { x: cardX, y: 0.72 },
            emotion: 'curious',
            pupilScale: focusedCardIndex >= 0 ? 1.18 : 1.06,
            shouldAttractBlink: false
        };
    }

    // 4. Typing phase -> alternate gently between glancing at text and checking in on the user
    if (phase === 'typing') {
        const llmGaze = enableLLMCtrl ? llmEyeCommand?.gazeMode : null;
        if (llmGaze === 'follow_user') {
            return {
                gazeTarget: { x: userLookX, y: userLookY },
                emotion: (enableLLMCtrl && llmEyeCommand?.emotion) || 'warm',
                pupilScale: (enableLLMCtrl && llmEyeCommand?.pupilScale) || 1.08,
                shouldAttractBlink: false
            };
        }
        // Subtle blend: follows user horizontally while looking slightly down toward the typed words
        return {
            gazeTarget: {
                x: userLookX * 0.6 + (0.44 + typingProgress * 0.12) * 0.4,
                y: Math.min(0.74, userLookY * 0.45 + 0.64 * 0.55)
            },
            emotion: (enableLLMCtrl && llmEyeCommand?.emotion) || 'warm',
            pupilScale: (enableLLMCtrl && llmEyeCommand?.pupilScale) || 1.05,
            shouldAttractBlink: false
        };
    }

    // 5. Default active phases ('identifying' | 'reading' | 'observing') -> look directly AT the user
    const llmEmotion = enableLLMCtrl ? llmEyeCommand?.emotion : null;
    const llmPupil = enableLLMCtrl ? llmEyeCommand?.pupilScale : null;
    const llmGaze = enableLLMCtrl ? llmEyeCommand?.gazeMode : null;

    if (llmGaze === 'glance_away') {
        return {
            gazeTarget: {
                x: Math.max(0.22, Math.min(0.78, userLookX + 0.14)),
                y: Math.max(0.25, Math.min(0.72, userLookY - 0.06))
            },
            emotion: llmEmotion || 'curious',
            pupilScale: llmPupil || 1.08,
            shouldAttractBlink: false
        };
    }

    return {
        gazeTarget: { x: userLookX, y: userLookY },
        emotion: llmEmotion || (phase === 'observing' ? 'curious' : 'focused'),
        pupilScale: llmPupil || (phase === 'observing' ? 1.12 : 1.02),
        shouldAttractBlink: false
    };
}
