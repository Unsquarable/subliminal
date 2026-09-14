import React from 'react';

const CATEGORY_ICONS = {
    idle: '💤',
    searching: '🔍',
    neutral: '👁️',
    gesture: '✨',
    emotion: '🎭',
    state: '🌙',
    reading: '📖'
};

const CATEGORY_COLORS = {
    idle: 'rgba(255, 255, 255, 0.4)',
    searching: '#38bdf8',
    neutral: '#a855f7',
    gesture: '#22c55e',
    emotion: '#f59e0b',
    state: '#94a3b8',
    reading: '#818cf8'
};

export const PerceptionCaption = ({ perception, scale = 1.0 }) => {
    if (!perception || !perception.text) return null;

    const icon = CATEGORY_ICONS[perception.category] || '👁️';
    const accentColor = CATEGORY_COLORS[perception.category] || '#a855f7';
    // Clamp scale for readable text: 0.75x to 1.35x
    const clampedScale = Math.max(0.75, Math.min(1.35, scale));

    return (
        <div
            className="flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-1000 ease-out pointer-events-none select-none origin-top"
            style={{
                background: 'rgba(15, 10, 30, 0.75)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderColor: `${accentColor}40`,
                boxShadow: `0 8px 32px rgba(0, 0, 0, 0.4), 0 0 16px ${accentColor}25`,
                transform: `scale(${clampedScale})`,
                maxWidth: 'min(480px, 90vw)'
            }}
        >
            <span className="text-base flex-shrink-0">{icon}</span>
            <span
                className="text-xs md:text-sm font-medium tracking-wide truncate"
                style={{ color: '#e2e8f0' }}
            >
                {perception.text}
            </span>
        </div>
    );
};
