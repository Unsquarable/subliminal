/**
 * @typedef {Object} SynthesizedEvent
 * @property {Array<AnalyzerEvent>} events - Combined events in time window
 * @property {number} timestamp - Timestamp of synthesis
 * @property {Object} context - Additional context (e.g., video element, canvas)
 */

/**
 * @typedef {Object} OrchestratorConfig
 * @property {number} timeWindow - Time window in ms for event buffering (default: 150)
 * @property {Array<string>} priorityOrder - Priority order for event types
 * @property {boolean} enableBlending - Whether to blend concurrent animations
 */

