import { useState, useEffect, useRef } from 'react';
import { signalStore } from '../orchestration/SignalStore.js';

/**
 * usePerceptionText
 * 
 * Synthesizes real-time, non-verbal perception events into human-readable textual feedback
 * representing what the eye sees and understands.
 * 
 * @param {Object} options
 * @param {Object} options.orchestrator - EventOrchestrator instance
 * @param {Object} options.animationState - Current animation state
 * @param {boolean} options.isCameraOn - Camera active state
 * @param {boolean} options.isTracked - Whether face landmark tracking is active
 * @param {boolean} options.hasFace - Whether a face is detected in frame
 * @param {boolean} options.enabled - Whether textual perception feedback is enabled
 * @returns {{ text: string, category: string, timestamp: number }}
 */
export function usePerceptionText({
    orchestrator,
    animationState,
    isCameraOn,
    isTracked,
    hasFace,
    enabled = true
} = {}) {
    const [perception, setPerception] = useState({
        text: 'Sleeping... Click the eye or camera to wake me up.',
        category: 'idle',
        timestamp: Date.now()
    });

    const lockUntilRef = useRef(0);
    const priorityRef = useRef(0); // 0: idle, 1: continuous/gaze, 2: emotion/state, 3: gesture
    const lastSignalTextRef = useRef('');

    const setFeedback = (text, category, priority = 1, durationMs = 2500) => {
        const now = Date.now();
        if (now < lockUntilRef.current && priority < priorityRef.current) {
            return; // Busy with higher priority perception
        }

        lockUntilRef.current = now + durationMs;
        priorityRef.current = priority;
        setPerception({ text, category, timestamp: now });
    };

    // 1. Camera and tracking connection status
    useEffect(() => {
        if (!enabled) return;

        if (!isCameraOn) {
            setFeedback('Sleeping... Click the eye or camera to wake me up.', 'idle', 0, 1000);
            return;
        }

        if (isCameraOn && !hasFace) {
            setFeedback('Looking for your face in frame...', 'searching', 1, 2000);
            return;
        }
    }, [isCameraOn, hasFace, enabled]);

    // 2. Discrete animation state changes (Emotions, Head Gestures, States)
    useEffect(() => {
        if (!enabled || !isCameraOn || !isTracked) return;

        const params = animationState?.parameters || {};

        // Layer 3: Head Gestures (Highest Priority)
        if (params.meaningActive && params.meaningAction) {
            const action = params.meaningAction;
            if (action === 'nod' || action === 'yes') {
                setFeedback('Nod detected (affirmation)', 'gesture', 3, 3500);
                return;
            }
            if (action === 'shake' || action === 'no') {
                setFeedback('Head shake detected (disagreement)', 'gesture', 3, 3500);
                return;
            }
            if (action === 'tilt' || action === 'wobble' || action === 'maybe') {
                setFeedback('Head tilt detected (curious / pondering)', 'gesture', 3, 3500);
                return;
            }
        }

        // Layer 2: Emotions
        if (params.emotionActive && params.emotion && params.emotion !== 'neutral') {
            const emotion = params.emotion;
            const confidence = Math.round((params.emotionConfidence || 0.8) * 100);

            if (emotion === 'happy' || emotion === 'joy') {
                setFeedback(`Smile / Warm expression detected (${confidence}%)`, 'emotion', 2, 3000);
                return;
            }
            if (emotion === 'surprised' || emotion === 'surprise') {
                setFeedback(`Surprise expression detected (${confidence}%)`, 'emotion', 2, 3000);
                return;
            }
            if (emotion === 'focused' || emotion === 'concentration') {
                setFeedback('Deep concentration & brow focus detected', 'emotion', 2, 3000);
                return;
            }
            if (emotion === 'sad') {
                setFeedback('Somber expression noticed', 'emotion', 2, 3000);
                return;
            }
        }

        // Layer 4: States
        if (params.emotion === 'disengaged' && params.emotionActive) {
            setFeedback('Gaze drifted away... entering resting state', 'state', 2, 2500);
            return;
        }

        if (params.isBlinking) {
            setFeedback('Blink detected', 'state', 1, 1200);
            return;
        }
    }, [animationState, enabled, isCameraOn, isTracked]);

    // 3. Subscribe to orchestrator synthesized stream
    useEffect(() => {
        if (!orchestrator || !enabled || !isCameraOn) return;

        const sub = orchestrator.getSynthesizedStream().subscribe(event => {
            if (!event || !isTracked) return;

            if (event.layer3?.detected) {
                const gesture = event.layer3.gesture || event.layer3.type;
                if (gesture === 'nod' || gesture === 'yes') {
                    setFeedback('Nod detected (affirmation)', 'gesture', 3, 3500);
                } else if (gesture === 'shake' || gesture === 'no') {
                    setFeedback('Head shake detected (disagreement)', 'gesture', 3, 3500);
                } else if (gesture === 'tilt' || gesture === 'wobble' || gesture === 'maybe') {
                    setFeedback('Head tilt detected (curious / pondering)', 'gesture', 3, 3500);
                }
            } else if (event.layer2?.emotion && event.layer2.emotion !== 'neutral') {
                const emotion = event.layer2.emotion;
                const confidence = Math.round((event.layer2.confidence || 0.8) * 100);
                if (emotion === 'happy' || emotion === 'joy') {
                    setFeedback(`Smile / Warm expression detected (${confidence}%)`, 'emotion', 2, 3000);
                } else if (emotion === 'surprised' || emotion === 'surprise') {
                    setFeedback(`Surprise expression detected (${confidence}%)`, 'emotion', 2, 3000);
                }
            } else if (event.layer1?.readingActive) {
                setFeedback('Reading saccades (scanning text left-to-right)', 'reading', 1, 2500);
            }
        });

        return () => sub.unsubscribe();
    }, [orchestrator, enabled, isCameraOn, isTracked]);

    // 4. Continuous Signal Sampling (Real-time Gaze Direction, Pupil, Breathing)
    useEffect(() => {
        if (!enabled || !isCameraOn || !isTracked || !hasFace) return;

        const interval = setInterval(() => {
            const now = Date.now();
            if (now < lockUntilRef.current) return; // Respect higher priority lock

            const signals = signalStore.getAll();
            const { gazeX, gazeY, pupilDilation, breathingRate } = signals;

            let desc = '';
            let cat = 'neutral';

            if (gazeX < 0.35) {
                desc = 'Glance to the left';
                cat = 'neutral';
            } else if (gazeX > 0.65) {
                desc = 'Glance to the right';
                cat = 'neutral';
            } else if (gazeY < 0.35) {
                desc = 'Looking upward';
                cat = 'neutral';
            } else if (gazeY > 0.65) {
                desc = 'Looking downward';
                cat = 'neutral';
            } else if (pupilDilation > 0.75) {
                desc = 'Heightened attention (pupils expanded)';
                cat = 'neutral';
            } else {
                desc = `Attentive • Direct eye contact (Breathing: ~${Math.round(breathingRate || 16)} bpm)`;
                cat = 'neutral';
            }

            if (desc && desc !== lastSignalTextRef.current) {
                lastSignalTextRef.current = desc;
                setPerception({ text: desc, category: cat, timestamp: now });
            }
        }, 600);

        return () => clearInterval(interval);
    }, [enabled, isCameraOn, isTracked, hasFace]);

    return perception;
}
