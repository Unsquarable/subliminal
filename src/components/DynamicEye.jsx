import React from 'react';
import { DynamicEyeLogo } from './DynamicEyeLogo';

/**
 * Lightweight wrapper around DynamicEyeLogo that exposes the simplified
 * embedding contract for host apps.
 *
 * This component is intentionally DOM-free at module scope so it's safe in SSR.
 */
export const DynamicEye = ({
  size = 64,
  isOpen = true,
  isFocused = true,
  isBlinking = false,
  gazeX = 0.5,
  gazeY = 0.5,
  mood = 'neutral'
}) => {
  // Map the simplified mood prop into the richer emotion API expected by DynamicEyeLogo.
  const emotionMap = {
    neutral: 'neutral',
    happy: 'happy',
    tired: 'sad',
    stressed: 'angry'
  };

  const currentEmotion = emotionMap[mood] ?? 'neutral';

  return (
    <DynamicEyeLogo
      size={size}
      isOpen={isOpen}
      isFocused={isFocused}
      isBlinking={isBlinking}
      gazeX={gazeX}
      gazeY={gazeY}
      currentEmotion={currentEmotion}
      emotionActive={currentEmotion !== 'neutral'}
    />
  );
};


