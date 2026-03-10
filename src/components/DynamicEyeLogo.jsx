import React from 'react';
import { debugLog } from '../utils/debug';
import { signalStore } from '../orchestration/SignalStore.js';

export const DynamicEyeLogo = ({
    isFocused,
    isOpen = true,
    size = 64,
    isCameraOn = false,      // triggers wake-up animation on camera start
    animationState = null    // Discrete animation state from synthesizer
}) => {
    // Extract discrete states from animationState
    const params = animationState?.parameters || {};
    const isBlinking = params.isBlinking || false;
    const currentEmotion = params.emotion || 'neutral';
    const emotionConfidence = params.emotionConfidence || 0;
    const emotionActive = params.emotionActive || false;

    // Meaning animation state (discrete)
    const [meaningBlinkState, setMeaningBlinkState] = React.useState({ isBlinking: false, count: 0, targetCount: 0 });
    const [readingGaze, setReadingGaze] = React.useState({ x: 0.5, y: 0.5, active: false });
    const meaningBlinkTimerRef = React.useRef(null);
    const readingAnimationRef = React.useRef(null); // Ref for reading animation frame
    const isAnimatingRef = React.useRef(false); // Prevent effect from re-running during animation

    // --- CONTINUOUS SIGNAL PERFORMANCE ENHANCEMENT ---
    // Create a ref for the latest discrete state to pass into the fast requestAnimationFrame loop
    const effectiveIsBlinking = meaningBlinkState.isBlinking || isBlinking;

    const discreteStateRef = React.useRef({
        isFocused,
        isOpen,
        effectiveIsBlinking,
        currentEmotion,
        emotionConfidence,
        emotionActive,
        readingGaze,
        isDisengaged: currentEmotion === 'disengaged' && emotionActive
    });

    React.useEffect(() => {
        discreteStateRef.current = {
            isFocused,
            isOpen,
            effectiveIsBlinking,
            currentEmotion,
            emotionConfidence,
            emotionActive,
            readingGaze,
            isDisengaged: currentEmotion === 'disengaged' && emotionActive
        };
    });

    // SVG Element Refs for imperative continuous animation (bypassing React re-renders)
    const outerEyeRef = React.useRef(null);
    const whiteEyeRef = React.useRef(null);
    const irisRef = React.useRef(null);
    const pupilRef = React.useRef(null);
    const lightRef = React.useRef(null);
    const closedLineRef = React.useRef(null);
    const clipEllipseRef = React.useRef(null); // The clip path must match whiteEye
    const sleepZsRef = React.useRef(null);     // <g> group for floating Z particles

    // Sleep animation particle state (mutable, never triggers React renders)
    const sleepStateRef = React.useRef({
        particles: [],   // { el, x, y, opacity, scale, speed }
        lastSpawnTime: 0,
        spawnInterval: 2200, // ms between Zs
    });

    // Physics state for smooth interpolation across frames
    const physicsStateRef = React.useRef({
        currentHeight: 5, // Starts closed
        animatedPupilScale: 1.0,
        wanderTarget: { x: 0.5, y: 0.5 },
        lastWanderTime: 0
    });

    // Wake-up animation state (runs inside the rAF loop, no React re-renders)
    const wakeUpRef = React.useRef({ active: false, startTime: 0, duration: 1800 });
    const prevCameraOnRef = React.useRef(isCameraOn);

    React.useEffect(() => {
        const wasOn = prevCameraOnRef.current;
        prevCameraOnRef.current = isCameraOn;
        if (!wasOn && isCameraOn) {
            // Camera just turned on — start wake-up
            wakeUpRef.current = { active: true, startTime: performance.now(), duration: 1800 };
            // Reset physics so we always animate from fully closed
            physicsStateRef.current.currentHeight = 5;
        }
    }, [isCameraOn]);

    // Handle meaning animations (Layer 3 - head gesture responses)
    React.useEffect(() => {
        if (!animationState?.parameters) return;

        const p = animationState.parameters;
        const meaningAction = p.meaningAction;
        const meaningActive = p.meaningActive;
        const meaningPhase = p.meaningPhase;

        // If already animating, don't restart
        if (isAnimatingRef.current) {
            return;
        }

        if (!meaningActive || !meaningAction || meaningPhase === 'end') {
            if (!isAnimatingRef.current) {
                if (meaningBlinkTimerRef.current) {
                    clearTimeout(meaningBlinkTimerRef.current);
                    meaningBlinkTimerRef.current = null;
                }
                setMeaningBlinkState({ isBlinking: false, count: 0, targetCount: 0 });
            }
            return;
        }

        // Handle different meaning actions
        if (meaningAction === 'blink' || meaningAction === 'quickBlink' || meaningAction === 'slowBlink') {
            const blinkCount = p.blinkCount || 1;
            const blinkDuration = p.blinkDuration || 800;
            const blinkInterval = p.blinkInterval || 300;

            isAnimatingRef.current = true;
            let currentCount = 0;

            const performBlink = () => {
                if (currentCount < blinkCount) {
                    setMeaningBlinkState({ isBlinking: true, count: currentCount + 1, targetCount: blinkCount });
                    currentCount++;

                    meaningBlinkTimerRef.current = setTimeout(() => {
                        setMeaningBlinkState(prev => ({ ...prev, isBlinking: false }));
                        if (currentCount < blinkCount) {
                            meaningBlinkTimerRef.current = setTimeout(performBlink, blinkInterval);
                        } else {
                            meaningBlinkTimerRef.current = null;
                            isAnimatingRef.current = false;
                        }
                    }, blinkDuration);
                }
            };
            performBlink();

        } else if (meaningAction === 'doubleBlink') {
            const blinkDuration = p.blinkDuration || 400;
            const blinkInterval = p.blinkInterval || 400;
            isAnimatingRef.current = true;

            setMeaningBlinkState({ isBlinking: true, count: 1, targetCount: 2 });
            meaningBlinkTimerRef.current = setTimeout(() => {
                setMeaningBlinkState({ isBlinking: false, count: 1, targetCount: 2 });
                meaningBlinkTimerRef.current = setTimeout(() => {
                    setMeaningBlinkState({ isBlinking: true, count: 2, targetCount: 2 });
                    meaningBlinkTimerRef.current = setTimeout(() => {
                        setMeaningBlinkState({ isBlinking: false, count: 2, targetCount: 2 });
                        meaningBlinkTimerRef.current = null;
                        isAnimatingRef.current = false;
                    }, blinkDuration);
                }, blinkInterval);
            }, blinkDuration);

        } else if (meaningAction === 'reading') {
            const duration = 5000;
            const speed = p.speed || 2500;
            isAnimatingRef.current = true;

            let startTime = Date.now();
            let currentLine = 0;

            const animateReading = () => {
                const elapsed = Date.now() - startTime;
                if (elapsed >= duration) {
                    isAnimatingRef.current = false;
                    setReadingGaze({ x: 0.5, y: 0.5, active: false });
                    readingAnimationRef.current = null;
                    return;
                }

                const lineProgress = (elapsed % speed) / speed;
                const x = 0.8 - lineProgress * 0.6;
                const baseY = 0.7 + (currentLine % 3) * 0.05;

                setReadingGaze({ x, y: baseY, active: true });

                if (lineProgress < 0.02 && elapsed > speed * 0.5) {
                    const calculatedLine = Math.floor(elapsed / speed);
                    if (calculatedLine > currentLine) {
                        currentLine = calculatedLine;
                    }
                }
                readingAnimationRef.current = requestAnimationFrame(animateReading);
            };
            readingAnimationRef.current = requestAnimationFrame(animateReading);
        }

        return () => {
            if (!isAnimatingRef.current) {
                if (meaningBlinkTimerRef.current) {
                    clearTimeout(meaningBlinkTimerRef.current);
                    meaningBlinkTimerRef.current = null;
                }
                if (readingAnimationRef.current) {
                    cancelAnimationFrame(readingAnimationRef.current);
                    readingAnimationRef.current = null;
                    setReadingGaze({ x: 0.5, y: 0.5, active: false });
                }
            }
        };
    }, [animationState?.parameters?.meaningActive, animationState?.parameters?.meaningAction, animationState?.parameters?.meaning, animationState?.parameters?.meaningPhase]);

    // THE HIGH-PERFORMANCE ANIMATION LOOP
    // Bypasses React and runs natively at 60fps against the browser using SignalStore
    React.useEffect(() => {
        let animationFrameId;
        const emotionMap = {
            neutral: { upper: 0.65, lower: 0.65, pupilScale: 1.0 },
            happy: { upper: 0.6, lower: 0.85 },
            sad: { upper: 0.15, lower: 0.45 },
            angry: { upper: 0.25, lower: 0.7 },
            surprised: { upper: 1.0, lower: 0.15 },
            thinking: { upper: 0.5, lower: 0.5, pupilScale: 1.4 },
            focused: { upper: 0.5, lower: 0.5, pupilScale: 0.6 },
            disengaged: { upper: 0.35, lower: 0.5, pupilScale: 1.0 }
        };

        const minHeight = 15;
        const maxHeight = 45;
        const defaultClosedHeight = 5;

        const animateLoop = (time) => {
            const state = discreteStateRef.current;
            const signals = signalStore.getAll();
            const physics = physicsStateRef.current;

            // Handle wandering target natively in the loop
            if (state.isDisengaged && (time - physics.lastWanderTime > 2000)) {
                physics.wanderTarget = {
                    x: 0.3 + Math.random() * 0.4,
                    y: 0.3 + Math.random() * 0.4
                };
                physics.lastWanderTime = time;
            } else if (!state.isDisengaged) {
                physics.lastWanderTime = 0;
            }

            // Eye state: 0 = closed, 1 = open
            const eyeOpenAmount = (state.isOpen && state.isFocused && !state.effectiveIsBlinking) ? 1 : 0;

            // Calculate effective eyelid positions
            let upperEyelidPos = 0.5;
            let lowerEyelidPos = 0.5;
            const emotionData = emotionMap[state.currentEmotion] || emotionMap.neutral;

            if (state.emotionActive) {
                const neutralData = emotionMap.neutral;
                upperEyelidPos = neutralData.upper + (emotionData.upper - neutralData.upper) * state.emotionConfidence;
                lowerEyelidPos = neutralData.lower + (emotionData.lower - neutralData.lower) * state.emotionConfidence;
            } else if (eyeOpenAmount > 0) {
                // Use natural continuous eyelid openness (from mirroring)
                const safeOpenness = isNaN(signals.eyelidOpenness) ? 0.8 : signals.eyelidOpenness;
                upperEyelidPos = (safeOpenness - 0.2) / 0.8;
                lowerEyelidPos = upperEyelidPos;
            }

            // Clamp positions
            upperEyelidPos = Math.max(0, Math.min(1, upperEyelidPos));
            lowerEyelidPos = Math.max(0, Math.min(1, lowerEyelidPos));

            const avgPosition = (upperEyelidPos + lowerEyelidPos) / 2;
            const eyelidHeight = minHeight + avgPosition * (maxHeight - minHeight);
            // Wake-up: if camera just turned on, animate eyelid open over ~1.8s (ease-out cubic)
            let targetHeight;
            const wakeUp = wakeUpRef.current;
            if (wakeUp.active) {
                const elapsed = performance.now() - wakeUp.startTime;
                const t = Math.min(1, elapsed / wakeUp.duration);
                const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
                targetHeight = defaultClosedHeight + eased * (maxHeight - defaultClosedHeight);
                if (t >= 1) wakeUp.active = false;
            } else {
                targetHeight = eyeOpenAmount > 0 ? eyelidHeight : defaultClosedHeight;
            }

            // Physics Height interpolation
            const isBlinkingMotion = targetHeight < 12 || physics.currentHeight < 12;
            const isMirroring = !state.emotionActive || state.currentEmotion === 'neutral';
            const lerpFactor = wakeUp.active
                ? 1.0  // during wake-up, directly track the animated target (no physics lag)
                : (isBlinkingMotion ? 0.3 : (isMirroring ? 0.15 : 0.01));

            physics.currentHeight += (targetHeight - physics.currentHeight) * lerpFactor;
            const finalEyeHeight = physics.currentHeight;

            // Mathematical calculation of gaze
            let effectiveGazeX = isNaN(signals.gazeX) ? 0.5 : signals.gazeX;
            let effectiveGazeY = isNaN(signals.gazeY) ? 0.5 : signals.gazeY;

            if (state.isDisengaged) {
                effectiveGazeX = physics.wanderTarget.x;
                effectiveGazeY = physics.wanderTarget.y;
            }
            if (state.readingGaze.active) {
                effectiveGazeX = state.readingGaze.x;
                effectiveGazeY = state.readingGaze.y;
            }

            const pupilOffsetX = (effectiveGazeX - 0.5) * 30;
            const pupilOffsetY = (effectiveGazeY - 0.5) * 30;

            const eyeHeightRatio = finalEyeHeight / maxHeight;
            const verticalScale = Math.max(0.3, eyeHeightRatio);

            const maxOffsetX = 12;
            const maxOffsetY = 12 * verticalScale;
            // Native pupil containment bounds based on eye height
            const constrainedX = Math.max(-maxOffsetX, Math.min(maxOffsetX, pupilOffsetX));
            const constrainedY = Math.max(-maxOffsetY, Math.min(maxOffsetY, pupilOffsetY));

            // Pupil Scaling
            let targetScale = emotionData.pupilScale !== undefined ? emotionData.pupilScale : 1.0;
            const safePupilDilation = isNaN(signals.pupilDilation) ? 0.5 : signals.pupilDilation;
            const dilationMultiplier = 0.7 + (safePupilDilation * 0.6);
            targetScale *= dilationMultiplier;

            if (!state.effectiveIsBlinking) {
                physics.animatedPupilScale += (targetScale - physics.animatedPupilScale) * 0.05;
            }
            const currentPupilScale = physics.animatedPupilScale;

            // Breathing / Organic Margin
            const pulseFreq = (signals.breathingRate / 60) * 2 * Math.PI;
            let organicMargin;
            if (signals.breathingPhase !== null && signals.breathingPhase !== undefined) {
                const normalizedSignal = (signals.breathingPhase - 0.5) * 2;
                organicMargin = 8 + normalizedSignal * 0.5;
            } else {
                organicMargin = 8 + Math.sin(time / 1000 * pulseFreq) * 0.5;
            }
            const whiteEyeHeight = Math.max(0, finalEyeHeight - organicMargin);

            // NATIVE DOM MANIPULATIONS! No React overhead here.
            if (outerEyeRef.current) {
                outerEyeRef.current.setAttribute('ry', finalEyeHeight);
            }
            if (whiteEyeRef.current) {
                whiteEyeRef.current.setAttribute('ry', whiteEyeHeight);
                whiteEyeRef.current.setAttribute('opacity', eyeOpenAmount);
            }

            // Critical Clip path must scale identically to keep colored iris inside eye white boundaries
            if (clipEllipseRef.current) {
                clipEllipseRef.current.setAttribute('ry', whiteEyeHeight);
            }

            if (irisRef.current) {
                irisRef.current.setAttribute('cx', 50 + constrainedX);
                irisRef.current.setAttribute('cy', 50 + constrainedY);
                irisRef.current.setAttribute('opacity', eyeOpenAmount);
            }

            if (pupilRef.current) {
                pupilRef.current.setAttribute('cx', 50 + constrainedX);
                pupilRef.current.setAttribute('cy', 50 + constrainedY);

                // Keep the subtle breathing animation natively when not blinking
                let scaleToUse = currentPupilScale;
                if (!state.effectiveIsBlinking) {
                    const subtlePulse = 1.0 + Math.sin(time / 1000 * pulseFreq * 1.5) * 0.03;
                    scaleToUse *= subtlePulse;
                }
                pupilRef.current.setAttribute('r', 8 * scaleToUse);
                pupilRef.current.setAttribute('opacity', eyeOpenAmount);
            }

            if (lightRef.current) {
                lightRef.current.setAttribute('cx', 45 + constrainedX * 0.5);
                lightRef.current.setAttribute('cy', 45 + constrainedY * 0.5);
                lightRef.current.setAttribute('opacity', eyeOpenAmount * 0.9);
            }

            if (closedLineRef.current) {
                const shouldShowLine = !state.isFocused || state.effectiveIsBlinking || !state.isOpen;
                closedLineRef.current.setAttribute('opacity', shouldShowLine ? (1 - eyeOpenAmount) : 0);
            }

            // ---- SLEEPING ANIMATION (only when camera is off / eye fully closed) ----
            const isSleeping = !state.isOpen && !wakeUpRef.current.active;
            if (isSleeping && sleepZsRef.current) {
                const sleep = sleepStateRef.current;

                // 1. Gentle closed-eyelid breathing twitch: outerEye ry oscillates 5..8
                const breathAmt = 5 + Math.abs(Math.sin(time / 4000 * Math.PI)) * 3;
                if (outerEyeRef.current) outerEyeRef.current.setAttribute('ry', breathAmt);

                // 2. Dreamy REM-style pupil drift: iris drifts left-right under the lid
                const remX = 50 + Math.sin(time / 6000 * Math.PI * 2) * 14;
                const remOpacity = 0.18 + Math.abs(Math.sin(time / 8000 * Math.PI)) * 0.12;
                if (irisRef.current) {
                    irisRef.current.setAttribute('cx', remX);
                    irisRef.current.setAttribute('cy', 52);
                    irisRef.current.setAttribute('opacity', remOpacity);
                    irisRef.current.setAttribute('r', '10');
                }
                if (pupilRef.current) {
                    pupilRef.current.setAttribute('cx', remX);
                    pupilRef.current.setAttribute('cy', 52);
                    pupilRef.current.setAttribute('opacity', remOpacity * 0.6);
                }

                // 3. Floating Z particles
                // Spawn a new Z every spawnInterval ms
                if (time - sleep.lastSpawnTime > sleep.spawnInterval) {
                    sleep.lastSpawnTime = time;
                    const ns = 'http://www.w3.org/2000/svg';
                    const el = document.createElementNS(ns, 'text');
                    // Pick a random size tier: small z, medium z, or capital Z
                    const tier = Math.random();
                    const char = tier < 0.4 ? 'z' : (tier < 0.75 ? 'z' : 'Z');
                    const fontSize = tier < 0.4 ? 6 : (tier < 0.75 ? 9 : 13);
                    const startX = 52 + (Math.random() - 0.5) * 20;
                    const startY = 44;
                    el.textContent = char;
                    el.setAttribute('x', startX);
                    el.setAttribute('y', startY);
                    el.setAttribute('font-size', fontSize);
                    el.setAttribute('font-family', 'serif');
                    el.setAttribute('font-weight', 'bold');
                    el.setAttribute('fill', '#a855f7');
                    el.setAttribute('opacity', '0');
                    el.setAttribute('text-anchor', 'middle');
                    sleepZsRef.current.appendChild(el);
                    sleep.particles.push({ el, x: startX, y: startY, opacity: 0, speed: 0.008 + Math.random() * 0.006, life: 0 });
                }

                // Animate existing particles
                sleep.particles = sleep.particles.filter(p => {
                    p.life = Math.min(1, p.life + 0.007);
                    // Fade in for first 20%, full for 60%, fade out for last 20%
                    if (p.life < 0.2) p.opacity = p.life / 0.2 * 0.85;
                    else if (p.life < 0.8) p.opacity = 0.85;
                    else p.opacity = (1 - (p.life - 0.8) / 0.2) * 0.85;
                    // Drift upward and slightly right (dreamy float)
                    p.y -= 0.12;
                    p.x += Math.sin(p.life * Math.PI * 3) * 0.08;
                    p.el.setAttribute('x', p.x);
                    p.el.setAttribute('y', p.y);
                    p.el.setAttribute('opacity', p.opacity);
                    if (p.life >= 1) {
                        p.el.remove();
                        return false; // remove from array
                    }
                    return true;
                });
            } else if (!isSleeping && sleepZsRef.current) {
                // Clear any remaining Zs when waking up
                const sleep = sleepStateRef.current;
                sleep.particles.forEach(p => p.el.remove());
                sleep.particles = [];
                sleep.lastSpawnTime = 0;
            }

            animationFrameId = requestAnimationFrame(animateLoop);
        };

        animationFrameId = requestAnimationFrame(animateLoop);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    // Initial style state
    const defaultWhiteHeight = Math.max(0, 5 - 8);

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            className="transition-all duration-300"
        >
            <defs>
                <radialGradient id="eyeGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="50%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#6366f1" />
                </radialGradient>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <clipPath id="eyeClip">
                    <ellipse
                        ref={clipEllipseRef}
                        cx="50"
                        cy="50"
                        rx="35"
                        ry={defaultWhiteHeight}
                    />
                </clipPath>
            </defs>

            {/* Outer Eye Shape */}
            <ellipse
                ref={outerEyeRef}
                cx="50"
                cy="50"
                rx="45"
                ry="5"
                fill="url(#eyeGradient)"
                filter="url(#glow)"
            />

            {/* White of Eye */}
            <ellipse
                ref={whiteEyeRef}
                cx="50"
                cy="50"
                rx="35"
                ry={defaultWhiteHeight}
                fill="white"
                opacity="0"
                style={{ transition: 'opacity 0.15s ease-in-out' }}
            />

            {/* Iris */}
            <circle
                ref={irisRef}
                cx="50"
                cy="50"
                r="15"
                fill="#7c3aed"
                opacity="0"
                clipPath="url(#eyeClip)"
                style={{ transition: 'opacity 0.15s ease-in-out' }}
            />

            {/* Pupil */}
            <circle
                ref={pupilRef}
                cx="50"
                cy="50"
                r="8"
                fill="black"
                opacity="0"
                clipPath="url(#eyeClip)"
                style={{ transition: 'opacity 0.15s ease-in-out' }}
            />

            {/* Light Reflection */}
            <circle
                ref={lightRef}
                cx="45"
                cy="45"
                r="3"
                fill="white"
                opacity="0"
                clipPath="url(#eyeClip)"
                style={{ transition: 'opacity 0.15s ease-in-out' }}
            />

            {/* Closed Eye Line */}
            <line
                ref={closedLineRef}
                x1="10"
                y1="50"
                x2="90"
                y2="50"
                stroke="#7c3aed"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="1"
            />

            {/* Sleeping Z particles (imperatively managed in rAF loop) */}
            <g ref={sleepZsRef} />
        </svg>
    );
};
