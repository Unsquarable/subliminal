// Note: JSON import will be handled at runtime
// import type { AnimationState, AnimationParameters, AnimationConfig } from '../types/animation.js';

import { getDefaultConfig, loadAnimationConfig } from './loadConfig.js';
import { debugLog } from '../utils/debug';

/**
 * Animation Synthesizer
 * Interprets declarative animation configuration and generates final animation parameters
 */
export class AnimationSynthesizer {
    /**
     * @param {import('../types/animation.js').AnimationConfig} config - Animation configuration (defaults to loaded config)
     */
    constructor(config = null) {
        // Load config from JSON file or use provided/default
        if (config) {
            this.config = config;
            this.validateConfig();
        } else {
            // Use default config initially, will try to load from file
            this.config = getDefaultConfig();
            this.validateConfig();
            // Try to load from file asynchronously (non-blocking)
            // This will silently fall back to default config if file is not available
            loadAnimationConfig().then(loadedConfig => {
                this.config = loadedConfig;
                this.validateConfig();
            }).catch(() => {
                // Error already handled in loadAnimationConfig, just use default
                // (This catch is just for safety)
            });
        }
    }

    /**
     * Validate animation configuration
     */
    validateConfig() {
        if (!this.config.animations) {
            throw new Error('Animation config must have "animations" property');
        }
        if (!this.config.blending) {
            throw new Error('Animation config must have "blending" property');
        }
    }

    /**
     * Synthesize final animation state from event synthesis result
     * @param {Object} synthesizedResult - Result from EventSynthesizer
     * @returns {AnimationState}
     */
    synthesize(synthesizedResult) {
        const { parameters, activeAnimations, timestamp } = synthesizedResult;

        // Start with base parameters
        const finalParams = { ...parameters };

        // Apply animations in priority order
        const animationsToApply = [];

        // Check for blink (highest priority)
        // Apply blink animation if isBlinking is true (regardless of activeAnimations)
        if (parameters.isBlinking) {
            const blinkAnim = this.config.animations.blink;
            if (blinkAnim) {
                animationsToApply.push({
                    id: 'blink',
                    definition: blinkAnim,
                    priority: blinkAnim.priority || 100
                });
            }
        }

        // Check for meaning (Layer 3 - head gesture meanings)
        // Meaning animations are temporary and high priority
        if (parameters.meaningActive && parameters.meaning) {
            const meaningAnim = this.config.animations.meaning?.[parameters.meaning];
            if (meaningAnim) {
                // Check if meaning meets activation criteria
                const meetsConfidence = parameters.meaningConfidence >= (meaningAnim.minConfidence || 0);
                
                if (meetsConfidence) {
                    debugLog('App', '[AnimationSynthesizer] Applying meaning animation:', {
                        meaning: parameters.meaning,
                        action: meaningAnim.parameters?.meaningAction,
                        confidence: parameters.meaningConfidence.toFixed(2)
                    });
                    animationsToApply.push({
                        id: `meaning:${parameters.meaning}`,
                        definition: meaningAnim,
                        priority: meaningAnim.priority || 60
                    });
                } else {
                    debugLog('App', '[AnimationSynthesizer] Meaning animation skipped (confidence):', {
                        meaning: parameters.meaning,
                        confidence: parameters.meaningConfidence.toFixed(2),
                        minRequired: meaningAnim.minConfidence
                    });
                }
            } else {
                debugLog('App', '[AnimationSynthesizer] Meaning animation not found:', {
                    meaning: parameters.meaning,
                    available: Object.keys(this.config.animations.meaning || {})
                });
            }
        }

        // Check for emotion
        if (parameters.emotionActive && parameters.emotion) {
            const emotionAnim = this.config.animations.emotions?.[parameters.emotion];
            if (emotionAnim) {
                // Check if emotion meets activation criteria
                const meetsConfidence = parameters.emotionConfidence >= (emotionAnim.minConfidence || 0);
                const meetsDuration = true; // Duration already checked in EventSynthesizer
                
                if (meetsConfidence && meetsDuration) {
                    animationsToApply.push({
                        id: `emotion:${parameters.emotion}`,
                        definition: emotionAnim,
                        priority: emotionAnim.priority || 50
                    });
                }
            }
        }

        // Apply special emotion states (thinking, focused) if they exist
        if (parameters.emotion === 'thinking' || parameters.emotion === 'focused') {
            const specialAnim = this.config.animations.emotions?.[parameters.emotion];
            if (specialAnim) {
                animationsToApply.push({
                    id: `emotion:${parameters.emotion}`,
                    definition: specialAnim,
                    priority: specialAnim.priority || 50
                });
            }
        }

        // Sort by priority (highest first)
        animationsToApply.sort((a, b) => b.priority - a.priority);

        // Apply animations in order, blending as needed
        animationsToApply.forEach(anim => {
            this.applyAnimation(finalParams, anim.definition, parameters);
            
            // For meaning animations, also copy meaningAction and related parameters
            if (anim.id.startsWith('meaning:')) {
                const meaningParams = anim.definition.parameters || {};
                if (meaningParams.meaningAction) {
                    finalParams.meaningAction = meaningParams.meaningAction;
                    finalParams.meaningActive = true;
                    // Copy blink parameters if present
                    if (meaningParams.blinkCount !== undefined) {
                        finalParams.blinkCount = meaningParams.blinkCount;
                    }
                    if (meaningParams.blinkDuration !== undefined) {
                        finalParams.blinkDuration = meaningParams.blinkDuration;
                    }
                    if (meaningParams.blinkInterval !== undefined) {
                        finalParams.blinkInterval = meaningParams.blinkInterval;
                    }
                    if (meaningParams.blinkIntensity !== undefined) {
                        finalParams.blinkIntensity = meaningParams.blinkIntensity;
                    }
                    // Copy eye roll parameters if present
                    if (meaningParams.pupilOffsetX !== undefined) {
                        finalParams.pupilOffsetX = meaningParams.pupilOffsetX;
                    }
                    if (meaningParams.pupilOffsetY !== undefined) {
                        finalParams.pupilOffsetY = meaningParams.pupilOffsetY;
                    }
                }
            }
        });

        // Ensure gaze is always applied (continuous tracking)
        if (parameters.gazeX !== undefined && parameters.gazeY !== undefined) {
            finalParams.gazeX = parameters.gazeX;
            finalParams.gazeY = parameters.gazeY;
        }

        // Ensure breathing phase is applied
        if (parameters.breathingPhase !== undefined) {
            finalParams.breathingPhase = parameters.breathingPhase;
        }

        // Ensure pupil scale is applied (may be modified by emotions)
        if (parameters.pupilScale !== undefined) {
            finalParams.pupilScale = parameters.pupilScale;
        }

        return {
            parameters: finalParams,
            activeAnimations: activeAnimations,
            timestamp: timestamp || Date.now()
        };
    }

