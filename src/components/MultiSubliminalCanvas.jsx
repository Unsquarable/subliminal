import React from 'react';
import { DynamicEyeLogo } from './DynamicEyeLogo';

/**
 * MultiSubliminalCanvas
 * 
 * Renders multiple spatial eye instances positioned according to discrete stage slots with:
 * - Guaranteed zero-overlap layout (spacious stage slots & dynamic crowd scaling)
 * - Strict foreground/background Z-Index depth layering (foreground eyes cleanly float on top)
 * - Ultra-slow, peaceful transitions (2.5s ease) when spawning or swapping slots
 * - Minimal, elegant visual presentation without clutter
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
                // Discrete stage slot coordinate (mirrored & stabilized)
                const leftPercent = (person.slotX !== undefined ? person.slotX : 0.5) * 100;
                const topPercent = (person.slotY !== undefined ? person.slotY : 0.5) * 100;

                // Relative depth scaling: closest person is baseline, background scales gracefully
                const isForeground = person.isForeground;
                const depthRank = person.depthRank || 0;
                const finalScale = person.scale !== undefined ? person.scale : 1.0;

                // Strict Z-index: Foreground eye is strictly on top, background layered beneath
                const zIndex = 50 - depthRank * 10;

                // Subtle atmospheric opacity for background eyes
                const depthOpacity = isForeground ? 1.0 : Math.max(0.75, 0.88 - depthRank * 0.06);
                const finalOpacity = (person.opacity !== undefined ? person.opacity : 1.0) * depthOpacity;

                // Depth shadow: Foreground gets palette glow elevation; background gets soft ambient shadow
                const filterStyle = isForeground
                    ? `drop-shadow(0 12px 32px ${person.palette?.glow || 'rgba(168, 85, 247, 0.45)'})`
                    : 'drop-shadow(0 4px 16px rgba(0, 0, 0, 0.4))';

                return (
                    <div
                        key={person.id}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center will-change-transform"
                        style={{
                            left: `${leftPercent}%`,
                            top: `${topPercent}%`,
                            zIndex,
                            opacity: finalOpacity,
                            // Ultra-slow, serene cinematic transitions (2.5s duration)
                            transition: 'left 2.5s cubic-bezier(0.25, 1, 0.35, 1), top 2.5s cubic-bezier(0.25, 1, 0.35, 1), transform 2.5s cubic-bezier(0.25, 1, 0.35, 1), opacity 2.5s cubic-bezier(0.25, 1, 0.35, 1), filter 2.5s cubic-bezier(0.25, 1, 0.35, 1)',
                            filter: filterStyle
                        }}
                    >
                        {/* Non-overlapping Scaled Eye Container with synchronized 2.5s calm ease */}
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
                                animationState={person.isMainUser ? animationState : null}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
