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

export interface UseSubliminalOptions {
    /**
     * Whether the camera should start on by default.
     * If a value is found in localStorage, that takes precedence.
     * @default true
     */
    initialIsCameraOn?: boolean;

    /**
     * Target analysis frequency in frames per second.
     * @default 30
     */
    analysisFrequency?: number;

    /**
     * Callback invoked whenever the camera on/off state changes.
     */
    onCameraChange?(isOn: boolean): void;
}

export interface UseSubliminalResult {
    /** High-level synthesized metrics used to drive the eye. */
    metrics: {
        isBlinking: boolean;
        gazeX: number;
        gazeY: number;
        eyelidOpenness: number;
        currentEmotion: string;
        emotionConfidence: number;
        emotionActive: boolean;
        breathingRate: number;
        breathingPhase: number;
        pupilDilation: number;
        rawGazeX: number;
        rawGazeY: number;
    };

    /** Full animation state, including layer information. */
    animationState: any;

    /** Whether the camera is currently active. */
    isCameraOn: boolean;

    /** Whether a face is currently detected. */
    hasFace: boolean;

    /**
     * Toggle the camera on/off.
     * Should be called from a user gesture (e.g. button click).
     */
    toggleCamera(): void;

    /** Whether gaze calibration overlay is shown. */
    isCalibrating: boolean;

    /** Control calibration state. */
    setIsCalibrating(value: boolean): void;

    calibrationStep: number;
    calibrationPoints: Array<{
        targetX: number;
        targetY: number;
        rawX: number;
        rawY: number;
    }>;

    handleCalibrationClick(targetX: number, targetY: number): void;
    resetCalibration(): void;

    /** Whether to render the on-screen gaze pointer. */
    showGazePointer: boolean;
    setShowGazePointer(value: boolean): void;

    /** Array of tracked people in multi-person mode */
    trackedPeople: Array<TrackedPerson>;

    /** Whether tracking is active and initialized */
    isTracked: boolean;

    /** Dynamic performance throttle state */
    isPerformanceThrottled: boolean;

    /** Callback-style ref for the hidden <video> element used by MediaPipe. */
    videoRef(element: HTMLVideoElement | null): void;

    /** Internal analyzer and orchestration handles (advanced). */
    analyzerManager: any;
    orchestrator: any;

    /** Calibration dot positions used by SubliminalEye. */
    CALIBRATION_DOTS: Array<{ x: number; y: number }>;
}

export interface TrackedPerson {
    id: string;
    x: number;
    y: number;
    slotX: number;
    slotY: number;
    slotIndex: number;
    scale: number;
    depthRank: number;
    isForeground: boolean;
    palette: {
        id: string;
        name: string;
        stops: string[];
        iris: string;
        glow: string;
    };
    opacity: number;
    isMainUser: boolean;
    landmarks?: any[];
    blendshapes?: any[];
    matrix?: any[];
}

export interface MultiSubliminalCanvasProps {
    trackedPeople: TrackedPerson[];
    isCameraOn?: boolean;
    isTracked?: boolean;
    animationState?: any;
    scale?: number;
}

export const MultiSubliminalCanvas: React.FC<MultiSubliminalCanvasProps>;

export interface PerceptionCaptionProps {
    text: string;
    type?: string;
    category?: string;
    importance?: number;
    isThinking?: boolean;
    anchorSlotX?: number;
    anchorSlotY?: number;
    scale?: number;
}

export const PerceptionCaption: React.FC<PerceptionCaptionProps>;

export function useSubliminal(
    options?: UseSubliminalOptions
): UseSubliminalResult;

export function usePerceptionText(options: {
    orchestrator?: any;
    animationState?: any;
    isCameraOn?: boolean;
    isTracked?: boolean;
    hasFace?: boolean;
    enabled?: boolean;
}): any;

export function useSubliminalContext(): SubliminalContext;

export function createFaceLandmarker(): Promise<void>;
export function detectFace(video: HTMLVideoElement, startTimeMs: number): any;
export function setMediaPipeBasePath(path: string): void;
export class MultiFaceTracker {
    constructor(options?: any);
    update(detectionResult: any, timestamp?: number): TrackedPerson[];
    recordPerformance(frameDurationMs: number): void;
    reset(): void;
}
export const PERSON_PALETTES: Array<{
    id: string;
    name: string;
    stops: string[];
    iris: string;
    glow: string;
}>;
