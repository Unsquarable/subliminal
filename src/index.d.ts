import * as React from 'react';

export type Mood = 'neutral' | 'happy' | 'tired' | 'stressed';

export interface DynamicEyeProps {
    size?: number;
    isOpen?: boolean;
    isFocused?: boolean;
    isBlinking?: boolean;
    gazeX?: number;
    gazeY?: number;
    mood?: Mood;
}

export type SubliminalContext = {
    isCameraOn: boolean;
    toggleCamera: () => void;
    gazeX: number;
    gazeY: number;
    isBlinking: boolean;
    mood: Mood;
};

export interface SubliminalProps {
    /**
     * Whether the camera is currently active.
     * @default false
     */
    isCameraOn?: boolean;

    /**
     * Callback when the camera toggle button is clicked.
     */
    onCameraToggle?: () => void;

    /**
     * Frequency of analysis in frames per second.
     * @default 30
     */
    analysisFrequency?: number;
}

export const Subliminal: React.FC<SubliminalProps>;

export interface DynamicEyeLogoProps {
    isFocused?: boolean;
    isBlinking?: boolean;
    gazeX?: number;
    gazeY?: number;
    eyelidOpenness?: number;
    size?: number;
    isOpen?: boolean;
    currentEmotion?: string;
    emotionConfidence?: number;
    emotionActive?: boolean;
    breathingRate?: number;
    breathingPhase?: number;
    pupilDilation?: number;
}

export const DynamicEyeLogo: React.FC<DynamicEyeLogoProps>;
export const DynamicEye: React.FC<DynamicEyeProps>;

export interface MetricsState {
    attentionScore: number;
    tirednessScore: number;
    focusState: string;
    blinkRate: number;
    heartRate: number;
    stressLevel: number;
    leftPupilDilation: number;
    rightPupilDilation: number;
    avgPupilDilation: number;
    gazeX: number;
    gazeY: number;
    currentEmotion: string;
    emotionConfidence: number;
    hasFace: boolean;
    isBlinking: boolean;
    pupilDilation: number;
    isPupilDilated: boolean;
    isPupilConstricted: boolean;
}

export interface MetricsEngine {
    state: MetricsState;
    on(callback: (metrics: MetricsState) => void): () => void;
    off(callback: (metrics: MetricsState) => void): void;
    reset(): void;
}

export const metricsEngine: MetricsEngine;

export function useSubliminalEngine(): MetricsState;
export function useSubliminal(): SubliminalContext;

export function createFaceLandmarker(): Promise<void>;
export function detectFace(video: HTMLVideoElement, startTimeMs: number): any;
