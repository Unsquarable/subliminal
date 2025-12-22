/**
 * Debug utilities
 * 
 * Logging is only active in development mode (import.meta.env.DEV)
 */

const isDev = typeof import.meta !== 'undefined' && import.meta.env?.DEV;

/**
 * Log only in development mode
 * @param {string} prefix - Component/module prefix
 * @param  {...any} args - Log arguments
 */
export const debugLog = (prefix, ...args) => {
    if (isDev) {
        console.log(`[${prefix}]`, ...args);
    }
};

/**
 * Warn only in development mode
 * @param {string} prefix - Component/module prefix
 * @param  {...any} args - Log arguments
 */
export const debugWarn = (prefix, ...args) => {
    if (isDev) {
        console.warn(`[${prefix}]`, ...args);
    }
};

/**
 * Error logging (always active - errors should be visible)
 * @param {string} prefix - Component/module prefix
 * @param  {...any} args - Log arguments
 */
export const debugError = (prefix, ...args) => {
    console.error(`[${prefix}]`, ...args);
};