    /**
     * Apply animation definition to parameters
     * @param {AnimationParameters} targetParams
     * @param {Object} animDef
     * @param {Object} sourceParams - Original parameters for blending
     */
    applyAnimation(targetParams, animDef, sourceParams) {
        const animParams = animDef.parameters || {};
        const blendMode = animParams.blendMode || animDef.blendMode || this.config.blending.defaultMode;
        const blendFactor = this.config.blending.blendFactors?.[blendMode] || 0.3;

        // Apply each parameter based on blend mode
        Object.keys(animParams).forEach(key => {
            if (key === 'blendMode') return; // Skip blend mode itself

            const targetValue = targetParams[key];
            const animValue = animParams[key];

            if (animValue === undefined) return;

            switch (blendMode) {
                case 'override':
                    // Direct replacement
                    targetParams[key] = animValue;
                    break;

                case 'lerp':
                    // Linear interpolation
                    if (targetValue !== undefined) {
                        targetParams[key] = targetValue + (animValue - targetValue) * blendFactor;
                    } else {
                        targetParams[key] = animValue;
                    }
                    break;

                case 'add':
                    // Additive blending
                    targetParams[key] = (targetValue || 0) + animValue * blendFactor;
                    break;

                case 'multiply':
                    // Multiplicative blending (for scales)
                    targetParams[key] = (targetValue || 1) * animValue;
                    break;

                default:
                    // Default to lerp
                    if (targetValue !== undefined) {
                        targetParams[key] = targetValue + (animValue - targetValue) * blendFactor;
                    } else {
                        targetParams[key] = animValue;
                    }
            }
        });
    }

    /**
     * Get animation definition by ID
     * @param {string} animationId
     * @returns {Object|null}
     */
    getAnimationDefinition(animationId) {
        // Check direct animations
        if (this.config.animations[animationId]) {
            return this.config.animations[animationId];
        }

        // Check meaning animations
        if (animationId.startsWith('meaning:')) {
            const meaning = animationId.split(':')[1];
            return this.config.animations.meaning?.[meaning] || null;
        }

        // Check emotion animations
        if (animationId.startsWith('emotion:')) {
            const emotion = animationId.split(':')[1];
            return this.config.animations.emotions?.[emotion] || null;
        }

        return null;
    }

    /**
     * Update configuration at runtime
     * @param {AnimationConfig} newConfig
     */
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        this.validateConfig();
    }
}

