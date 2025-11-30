// Refactored Metrics Engine - Uses modular analyzers
// This maintains backward compatibility while using the new analyzer system
import { AnalyzerManager } from '../../analyzers/AnalyzerManager.js';
import { EventOrchestrator } from '../../orchestration/EventOrchestrator.js';
import { EventSynthesizer } from '../../orchestration/EventSynthesizer.js';
import { AnimationSynthesizer } from '../../animations/AnimationSynthesizer.js';

/**
 * Refactored Metrics Engine
 * Wraps the new modular analyzer system while maintaining backward compatibility
 */
class MetricsEngineRefactored {
    constructor() {
        // Initialize analyzer system
        this.analyzerManager = new AnalyzerManager();
        this.orchestrator = new EventOrchestrator({
            timeWindow: 150,
            priorityOrder: ['blink', 'emotion', 'gaze', 'breathing', 'pupil']
        });
        this.eventSynthesizer = new EventSynthesizer();
        this.animationSynthesizer = new AnimationSynthesizer();

        // State for backward compatibility
        this.state = {
            attentionScore: 100,
            tirednessScore: 0,
            focusState: 'Initializing...',
            blinkRate: 0,
            heartRate: 0,
            stressLevel: 0,
            leftPupilDilation: 0,
            rightPupilDilation: 0,
            avgPupilDilation: 0,
            gazeX: 0.5,
            gazeY: 0.5,
            rawGazeX: 0.5,
            rawGazeY: 0.5,
            currentEmotion: 'neutral',
            emotionConfidence: 0,
            emotionStartTime: 0,
            isBlinking: false,
            eyelidOpenness: 0.8,
            pupilDilation: 0.5,
            baselinePupilSize: 0.5,
            breathingRate: 15,
            breathingPhase: 0.5
        };

        this.history = {
            ear: [],
            blinks: [],
            gaze: [],
            headPose: [],
            rppgSignal: [],
            pupilSizes: [],
            blinkRatePerMinute: []
        };

        this.listeners = new Set();
        this.initialized = false;
    }

    /**
     * Initialize the engine
     * @returns {Promise<void>}
     */
    async initialize() {
        if (this.initialized) return;

        // Initialize analyzer manager
        await this.analyzerManager.initialize();

        // Register all analyzers with orchestrator
        const analyzers = this.analyzerManager.getAllAnalyzers();
        analyzers.forEach(analyzer => {
            this.orchestrator.registerAnalyzer(analyzer);
        });

        // Start orchestrator
        this.orchestrator.start();

        // Subscribe to synthesized events
        this.orchestrator.getSynthesizedStream().subscribe(synthesizedEvent => {
            const synthesized = this.eventSynthesizer.synthesize(synthesizedEvent);
            const animationState = this.animationSynthesizer.synthesize(synthesized);

            // Update state for backward compatibility
            this.updateStateFromAnimationState(animationState);

            // Emit metrics (backward compatibility)
            this.emit(this.state);
        });

        this.initialized = true;
        console.log('[MetricsEngine] Initialized with modular analyzer system');
    }

    /**
     * Update state from animation state (for backward compatibility)
     * @param {Object} animationState
     */
    updateStateFromAnimationState(animationState) {
        const params = animationState.parameters;

        // Update state
        if (params.gazeX !== undefined) this.state.gazeX = params.gazeX;
        if (params.gazeY !== undefined) this.state.gazeY = params.gazeY;
        if (params.isBlinking !== undefined) this.state.isBlinking = params.isBlinking;
        if (params.eyelidOpenness !== undefined) this.state.eyelidOpenness = params.eyelidOpenness;
        if (params.pupilScale !== undefined) {
            // Convert scale to dilation ratio (approximate)
            this.state.pupilDilation = (params.pupilScale - 0.7) / 0.6; // Inverse of scale mapping
        }
        if (params.emotion !== undefined) this.state.currentEmotion = params.emotion;
        if (params.emotionConfidence !== undefined) this.state.emotionConfidence = params.emotionConfidence;
        if (params.breathingPhase !== undefined) this.state.breathingPhase = params.breathingPhase;

        // Get additional data from analyzers
        const blinkAnalyzer = this.analyzerManager.getAnalyzer('blink');
        if (blinkAnalyzer) {
            this.state.blinkRate = blinkAnalyzer.getBlinkRate();
        }

        const gazeAnalyzer = this.analyzerManager.getAnalyzer('gaze');
        if (gazeAnalyzer) {
            const rawGaze = gazeAnalyzer.getRawGazePosition();
            this.state.rawGazeX = rawGaze.x;
            this.state.rawGazeY = rawGaze.y;
        }

        const attentionAnalyzer = this.analyzerManager.getAnalyzer('attention');
        if (attentionAnalyzer) {
            // Note: Attention analyzer needs aggregated data, would need to be called separately
            // For now, we'll keep the old logic or call it with current state
        }
    }

    /**
     * Process face result (backward compatibility)
     * @param {Object} result
     * @param {number} timestamp
     * @param {CanvasRenderingContext2D} canvasCtx
     * @param {HTMLVideoElement} videoElement
     * @returns {Object}
     */
    process(result, timestamp, canvasCtx, videoElement = null) {
        if (!this.initialized) {
            this.initialize().catch(err => {
                console.error('[MetricsEngine] Failed to initialize:', err);
            });
        }

        // Convert result to face analysis format
        const faceResult = {
            faceLandmarks: result.faceLandmarks || [],
            faceBlendshapes: result.faceBlendshapes || null,
            facialTransformationMatrix: result.facialTransformationMatrix || null
        };

        // Process through analyzer manager
        this.analyzerManager.process(faceResult, timestamp, videoElement).catch(err => {
            console.error('[MetricsEngine] Error processing:', err);
        });

        // Set context for orchestrator
        this.orchestrator.setContext({ canvasCtx, videoElement });

        // Return current state (backward compatibility)
        return {
            ...this.state,
            hasFace: result.faceLandmarks && result.faceLandmarks.length > 0,
            raw: {
                blinkScore: this.state.isBlinking ? 1.0 : 0.0
            }
        };
    }

    /**
     * Event emitter methods (backward compatibility)
     */
    on(callback) {
        this.listeners.add(callback);
        return () => this.listeners.delete(callback);
    }

    off(callback) {
        this.listeners.delete(callback);
    }

    emit(data) {
        this.listeners.forEach(callback => callback(data));
    }

    /**
     * Reset (backward compatibility)
     */
    reset() {
        this.analyzerManager.reset();
        this.state = {
            attentionScore: 100,
            tirednessScore: 0,
            focusState: 'Focused',
            blinkRate: 0,
            heartRate: 0,
            stressLevel: 0,
            leftPupilDilation: 0,
            rightPupilDilation: 0,
            avgPupilDilation: 0,
            gazeX: 0.5,
            gazeY: 0.5,
            rawGazeX: 0.5,
            rawGazeY: 0.5,
            currentEmotion: 'neutral',
            emotionConfidence: 0,
            emotionStartTime: 0,
            isBlinking: false,
            eyelidOpenness: 0.8,
            pupilDilation: 0.5,
            baselinePupilSize: 0.5,
            breathingRate: 15,
            breathingPhase: 0.5
        };
    }

    /**
     * Dispose resources
     */
    dispose() {
        this.orchestrator.dispose();
        this.analyzerManager.dispose();
        this.listeners.clear();
    }
}

// Export singleton instance (backward compatibility)
export const metricsEngine = new MetricsEngineRefactored();

