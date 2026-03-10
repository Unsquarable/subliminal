import { EmotionAnalyzer } from './emotion/EmotionAnalyzer.js';
import { BlinkAnalyzer } from './blink/BlinkAnalyzer.js';
import { GazeAnalyzer } from './gaze/GazeAnalyzer.js';
import { PupilAnalyzer } from './pupil/PupilAnalyzer.js';
import { BreathingAnalyzer } from './breathing/BreathingAnalyzer.js';
import { AttentionAnalyzer } from './attention/AttentionAnalyzer.js';
import { HeadGestureAnalyzer } from './gesture/HeadGestureAnalyzer.js';
import { debugLog } from '../utils/debug';

/**
 * Analyzer Manager
 * Factory and registry for all analyzers
 */
export class AnalyzerManager {
    constructor(options = {}) {
        this.analyzers = new Map();
        this.options = options;
    }

    /**
     * Initialize all analyzers
     * @returns {Promise<void>}
     */
    async initialize() {
        // Create analyzers
        const emotionAnalyzer = new EmotionAnalyzer(this.options.emotion);
        const blinkAnalyzer = new BlinkAnalyzer(this.options.blink);
        const gazeAnalyzer = new GazeAnalyzer(this.options.gaze);
        const pupilAnalyzer = new PupilAnalyzer(this.options.pupil);
        const breathingAnalyzer = new BreathingAnalyzer(this.options.breathing);
        const attentionAnalyzer = new AttentionAnalyzer(this.options.attention);
        const gestureAnalyzer = new HeadGestureAnalyzer(this.options.gesture);

        // Register analyzers
        this.registerAnalyzer(emotionAnalyzer);
        this.registerAnalyzer(blinkAnalyzer);
        this.registerAnalyzer(gazeAnalyzer);
        this.registerAnalyzer(pupilAnalyzer);
        this.registerAnalyzer(breathingAnalyzer);
        this.registerAnalyzer(attentionAnalyzer);
        this.registerAnalyzer(gestureAnalyzer);

        debugLog('AnalyzerManager', ' Initialized all analyzers');
    }

    /**
     * Register an analyzer
     * @param {import('./base/Analyzer.js').Analyzer} analyzer
     */
    registerAnalyzer(analyzer) {
        this.analyzers.set(analyzer.getId(), analyzer);
    }

    /**
     * Get an analyzer by ID
     * @param {string} analyzerId
     * @returns {import('./base/Analyzer.js').Analyzer|null}
     */
    getAnalyzer(analyzerId) {
        return this.analyzers.get(analyzerId) || null;
    }

    /**
     * Get all analyzers
     * @returns {Array<import('./base/Analyzer.js').Analyzer>}
     */
    getAllAnalyzers() {
        return Array.from(this.analyzers.values());
    }

    /**
     * Process face result through all analyzers
     * @param {import('../types/analyzer.js').FaceAnalysisResult} faceResult
     * @param {number} timestamp
     * @param {HTMLVideoElement} [videoElement]
     * @returns {Promise<void>}
     */
    async process(faceResult, timestamp, videoElement = null) {
        const promises = [];

        for (const analyzer of this.analyzers.values()) {
            if (analyzer.isEnabled()) {
                // Special handling for pupil analyzer (needs video element)
                if (analyzer.getId() === 'pupil') {
                    promises.push(analyzer.analyze(faceResult, timestamp, videoElement));
                } else {
                    promises.push(analyzer.analyze(faceResult, timestamp));
                }
            }
        }

        await Promise.allSettled(promises);
    }

    /**
     * Enable/disable an analyzer
     * @param {string} analyzerId
     * @param {boolean} enabled
     */
    setAnalyzerEnabled(analyzerId, enabled) {
        const analyzer = this.analyzers.get(analyzerId);
        if (analyzer) {
            analyzer.setEnabled(enabled);
        }
    }

    /**
     * Reset all analyzers
     */
    reset() {
        for (const analyzer of this.analyzers.values()) {
            analyzer.reset();
        }
    }

    /**
     * Dispose of all analyzers
     */
    dispose() {
        for (const analyzer of this.analyzers.values()) {
            analyzer.dispose();
        }
        this.analyzers.clear();
    }
}

