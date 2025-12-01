/**
 * Layer Configuration
 * Defines which event types belong to each layer
 * Used for dynamic filtering when layers are disabled
 */
export const layerConfig = {
    layer0: {
        name: 'Mirroring',
        description: 'Base layer - eye landmarks, pupil, gaze, breathing',
        // Note: Blinking belongs strictly to Layer 4 (States).
        // Layer 0 consumes blink_state for eyelid openness, but mapping ownership is Layer 4 only.
        eventTypes: ['gaze', 'pupil_dilation', 'breathing']
    },
    layer1: {
        name: 'Emotions',
        description: 'Emotional states (1s+ sustained)',
        eventTypes: ['emotion']
    },
    layer3: {
        name: 'Meaning',
        description: 'Head gesture meanings (yes, no, uncertain)',
        eventTypes: ['meaning']
    },
    layer4: {
        name: 'States',
        description: 'Blinking, engaged, disengaged states',
        eventTypes: ['blink', 'blink_state'] // States include blinking
    }
};

/**
 * Get event types for a layer
 * @param {string} layerId
 * @returns {Array<string>}
 */
export function getEventTypesForLayer(layerId) {
    return layerConfig[layerId]?.eventTypes || [];
}

/**
 * Get all layer IDs
 * @returns {Array<string>}
 */
export function getAllLayerIds() {
    return Object.keys(layerConfig);
}

