import * as React from 'react';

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

export function useSubliminal(): MetricsState;

export function createFaceLandmarker(): Promise<void>;
export function detectFace(video: HTMLVideoElement, startTimeMs: number): any;
