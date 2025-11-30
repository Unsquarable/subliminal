/**
 * @typedef {Object} AnimationParameters
 * @property {number} [upperEyelid] - Upper eyelid position (0-1)
 * @property {number} [lowerEyelid] - Lower eyelid position (0-1)
 * @property {number} [eyelidOpenness] - Overall eyelid openness (0-1)
 * @property {number} [pupilScale] - Pupil scale multiplier
 * @property {number} [gazeX] - Normalized gaze X position (0-1)
 * @property {number} [gazeY] - Normalized gaze Y position (0-1)
 * @property {boolean} [isBlinking] - Whether eye is currently blinking
 * @property {number} [breathingPhase] - Breathing phase (0-1)
 * @property {string} [emotion] - Current emotion state
 * @property {number} [emotionConfidence] - Emotion confidence (0-1)
 */

/**
 * @typedef {Object} AnimationState
 * @property {AnimationParameters} parameters - Final blended animation parameters
 * @property {Array<string>} activeAnimations - List of active animation IDs
 * @property {number} timestamp - Timestamp when state was generated
 */

/**
 * @typedef {Object} AnimationConfig
 * @property {Object<string, AnimationDefinition>} animations - Animation definitions by ID
 * @property {Object} blending - Blending configuration
 * @property {Array<string>} blending.priorityRules - Priority order for animations
 * @property {string} blending.defaultMode - Default blending mode ('lerp', 'override', 'add')
 */

/**
 * @typedef {Object} AnimationDefinition
 * @property {number} priority - Animation priority (higher = more important)
 * @property {number} [duration] - Animation duration in ms
 * @property {number} [minConfidence] - Minimum confidence to activate
 * @property {number} [minDuration] - Minimum duration in ms to activate
 * @property {AnimationParameters} parameters - Animation parameters
 * @property {string} [blendMode] - Blending mode ('lerp', 'override', 'add')
 */

