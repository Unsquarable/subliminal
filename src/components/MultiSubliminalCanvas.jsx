import React from 'react';
import { DynamicEyeLogo } from './DynamicEyeLogo';

/**
 * Compute per-person gaze target directly from their own 478 MediaPipe landmarks
 * so secondary eyes in multi-person mode track THEIR OWN person instead of copying person 0.
 */
function extractPersonGaze(landmarks) {
    if (!landmarks || landmarks.length < 474) return { x: 0.5, y: 0.5 };
    const lOuter = landmarks[33], lInner = landmarks[133], lIris = landmarks[468];
    const rOuter = landmarks[263], rInner = landmarks[362], rIris = landmarks[473];
    const lUpper = landmarks[159], lLower = landmarks[145];
    const rUpper = landmarks[386], rLower = landmarks[374];
    if (!lOuter || !lInner || !lIris || !rOuter || !rInner || !rIris) return { x: 0.5, y: 0.5 };

    const lWidth = Math.max(0.01, Math.abs(lInner.x - lOuter.x));
    const rWidth = Math.max(0.01, Math.abs(rOuter.x - rInner.x));
    const relX = (
        ((lIris.x - (lOuter.x + lInner.x) / 2) / lWidth)
        + ((rIris.x - (rOuter.x + rInner.x) / 2) / rWidth)
    ) / 2;

    let relY = 0;
    if (lUpper && lLower && rUpper && rLower) {
        relY = (
            ((lIris.y - (lUpper.y + lLower.y) / 2) / lWidth)
            + ((rIris.y - (rUpper.y + rLower.y) / 2) / rWidth)
        ) / 2;
    }

    return {
        x: Math.max(0, Math.min(1, 0.5 - relX * 3.0)),
        y: Math.max(0, Math.min(1, 0.5 + relY * 3.2))
    };
}

function extractPersonBlink(blendshapes) {
    const cats = blendshapes?.categories;
    if (!cats) return false;
    const left = cats.find((c) => c.categoryName === 'eyeBlinkLeft')?.score || 0;
    const right = cats.find((c) => c.categoryName === 'eyeBlinkRight')?.score || 0;
    return (left + right) / 2 > 0.52;
}

/**
 * MultiSubliminalCanvas
 * 
 * Renders multiple spatial eye instances positioned according to discrete stage slots with:
 * - Guaranteed zero-overlap layout (spacious stage slots & dynamic crowd scaling)
 * - Strict foreground/background Z-Index depth layering (foreground eyes cleanly float on top)
 * - Per-person independent gaze and blink tracking (secondary eyes no longer copy person 0)
 * - Ultra-slow, peaceful transitions (2.5s ease) when spawning or swapping slots
 */
export const MultiSubliminalCanvas = ({
    trackedPeople = [],
    isCameraOn = false,
    isTracked = false,
    animationState = null,
    scale = 3
}) => {
    if (!isCameraOn || trackedPeople.length === 0) {
        return null;
    }

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
            {trackedPeople.map((person) => {
                const leftPercent = (person.slotX !== undefined ? person.slotX : 0.5) * 100;
                const topPercent = (person.slotY !== undefined ? person.slotY : 0.5) * 100;

                const isForeground = person.isForeground;
                const depthRank = person.depthRank || 0;
                const finalScale = person.scale !== undefined ? person.scale : 1.0;

                const zIndex = 50 - depthRank * 10;
                const depthOpacity = isForeground ? 1.0 : Math.max(0.75, 0.88 - depthRank * 0.06);
                const finalOpacity = (person.opacity !== undefined ? person.opacity : 1.0) * depthOpacity;

                const filterStyle = isForeground
                    ? `drop-shadow(0 12px 32px ${person.palette?.glow || 'rgba(168, 85, 247, 0.45)'})`
                    : 'drop-shadow(0 4px 16px rgba(0, 0, 0, 0.4))';

                // Main user uses the full orchestrated animationState + signalStore;
                // secondary users get their own independent gaze & blink state.
                const personGaze = person.isMainUser ? null : extractPersonGaze(person.landmarks);
                const personAnimState = person.isMainUser
                    ? animationState
                    : {
                        parameters: {
                            isBlinking: extractPersonBlink(person.blendshapes),
                            emotion: 'neutral',
                            emotionConfidence: 0,
                            emotionActive: false
                        }
                    };

                return (
                    <div
                        key={person.id}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center will-change-transform"
                        style={{
                            left: `${leftPercent}%`,
                            top: `${topPercent}%`,
                            zIndex,
                            opacity: finalOpacity,
                            transition: 'left 2.5s cubic-bezier(0.25, 1, 0.35, 1), top 2.5s cubic-bezier(0.25, 1, 0.35, 1), transform 2.5s cubic-bezier(0.25, 1, 0.35, 1), opacity 2.5s cubic-bezier(0.25, 1, 0.35, 1), filter 2.5s cubic-bezier(0.25, 1, 0.35, 1)',
                            filter: filterStyle
                        }}
                    >
                        <div
                            style={{
                                transform: `scale(${finalScale * 1.35})`,
                                transition: 'transform 2.5s cubic-bezier(0.25, 1, 0.35, 1)'
                            }}
                        >
                            <DynamicEyeLogo
                                id={person.id}
                                isFocused={isCameraOn}
                                size={200}
                                isOpen={isCameraOn && isTracked}
                                isCameraOn={isCameraOn}
                                palette={person.palette}
                                animationState={personAnimState}
                                mirrorSignals={person.isMainUser}
                                gazeTarget={personGaze}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
