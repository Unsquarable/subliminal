import React, { useState } from 'react';
import { CardArtwork } from './CardArtwork.jsx';

/**
 * CardTableStage
 *
 * Displays 2 or 3 illustrated Tarot / Storytelling cards spread WIDE across the
 * viewport so left / center / right eye & head angles are distinct and precise.
 *
 * - Exploration phase: lets users scan all cards freely before the dwell bar begins.
 * - Selection phase: resting gaze smoothly fills the bottom shimmer bar over ~3s.
 * - Includes a subtle horizontal gaze-position indicator dot for intuitive feedback.
 */
export const CardTableStage = ({
    cards = [],
    focusedIndex = -1,
    dwellProgress = [],
    focusX = 0.5,
    isExploring = false,
    selectedCard = null,
    accentColor = '#a855f7',
    isChoosing = false,
    onManualSelect
}) => {
    const [failedImages, setFailedImages] = useState({});

    if (!cards || cards.length === 0) return null;

    const visibleCards = selectedCard ? [selectedCard] : cards;
    const isWideSpread = !selectedCard && visibleCards.length >= 2;

    return (
        <div className="w-full max-w-5xl mx-auto mt-3 px-4 md:px-12 flex flex-col items-center">
            {isChoosing && (
                <div className="text-[11px] text-white/55 mb-4 tracking-wide transition-opacity">
                    {isExploring
                        ? 'Take a moment to look across the cards...'
                        : 'Rest your gaze on the card that pulls you in (or click to pick)'}
                </div>
            )}

            <div
                className={`w-full flex items-center ${
                    isWideSpread
                        ? visibleCards.length === 2
                            ? 'justify-around gap-8 md:gap-24'
                            : 'justify-between gap-4 md:gap-12'
                        : 'justify-center'
                }`}
            >
                {visibleCards.map((card, i) => {
                    const originalIdx = selectedCard ? 0 : i;
                    const isFocused = isChoosing && focusedIndex === originalIdx;
                    const progress = isChoosing ? (dwellProgress[originalIdx] || 0) : (selectedCard ? 1 : 0);
                    const imgFailed = Boolean(failedImages[card.id]);

                    return (
                        <button
                            key={card.id}
                            type="button"
                            onClick={() => isChoosing && onManualSelect?.(card)}
                            className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 text-left p-0 bg-transparent shrink-0 ${
                                selectedCard
                                    ? 'w-32 md:w-40 aspect-[2/3] border-white/25 shadow-2xl scale-100 cursor-default'
                                    : isFocused
                                        ? 'w-32 md:w-44 aspect-[2/3] -translate-y-3 scale-[1.06] shadow-2xl cursor-pointer'
                                        : 'w-28 md:w-38 aspect-[2/3] border-white/12 opacity-75 hover:opacity-100 cursor-pointer'
                            }`}
                            style={{
                                borderColor: isFocused || selectedCard ? accentColor : undefined,
                                boxShadow: isFocused
                                    ? `0 18px 44px -8px ${accentColor}66`
                                    : undefined
                            }}
                        >
                            {card.image && !imgFailed ? (
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    onError={() => setFailedImages((prev) => ({ ...prev, [card.id]: true }))}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <CardArtwork cardId={card.id} className="w-full h-full" />
                            )}

                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-3 pt-8 pb-2.5">
                                <div className="text-xs font-semibold text-white tracking-wide leading-tight">
                                    {card.title}
                                </div>
                                {card.subtitle && (
                                    <div className="text-[10px] text-white/65 mt-0.5 leading-tight">
                                        {card.subtitle}
                                    </div>
                                )}
                            </div>

                            {isChoosing && (
                                <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/10">
                                    <div
                                        className="h-full transition-all duration-100"
                                        style={{
                                            width: `${Math.round(progress * 100)}%`,
                                            backgroundColor: accentColor
                                        }}
                                    />
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Subtle horizontal gaze alignment indicator for intuitive precision feedback */}
            {isChoosing && (
                <div className="relative w-full max-w-md h-1 mt-5 rounded-full bg-white/10 overflow-visible">
                    <div
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full shadow-lg transition-all duration-100"
                        style={{
                            left: `${Math.round(Math.max(4, Math.min(96, focusX * 100)))}%`,
                            backgroundColor: accentColor,
                            boxShadow: `0 0 12px ${accentColor}`
                        }}
                    />
                </div>
            )}
        </div>
    );
};
