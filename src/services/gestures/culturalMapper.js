import { debugLog } from '../../utils/debug';
/**
 * CulturalMapper
 * 
 * Disambiguates gesture meanings based on behavioral observation.
 * NO cultural classification based on appearance - only observed patterns.
 * 
 * Privacy-first approach: learns from which gestures the user makes,
 * not from who the user is.
 */

export class CulturalMapper {
    constructor() {
        // Start with NO assumptions - neutral state
        this.observedPatterns = {
            verticalNod: { count: 0 },
            horizontalShake: { count: 0 },
            upwardNod: { count: 0 },
            headWobble: { count: 0 },
            headTilt: { count: 0 }
        };

        this.manualOverride = null; // User can set explicitly if desired
        this.disambiguationMode = 'neutral'; // 'neutral', 'western', 'bulgarian', 'greek', 'southAsian'
    }

    /**
     * Interpret a detected gesture.
     * Returns enriched gesture with meaning(s).
     */
    interpret(gesture) {
        if (!gesture) return null;

        const rawType = gesture.type;

        // Track observation
        if (this.observedPatterns[rawType]) {
            this.observedPatterns[rawType].count++;
        }

        // 1. If user has manually set cultural context, use it
        if (this.manualOverride) {
            return this.applyManualContext(gesture);
        }

        // 2. If gesture is unambiguous, return single meaning
        if (this.isUnambiguous(rawType)) {
            return this.getUnambiguousMeaning(gesture);
        }

        // 3. If gesture is ambiguous, use observed pattern to suggest most likely
        return this.disambiguateFromObservation(gesture);
    }

    /**
     * Check if a gesture has consistent meaning across all cultures
     */
    isUnambiguous(gestureType) {
        const unambiguousGestures = [
            'headTilt',        // "I don't know" - universal
        ];

        return unambiguousGestures.includes(gestureType);
    }

    /**
     * Get meaning for gestures that don't vary by culture
     */
    getUnambiguousMeaning(gesture) {
        const universalMeanings = {
            headTilt: 'uncertain',
        };

        return {
            ...gesture,
            meaning: universalMeanings[gesture.type] || 'unknown',
            ambiguous: false,
            culturalContext: 'universal'
        };
    }

    /**
     * For ambiguous gestures, provide most likely interpretation
     * based on previously observed patterns.
     */
    disambiguateFromObservation(gesture) {
        const type = gesture.type;

        // Infer context from observed patterns
        this.inferContext();

        // Case 1: Vertical Nod (yes in most cultures, no in Bulgarian/Albanian)
        if (type === 'verticalNod') {
            return {
                ...gesture,
                meaning: 'yes',  // Most common interpretation
                alternativeMeaning: 'no', // In Bulgarian context
                confidence: gesture.confidence * 0.9, // Slightly lower due to ambiguity
                ambiguous: true,
                suggestedContext: this.disambiguationMode,
                note: 'Interpretation based on observed patterns. May vary by culture.'
            };
        }

        // Case 2: Horizontal Shake (no in most cultures, yes in Bulgarian)
        if (type === 'horizontalShake') {
            return {
                ...gesture,
                meaning: 'no',  // Most common interpretation
                alternativeMeaning: 'yes', // In Bulgarian context
                confidence: gesture.confidence * 0.9,
                ambiguous: true,
                suggestedContext: this.disambiguationMode,
                note: 'Interpretation based on observed patterns. May vary by culture.'
            };
        }

        // Case 3: Upward Nod (greeting in West, no in Greece/Turkey)
        if (type === 'upwardNod') {
            return {
                ...gesture,
                meaning: 'greeting',  // Western interpretation
                alternativeMeaning: 'no', // Greek/Turkish interpretation
                confidence: gesture.confidence * 0.8,
                ambiguous: true,
                suggestedContext: this.disambiguationMode,
                note: 'Could be casual greeting or "no" depending on cultural context.'
            };
        }

        // Case 4: Head Wobble (unique to South Asia)
        if (type === 'headWobble') {
            // Speed-dependent meaning
            const meaning = gesture.speed === 'fast' ? 'yes' : 'maybe';

            return {
                ...gesture,
                meaning,
                ambiguous: false, // Once wobble is detected, meaning is clear
                culturalContext: 'southAsian',
                note: 'South Asian head wobble detected. Speed indicates yes/maybe.'
            };
        }

        // Default: return as-is with low confidence
        return {
            ...gesture,
            meaning: 'unknown',
            confidence: 0.5,
            ambiguous: true
        };
    }

    /**
     * Infer most likely cultural context from observed patterns
     */
    inferContext() {
        const wobbles = this.observedPatterns.headWobble.count;
        const upwardNods = this.observedPatterns.upwardNod.count;

        // High wobble count = South Asian context
        if (wobbles > 3) {
            this.disambiguationMode = 'southAsian';
            return;
        }

        // High upward nod count = Greek/Turkish context
        if (upwardNods > 5) {
            this.disambiguationMode = 'greek';
            return;
        }

        // Otherwise remain neutral (most common = Western)
        this.disambiguationMode = 'neutral';
    }

    /**
     * Apply user's manual cultural context setting
     */
    applyManualContext(gesture) {
        const contextMappings = {
            western: {
                verticalNod: 'yes',
                horizontalShake: 'no',
                upwardNod: 'greeting',
                headTilt: 'uncertain',
            },
            bulgarian: {
                verticalNod: 'no',      // INVERTED
                horizontalShake: 'yes',  // INVERTED
                upwardNod: 'greeting',
                headTilt: 'uncertain',
            },
            greek: {
                verticalNod: 'yes',
                horizontalShake: 'no',
                upwardNod: 'no',         // Different meaning
                headTilt: 'uncertain',
            },
            southAsian: {
                verticalNod: 'yes',
                horizontalShake: 'no',
                headWobble: gesture.speed === 'fast' ? 'yes' : 'maybe',
                headTilt: 'uncertain',
            },
        };

        const meaning = contextMappings[this.manualOverride]?.[gesture.type];

        return {
            ...gesture,
            meaning: meaning || 'unknown',
            ambiguous: false,
            culturalContext: this.manualOverride
        };
    }

    /**
     * Allow user to explicitly set cultural context
     */
    setManualContext(context) {
        this.manualOverride = context;
        debugLog('CulturalMapper', ` Manual context set to: ${context}`);
    }

    /**
     * Clear manual override and return to behavioral inference
     */
    clearManualContext() {
        this.manualOverride = null;
        debugLog('CulturalMapper', ' Manual context cleared, using behavioral inference');
    }

    /**
     * Get current inferred context based on observations
     */
    getInferredContext() {
        return {
            mode: this.disambiguationMode,
            manual: this.manualOverride,
            observations: {
                verticalNods: this.observedPatterns.verticalNod.count,
                horizontalShakes: this.observedPatterns.horizontalShake.count,
                upwardNods: this.observedPatterns.upwardNod.count,
                wobbles: this.observedPatterns.headWobble.count,
                tilts: this.observedPatterns.headTilt.count,
            }
        };
    }

    /**
     * Reset all observations
     */
    reset() {
        this.observedPatterns = {
            verticalNod: { count: 0 },
            horizontalShake: { count: 0 },
            upwardNod: { count: 0 },
            headWobble: { count: 0 },
            headTilt: { count: 0 }
        };
        this.disambiguationMode = 'neutral';
        debugLog('CulturalMapper', ' Observations reset');
    }
}
