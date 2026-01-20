import React from 'react';

export const DynamicEyeLogo = ({
    isFocused,
    isBlinking = false,
    gazeX = 0.5,
    gazeY = 0.5,
    eyelidOpenness = 0.8,
    size = 64,
    isOpen = true,
    currentEmotion = 'neutral',
    emotionConfidence = 0,
    emotionActive = false,
    breathingRate = 15, // Default breathing rate (BPM)
    breathingPhase = null, // 0-1, current phase in breathing cycle (null = use free-running)
    pupilDilation = 0.5, // 0-1, real-time pupil dilation ratio (0.5 = baseline)
    animationState = null // New: Optional animation state from synthesizer
}) => {
    // Meaning animation state
    const [meaningBlinkState, setMeaningBlinkState] = React.useState({ isBlinking: false, count: 0, targetCount: 0 });
    const [readingGaze, setReadingGaze] = React.useState({ x: 0.5, y: 0.5, active: false });
    const meaningBlinkTimerRef = React.useRef(null);
    const readingAnimationRef = React.useRef(null); // Ref for reading animation frame
    const isAnimatingRef = React.useRef(false); // Prevent effect from re-running during animation

    // If animationState is provided, use it to override individual props
    if (animationState && animationState.parameters) {
        const params = animationState.parameters;
        isBlinking = params.isBlinking !== undefined ? params.isBlinking : isBlinking;
        gazeX = params.gazeX !== undefined ? params.gazeX : gazeX;
        gazeY = params.gazeY !== undefined ? params.gazeY : gazeY;
        eyelidOpenness = params.eyelidOpenness !== undefined ? params.eyelidOpenness : eyelidOpenness;
        currentEmotion = params.emotion !== undefined ? params.emotion : currentEmotion;
        emotionConfidence = params.emotionConfidence !== undefined ? params.emotionConfidence : emotionConfidence;
        emotionActive = params.emotionActive !== undefined ? params.emotionActive : emotionActive;
        breathingPhase = params.breathingPhase !== undefined ? params.breathingPhase : breathingPhase;
        // Note: pupilDilation is derived from pupilScale in animationState
    }

    // Handle meaning animations (Layer 3 - head gesture responses)
    React.useEffect(() => {
        if (!animationState?.parameters) return;

        const params = animationState.parameters;
        const meaningAction = params.meaningAction;
        const meaningActive = params.meaningActive;

        console.log('[DynamicEyeLogo] Meaning animation effect:', {
            meaningActive,
            meaningAction,
            meaning: params.meaning,
            hasParams: !!params,
            isAnimating: isAnimatingRef.current
        });

        // If already animating, don't restart (prevents re-running during animation)
        if (isAnimatingRef.current) {
            console.log('[DynamicEyeLogo] Animation already in progress, skipping');
            return;
        }

        if (!meaningActive || !meaningAction) {
            // Clear any ongoing meaning animation only if not currently animating
            if (!isAnimatingRef.current) {
                if (meaningBlinkTimerRef.current) {
                    clearTimeout(meaningBlinkTimerRef.current);
                    meaningBlinkTimerRef.current = null;
                }
                setMeaningBlinkState({ isBlinking: false, count: 0, targetCount: 0 });
            }
            return;
        }

        console.log('[DynamicEyeLogo] Starting meaning animation:', {
            action: meaningAction,
            blinkCount: params.blinkCount,
            blinkDuration: params.blinkDuration
        });

        // Handle different meaning actions
        if (meaningAction === 'blink' || meaningAction === 'quickBlink' || meaningAction === 'slowBlink') {
            const blinkCount = params.blinkCount || 1;
            const blinkDuration = params.blinkDuration || 800;
            const blinkInterval = params.blinkInterval || 300;

            // Mark as animating
            isAnimatingRef.current = true;

            // Start blink sequence
            let currentCount = 0;
            const performBlink = () => {
                if (currentCount < blinkCount) {
                    console.log('[DynamicEyeLogo] Performing blink:', { currentCount: currentCount + 1, blinkDuration });
                    setMeaningBlinkState({ isBlinking: true, count: currentCount + 1, targetCount: blinkCount });
                    currentCount++;

                    // End blink after duration
                    meaningBlinkTimerRef.current = setTimeout(() => {
                        setMeaningBlinkState(prev => ({ ...prev, isBlinking: false }));

                        // If more blinks needed, schedule next one
                        if (currentCount < blinkCount) {
                            meaningBlinkTimerRef.current = setTimeout(performBlink, blinkInterval);
                        } else {
                            // All blinks complete
                            console.log('[DynamicEyeLogo] Blink sequence complete');
                            meaningBlinkTimerRef.current = null;
                            isAnimatingRef.current = false;
                        }
                    }, blinkDuration);
                }
            };

            performBlink();
        } else if (meaningAction === 'doubleBlink') {
            // Double blink: two rapid blinks
            const blinkDuration = params.blinkDuration || 400;
            const blinkInterval = params.blinkInterval || 400;

            // Mark as animating
            isAnimatingRef.current = true;

            console.log('[DynamicEyeLogo] Starting double blink:', { blinkDuration, blinkInterval });

            // First blink
            setMeaningBlinkState({ isBlinking: true, count: 1, targetCount: 2 });
            meaningBlinkTimerRef.current = setTimeout(() => {
                // End first blink
                setMeaningBlinkState({ isBlinking: false, count: 1, targetCount: 2 });
                console.log('[DynamicEyeLogo] First blink complete, waiting for interval');

                // Wait for interval, then start second blink
                meaningBlinkTimerRef.current = setTimeout(() => {
                    console.log('[DynamicEyeLogo] Starting second blink');
                    setMeaningBlinkState({ isBlinking: true, count: 2, targetCount: 2 });

                    // End second blink
                    meaningBlinkTimerRef.current = setTimeout(() => {
                        setMeaningBlinkState({ isBlinking: false, count: 2, targetCount: 2 });
                        console.log('[DynamicEyeLogo] Double blink complete');
                        meaningBlinkTimerRef.current = null;
                        isAnimatingRef.current = false;
                    }, blinkDuration);
                }, blinkInterval);
            }, blinkDuration);
            console.log('[DynamicEyeLogo] Eye roll:', {
                pupilOffsetX: params.pupilOffsetX,
                pupilOffsetY: params.pupilOffsetY
            });
        } else if (meaningAction === 'reading') {
            // Reading animation: scan lines left to right
            // Conflict avoidance: Lock animation for 5 seconds as requested
            const duration = 5000;
            const speed = params.speed || 2500; // Slower scan (2.5s per line)

            // Mark as animating
            isAnimatingRef.current = true;
            console.log('[DynamicEyeLogo] Starting reading animation (5s lock):', { speed, duration });

            let startTime = Date.now();
            let currentLine = 0;

            const animateReading = () => {
                const elapsed = Date.now() - startTime;

                // Stop after duration
                if (elapsed >= duration) {
                    console.log('[DynamicEyeLogo] Reading complete (duration)');
                    isAnimatingRef.current = false;
                    setReadingGaze({ x: 0.5, y: 0.5, active: false });
                    readingAnimationRef.current = null;
                    return;
                }

                const lineProgress = (elapsed % speed) / speed;

                // Scan RIGHT to LEFT (0.8 to 0.2) as requested
                // "bottom right to bottom left"
                const x = 0.8 - lineProgress * 0.6;

                // Debug: Log every ~100ms
                // if (Math.floor(elapsed / 100) % 5 === 0) {
                //      console.log('[DynamicEyeLogo] Reading x:', x.toFixed(3), 'progress:', lineProgress.toFixed(2));
                // }

                // Calculate Y position based on line number
                // "bottom" implies looking down, so Y > 0.5.
                // Let's range from 0.7 to 0.85
                // We can still use currentLine to shift slightly down for each line
                // but keep it in the "bottom" region.
                const baseY = 0.7 + (currentLine % 3) * 0.05;

                setReadingGaze({ x, y: baseY, active: true });

                // Move to next line logic
                if (lineProgress > 0.98) { // Near end of line (Left side)
                    // Will snap back to Right (0.8) naturally when modulo wraps
                }

                // Increment line counter when wrapping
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
            // Only cleanup if not currently animating (to prevent interrupting active animations)
            if (!isAnimatingRef.current) {
                if (meaningBlinkTimerRef.current) {
                    clearTimeout(meaningBlinkTimerRef.current);
                    meaningBlinkTimerRef.current = null;
                }
                // Also cleanup reading if not validating
                if (readingAnimationRef.current) {
                    cancelAnimationFrame(readingAnimationRef.current);
                    readingAnimationRef.current = null;
                    setReadingGaze({ x: 0.5, y: 0.5, active: false });
                }
            }

        };
    }, [animationState?.parameters?.meaningActive, animationState?.parameters?.meaningAction, animationState?.parameters?.meaning]);

    // Apply meaning blink state to isBlinking (must be after state is set)
    const effectiveIsBlinking = meaningBlinkState.isBlinking || isBlinking;
    // Eye state: 0 = closed, 1 = open
    // Use effectiveIsBlinking which includes meaning animations
    const eyeOpenAmount = (isOpen && isFocused && !effectiveIsBlinking) ? 1 : 0;

    // Emotion-to-eyelid mapping (upper and lower positions: 0-1 range)
    // Enhanced ranges for more dramatic expressions
    const emotionMap = {
        neutral: { upper: 0.65, lower: 0.65, pupilScale: 1.0 },
        happy: { upper: 0.6, lower: 0.85 },     // Much more squinted (joyful eyes)
        sad: { upper: 0.15, lower: 0.45 },      // Very droopy (heavy, tired)
        angry: { upper: 0.25, lower: 0.7 },     // Very narrow (intense glare)
        surprised: { upper: 1.0, lower: 0.15 }, // Maximum wide (shocked)
        thinking: { upper: 0.5, lower: 0.5, pupilScale: 1.4 },  // Enlarged pupils (cognitive load)
        focused: { upper: 0.5, lower: 0.5, pupilScale: 0.6 },   // Shrunken pupils (intense focus)
        disengaged: { upper: 0.35, lower: 0.5, pupilScale: 1.0 }     // Half-closed, disengaged
    };

    // Calculate effective eyelid positions and pupil scale
    let upperEyelidPos = 0.5;
    let lowerEyelidPos = 0.5;
    let pupilScale = 1.0;

    // Calculate pupil scale FIRST - for thinking/focused, always apply regardless of emotionActive
    // This prevents flickering when emotionActive toggles  
    const emotionData = emotionMap[currentEmotion] || emotionMap.neutral;
    if (emotionData.pupilScale !== undefined) {
        pupilScale = emotionData.pupilScale;
    }

    // Modulate pupil scale by real-time dilation
    // pupilDilation: 0.0-1.0 (typical range: 0.3-0.7)
    // Map to scale multiplier: 0.7-1.3 (±30% around baseline)
    // Formula: multiplier = 0.7 + (pupilDilation * 0.6)
    const dilationMultiplier = 0.7 + (pupilDilation * 0.6);
    pupilScale *= dilationMultiplier;

    // Use Web Animations API for smooth pupil scaling (not interrupted by re-renders)
    const pupilRef = React.useRef(null);
    const currentAnimationRef = React.useRef(null);
    const [animatedPupilScale, setAnimatedPupilScale] = React.useState(1.0);

    React.useEffect(() => {
        if (!pupilRef.current) return;

        const targetScale = emotionData.pupilScale !== undefined ? emotionData.pupilScale : 1.0;

        // Only animate if scale actually changed
        if (Math.abs(targetScale - animatedPupilScale) < 0.01) return;

        // Cancel any existing animation
        if (currentAnimationRef.current) {
            currentAnimationRef.current.cancel();
        }

        // Create Web Animation for smooth pupil scaling
        const animation = pupilRef.current.animate(
            [
                { r: `${8 * animatedPupilScale}px` },
                { r: `${8 * targetScale}px` }
            ],
            {
                duration: 5000,
                easing: 'ease-in-out',
                fill: 'forwards'
            }
        );

        currentAnimationRef.current = animation;

        // Update state when animation completes
        animation.onfinish = () => {
            setAnimatedPupilScale(targetScale);
        };

        return () => {
            if (currentAnimationRef.current) {
                currentAnimationRef.current.cancel();
            }
        };
    }, [pupilScale, emotionData.pupilScale, animatedPupilScale]);

    if (emotionActive) {
        // Use emotion-based eyelid positions, blended with confidence
        const neutralData = emotionMap.neutral;

        // Blend between neutral and emotion based on confidence
        upperEyelidPos = neutralData.upper + (emotionData.upper - neutralData.upper) * emotionConfidence;
        lowerEyelidPos = neutralData.lower + (emotionData.lower - neutralData.lower) * emotionConfidence;
    } else if (eyeOpenAmount > 0) {
        // Use natural eyelid openness (from mirroring)
        // Map eyelidOpenness (0.2-1.0) to positions
        upperEyelidPos = (eyelidOpenness - 0.2) / 0.8; // 0.2 → 0, 0.8 → 0.75, 1.0 → 1.0
        lowerEyelidPos = upperEyelidPos; // Symmetric for natural movement
    }

    // Clamp positions
    upperEyelidPos = Math.max(0, Math.min(1, upperEyelidPos));
    lowerEyelidPos = Math.max(0, Math.min(1, lowerEyelidPos));

    // Convert to eye height using both upper and lower positions
    // Upper controls top of ellipse, lower controls bottom
    // Average determines the overall ry, difference could create asymmetry
    const avgPosition = (upperEyelidPos + lowerEyelidPos) / 2;

    const defaultClosedHeight = 5;
    const minHeight = 15;
    const maxHeight = 45;

    const eyelidHeight = minHeight + avgPosition * (maxHeight - minHeight);
    const targetHeight = eyeOpenAmount > 0 ? eyelidHeight : defaultClosedHeight;

    // Smooth height logic for organic movement and physics
    const currentHeightRef = React.useRef(defaultClosedHeight);

    // Adaptive lerp: fast for blinks, fast for mirroring (Layer 0), slow for emotions
    const isBlinkingMotion = targetHeight < 12 || currentHeightRef.current < 12;
    // Check if this is mirroring (no emotion active) vs emotion-driven change
    const isMirroring = !emotionActive || currentEmotion === 'neutral';
    // Fast for blinks (0.3), fast for mirroring/Layer 0 (0.15), slower for emotions (0.01)
    // Layer 0 mirroring should be responsive for natural eyelid movement
    const lerpFactor = isBlinkingMotion ? 0.3 : (isMirroring ? 0.15 : 0.01);

    currentHeightRef.current += (targetHeight - currentHeightRef.current) * lerpFactor;
    const finalEyeHeight = currentHeightRef.current;

    // Wandering gaze for disengaged state
    const [wanderTarget, setWanderTarget] = React.useState({ x: 0.5, y: 0.5 });
    const wanderTimerRef = React.useRef(null);

    React.useEffect(() => {
        if (currentEmotion === 'disengaged' && emotionActive) {
            // Start wandering - create new random target every 2 seconds
            const wander = () => {
                setWanderTarget({
                    x: 0.3 + Math.random() * 0.4, // Random between 0.3-0.7
                    y: 0.3 + Math.random() * 0.4
                });
            };

            // Set initial target
            wander();
            // Update target every 2 seconds
            wanderTimerRef.current = setInterval(wander, 2000);

            return () => {
                if (wanderTimerRef.current) {
                    clearInterval(wanderTimerRef.current);
                }
            };
        } else {
            // Clear wandering when not disengaged
            if (wanderTimerRef.current) {
                clearInterval(wanderTimerRef.current);
            }
        }
    }, [currentEmotion, emotionActive]);

    // Calculate pupil position based on gaze or wandering
    const isDisengaged = currentEmotion === 'disengaged' && emotionActive;
    let effectiveGazeX = isDisengaged ? wanderTarget.x : gazeX;
    let effectiveGazeY = isDisengaged ? wanderTarget.y : gazeY;

    // Apply reading override if active
    if (readingGaze.active) {
        effectiveGazeX = readingGaze.x;
        effectiveGazeY = readingGaze.y;
    }

    // gazeX and gazeY are normalized (0-1) coordinates
    // Invert X for proper mirroring (when you look right, eye looks right)
    const pupilOffsetX = (effectiveGazeX - 0.5) * 30; // Increased range
    const pupilOffsetY = (effectiveGazeY - 0.5) * 30;

    // Scale pupil offset based on eye height to keep it contained
    // When eye is narrower (smaller finalEyeHeight), reduce the vertical offset proportionally
    const eyeHeightRatio = finalEyeHeight / maxHeight; // 0-1, where 1 is fully open
    const verticalScale = Math.max(0.3, eyeHeightRatio); // Never scale below 30%

    // Constrain pupil to iris bounds, scaled by eye size
    const maxOffsetX = 12;
    const maxOffsetY = 12 * verticalScale; // Scale Y offset with eye height
    const constrainedX = Math.max(-maxOffsetX, Math.min(maxOffsetX, pupilOffsetX));
    const constrainedY = Math.max(-maxOffsetY, Math.min(maxOffsetY, pupilOffsetY));

    // Scale white of eye proportionally to eyelid to prevent overflow
    // Organic breathing margin
    const time = Date.now() / 1000;

    // Calculate organic margin based on breathing
    let organicMargin;

    if (breathingPhase !== null && breathingPhase !== undefined) {
        // Synchronized to actual breathing signal (0=exhale/min, 1=inhale/max)
        // Map 0-1 to sine-like curve for smooth organic movement
        // Convert to -1 to 1 range centered at 0
        const normalizedSignal = (breathingPhase - 0.5) * 2;
        // Use the signal directly (already smooth from moving average)
        organicMargin = 8 + normalizedSignal * 0.5;
    } else {
        // Fall back to free-running sine at detected/default rate
        const pulseFreq = (breathingRate / 60) * 2 * Math.PI;
        organicMargin = 8 + Math.sin(time * pulseFreq) * 0.5;
    }

    // White eye height (locked to outer, contained)
    const whiteEyeHeight = Math.max(0, finalEyeHeight - organicMargin);

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            className="transition-all duration-300"
        >
            {/* Eye Background - Gradient Purple */}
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
                {/* ClipPath to contain iris and pupil within eye bounds */}
                <clipPath id="eyeClip">
                    <ellipse
                        cx="50"
                        cy="50"
                        rx="35"
                        ry={whiteEyeHeight}
                    />
                </clipPath>
            </defs>

            {/* Outer Eye Shape - animates height when blinking AND mirrors eyelid position */}
            <ellipse
                cx="50"
                cy="50"
                rx="45"
                ry={finalEyeHeight}
                fill="url(#eyeGradient)"
                style={{
                    // transition removed for JS smoothing
                }}
                filter="url(#glow)"
            />

            {/* White of Eye - fades out when blinking, scales with eyelid */}
            {isFocused && (
                <ellipse
                    cx="50"
                    cy="50"
                    rx="35"
                    ry={whiteEyeHeight}
                    fill="white"
                    opacity={eyeOpenAmount}
                    style={{
                        transition: 'opacity 0.15s ease-in-out'
                    }}
                />
            )}

            {/* Iris - Purple, follows gaze */}
            {isFocused && eyeOpenAmount > 0 && (
                <circle
                    cx={50 + constrainedX}
                    cy={50 + constrainedY}
                    r="15"
                    fill="#7c3aed"
                    opacity={eyeOpenAmount}
                    clipPath="url(#eyeClip)"
                    style={{
                        transition: 'opacity 0.15s ease-in-out, r 5s ease-in-out'
                    }}
                />
            )}

            {/* Pupil - Black, follows gaze */}
            {isFocused && eyeOpenAmount > 0 && (
                <circle
                    ref={pupilRef}
                    cx={50 + constrainedX}
                    cy={50 + constrainedY}
                    r={8 * pupilScale}
                    fill="black"
                    opacity={eyeOpenAmount}
                    clipPath="url(#eyeClip)"
                    style={{
                        transition: 'opacity 0.15s ease-in-out'
                    }}
                >
                    {/* Subtle breathing animation when not blinking */}
                    {!isBlinking && (
                        <animate
                            attributeName="r"
                            values="8;8.5;8"
                            dur="3s"
                            repeatCount="indefinite"
                        />
                    )}
                </circle>
            )}

            {/* Light Reflection - follows pupil */}
            {isFocused && eyeOpenAmount > 0 && (
                <circle
                    cx={45 + constrainedX * 0.5}
                    cy={45 + constrainedY * 0.5}
                    r="3"
                    fill="white"
                    opacity={eyeOpenAmount * 0.9}
                    clipPath="url(#eyeClip)"
                    style={{
                        transition: 'opacity 0.15s ease-in-out'
                    }}
                />
            )}

            {/* Closed Eye Line - shows when blinking, unfocused, or closed */}
            {(!isFocused || isBlinking || !isOpen) && (
                <line
                    x1="10"
                    y1="50"
                    x2="90"
                    y2="50"
                    stroke="#7c3aed"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity={1 - eyeOpenAmount}
                    style={{
                        transition: 'ry 5s ease-in-out'
                    }}
                />
            )}
        </svg>
    );
};
