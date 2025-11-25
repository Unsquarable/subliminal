import React from 'react';

export const DynamicEyeLogo = ({ isFocused, isBlinking = false, gazeX = 0.5, gazeY = 0.5, eyelidOpenness = 0.8, size = 64, isOpen = true }) => {
    // Eye state: 0 = closed, 1 = open
    const eyeOpenAmount = (isOpen && isFocused && !isBlinking) ? 1 : 0;

    // Calculate eye height based on eyelid openness
    // Scale from previous default (35) based on eyelidOpenness
    // Default eyelidOpenness of 0.8 should give us the previous size
    const defaultClosedHeight = 5;
    const defaultOpenHeight = 35; // Previous default size

    // Map eyelidOpenness (0.2-1.0) to eye height
    // At 0.8 (normal), we want defaultOpenHeight (35)
    // At 1.0 (wide), we want slightly larger (40)
    // At 0.2 (squinting), we want smaller (15)
    const normalizedOpenness = (eyelidOpenness - 0.2) / 0.8; // Map 0.2-1.0 to 0-1
    const maxHeight = defaultOpenHeight + 5; // 40 for wide eyes
    const minHeight = 15; // For squinting
    const eyelidHeight = minHeight + normalizedOpenness * (maxHeight - minHeight);
    const finalEyeHeight = eyeOpenAmount > 0 ? eyelidHeight : defaultClosedHeight;

    // Calculate pupil position based on gaze
    // gazeX and gazeY are normalized (0-1) coordinates
    // Invert X for proper mirroring (when you look right, eye looks right)
    const pupilOffsetX = (gazeX - 0.5) * 30; // Increased range
    const pupilOffsetY = (gazeY - 0.5) * 30;

    // Constrain pupil to iris bounds
    const maxOffset = 12; // Increased constraint
    const constrainedX = Math.max(-maxOffset, Math.min(maxOffset, pupilOffsetX));
    const constrainedY = Math.max(-maxOffset, Math.min(maxOffset, pupilOffsetY));

    // Scale white of eye proportionally to eyelid to prevent overflow
    const whiteEyeHeight = Math.min(25, finalEyeHeight * 0.7); // Cap at 25, or 70% of outer eye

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
            </defs>

            {/* Outer Eye Shape - animates height when blinking AND mirrors eyelid position */}
            <ellipse
                cx="50"
                cy="50"
                rx="45"
                ry={finalEyeHeight}
                fill="url(#eyeGradient)"
                style={{
                    transition: 'ry 0.15s ease-in-out'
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
                        transition: 'opacity 0.15s ease-in-out, ry 0.15s ease-in-out'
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
                    style={{
                        transition: 'cx 0.3s ease-out, cy 0.3s ease-out, opacity 0.15s ease-in-out'
                    }}
                />
            )}

            {/* Pupil - Black, follows gaze */}
            {isFocused && eyeOpenAmount > 0 && (
                <circle
                    cx={50 + constrainedX}
                    cy={50 + constrainedY}
                    r="8"
                    fill="black"
                    opacity={eyeOpenAmount}
                    style={{
                        transition: 'cx 0.3s ease-out, cy 0.3s ease-out, opacity 0.15s ease-in-out'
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
                    style={{
                        transition: 'cx 0.3s ease-out, cy 0.3s ease-out, opacity 0.15s ease-in-out'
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
                        transition: 'opacity 0.15s ease-in-out'
                    }}
                />
            )}
        </svg>
    );
};
