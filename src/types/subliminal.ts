export type Mood = 'neutral' | 'happy' | 'tired' | 'stressed';

export type DynamicEyeProps = {
  size?: number;
  isOpen?: boolean;
  isFocused?: boolean;
  isBlinking?: boolean;
  gazeX?: number;
  gazeY?: number;
  mood?: Mood;
};

export type SubliminalContext = {
  isCameraOn: boolean;
  toggleCamera: () => void;
  gazeX: number;
  gazeY: number;
  isBlinking: boolean;
  mood: Mood;
};


