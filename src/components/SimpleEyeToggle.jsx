import React, { useState } from 'react';
import { DynamicEyeLogo } from './DynamicEyeLogo';

/**
 * Minimal example: DynamicEyeLogo controlled by props, no camera.
 * Useful for testing eye animations without MediaPipe.
 */
export const SimpleEyeToggle = () => {
    const [isBlinking, setIsBlinking] = useState(false);
    const [gazeX, setGazeX] = useState(0.5);
    const [gazeY, setGazeY] = useState(0.5);

    const [emotion, setEmotion] = useState('neutral');
    const [isReading, setIsReading] = useState(false);

    const animationState = isReading ? {
        parameters: {
            meaningActive: true,
            meaningAction: 'reading',
            speed: 3000,
            lineCount: 5
        }
    } : null;

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-[var(--bg-primary)] gap-6">
            <h1 className="text-xl font-bold text-[var(--text-primary)]">Simple Eye (No Camera)</h1>

            <DynamicEyeLogo
                size={200}
                isOpen={true}
                isFocused={true}
                isBlinking={isBlinking}
                gazeX={gazeX}
                gazeY={gazeY}
                currentEmotion={emotion}

                emotionActive={emotion !== 'neutral'}
                animationState={animationState}
            />

            <div className="flex flex-col gap-4 p-4 bg-[var(--bg-secondary)] rounded-lg">
                <button
                    onClick={() => setIsBlinking(!isBlinking)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    {isBlinking ? 'Stop Blink' : 'Blink'}
                </button>

                <button
                    onClick={() => setIsReading(!isReading)}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                    {isReading ? 'Stop Reading' : 'Simulate Reading'}
                </button>

                <div className="flex gap-4">
                    <label className="text-[var(--text-secondary)]">
                        Gaze X: {gazeX.toFixed(2)}
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={gazeX}
                            onChange={(e) => setGazeX(parseFloat(e.target.value))}
                            className="w-32 ml-2"
                        />
                    </label>
                    <label className="text-[var(--text-secondary)]">
                        Gaze Y: {gazeY.toFixed(2)}
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={gazeY}
                            onChange={(e) => setGazeY(parseFloat(e.target.value))}
                            className="w-32 ml-2"
                        />
                    </label>
                </div>

                <select
                    value={emotion}
                    onChange={(e) => setEmotion(e.target.value)}
                    className="px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded"
                >
                    <option value="neutral">Neutral</option>
                    <option value="happy">Happy</option>
                    <option value="sad">Sad</option>
                    <option value="angry">Angry</option>
                    <option value="surprised">Surprised</option>
                </select>
            </div>
        </div>
    );
};

