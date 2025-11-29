import React from 'react';

export const EmotionDebugMenu = ({ setManualEmotion }) => {
    return (
        <div
            id="emotion-debug-menu"
            className="fixed top-6 right-6 flex flex-col gap-3 z-50 bg-[var(--bg-secondary)] p-3 rounded-2xl shadow-xl border border-[var(--border)] backdrop-blur-sm bg-opacity-90 w-16"
        >
            {/* Clear/Neutral */}
            <button
                onClick={() => setManualEmotion(null)}
                className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                title="Clear emotion override"
            >
                :-|
            </button>

            {/* Happy */}
            <button
                onClick={() => {
                    setManualEmotion('happy');
                    setTimeout(() => setManualEmotion(null), 5000);
                }}
                className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                title="Happy emotion"
            >
                :)
            </button>

            {/* Sad */}
            <button
                onClick={() => {
                    setManualEmotion('sad');
                    setTimeout(() => setManualEmotion(null), 5000);
                }}
                className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                title="Sad emotion"
            >
                :'(
            </button>

            {/* Angry */}
            <button
                onClick={() => {
                    setManualEmotion('angry');
                    setTimeout(() => setManualEmotion(null), 5000);
                }}
                className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                title="Angry emotion"
            >
                &gt;:(
            </button>

            {/* Surprised */}
            <button
                onClick={() => {
                    setManualEmotion('surprised');
                    setTimeout(() => setManualEmotion(null), 5000);
                }}
                className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                title="Surprised emotion"
            >
                O_O
            </button>

            {/* Thinking - Enlarged Pupils */}
            <button
                onClick={() => {
                    setManualEmotion('thinking');
                    setTimeout(() => setManualEmotion(null), 5000);
                }}
                className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                title="Thinking - enlarged pupils (cognitive load)"
            >
                *_*
            </button>

            {/* Focused - Shrunken Pupils */}
            <button
                onClick={() => {
                    setManualEmotion('focused');
                    setTimeout(() => setManualEmotion(null), 5000);
                }}
                className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                title="Focused - shrunken pupils (intense concentration)"
            >
                •_•
            </button>

            {/* Bored - Wandering Gaze */}
            <button
                onClick={() => {
                    setManualEmotion('bored');
                    setTimeout(() => setManualEmotion(null), 5000);
                }}
                className="p-3 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all active:scale-95 flex items-center justify-center font-mono text-sm"
                title="Bored - eye wanders around"
            >
                -_-
            </button>
        </div>
    );
};
