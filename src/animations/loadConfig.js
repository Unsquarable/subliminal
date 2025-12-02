/**
 * Load animation configuration
 * This module handles loading the JSON config file
 */

let cachedConfig = null;

/**
 * Load animation configuration from JSON file
 * When the package is consumed as a dependency, the config file won't be available,
 * so we silently fall back to the default config.
 * @returns {Promise<Object>}
 */
export async function loadAnimationConfig() {
    if (cachedConfig) {
        return cachedConfig;
    }

    try {
        // Try to load from file (only works in development/source mode)
        const response = await fetch('/src/animations/animationConfig.json');
        
        // Check if response is actually JSON (not HTML 404 page)
        const contentType = response.headers.get('content-type');
        if (!response.ok || !contentType?.includes('application/json')) {
            // Silently use default config
            cachedConfig = getDefaultConfig();
            return cachedConfig;
        }
        
        const text = await response.text();
        // Check if response is HTML (404 page) instead of JSON
        if (text.trim().startsWith('<!')) {
            // Silently use default config
            cachedConfig = getDefaultConfig();
            return cachedConfig;
        }
        
        cachedConfig = JSON.parse(text);
        return cachedConfig;
    } catch (error) {
        // Silently use default config when consumed as package
        // Only log in development mode (when running from source)
        if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
            console.debug('[AnimationSynthesizer] Using default config (config file not available)');
        }
        cachedConfig = getDefaultConfig();
        return cachedConfig;
    }
}

/**
 * Get default animation configuration
 * @returns {Object}
 */
export function getDefaultConfig() {
    return {
        animations: {
            blink: {
                priority: 100,
                duration: 200,
                parameters: {
                    eyelidOpenness: 0.0,
                    upperEyelid: 0.5,
                    lowerEyelid: 0.5,
                    blendMode: "override"
                }
            },
            emotions: {
                neutral: {
                    priority: 50,
                    minConfidence: 0.0,
                    minDuration: 0,
                    parameters: {
                        upperEyelid: 0.65,
                        lowerEyelid: 0.65,
                        pupilScale: 1.0,
                        blendMode: "lerp"
                    }
                },
                happy: {
                    priority: 50,
                    minConfidence: 0.6,
                    minDuration: 500,
                    parameters: {
                        upperEyelid: 0.6,
                        lowerEyelid: 0.85,
                        blendMode: "lerp"
                    }
                },
                sad: {
                    priority: 50,
                    minConfidence: 0.6,
                    minDuration: 500,
                    parameters: {
                        upperEyelid: 0.15,
                        lowerEyelid: 0.45,
                        blendMode: "lerp"
                    }
                },
                angry: {
                    priority: 50,
                    minConfidence: 0.6,
                    minDuration: 500,
                    parameters: {
                        upperEyelid: 0.25,
                        lowerEyelid: 0.7,
                        blendMode: "lerp"
                    }
                },
                surprised: {
                    priority: 50,
                    minConfidence: 0.6,
                    minDuration: 500,
                    parameters: {
                        upperEyelid: 1.0,
                        lowerEyelid: 0.15,
                        blendMode: "lerp"
                    }
                },
                bored: {
                    priority: 50,
                    minConfidence: 1.0,
                    minDuration: 1000,
                    parameters: {
                        upperEyelid: 0.35,
                        lowerEyelid: 0.5,
                        pupilScale: 1.0,
                        blendMode: "lerp"
                    }
                },
                thinking: {
                    priority: 50,
                    minConfidence: 0.0,
                    minDuration: 0,
                    parameters: {
                        pupilScale: 1.4,
                        blendMode: "multiply"
                    }
                },
                focused: {
                    priority: 50,
                    minConfidence: 0.0,
                    minDuration: 0,
                    parameters: {
                        pupilScale: 0.6,
                        blendMode: "multiply"
                    }
                }
            },
            gaze: {
                priority: 30,
                parameters: {
                    blendMode: "override"
                }
            },
            breathing: {
                priority: 20,
                parameters: {
                    blendMode: "add"
                }
            },
            pupil: {
                priority: 40,
                parameters: {
                    blendMode: "multiply"
                }
            }
        },
        blending: {
            defaultMode: "lerp",
            priorityRules: ["blink", "emotion", "pupil", "gaze", "breathing"],
            blendFactors: {
                lerp: 0.3,
                add: 0.1,
                multiply: 1.0,
                override: 1.0
            }
        }
    };
}

