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

    /**
     * Whether to enable multi-person spatial eye tracking and spawning.
     * When false, runs in classic single-eye modality.
     * @default true
     */
    enableMultiTrack?: boolean;

    /**
     * Whether to enable 3D geometric face re-identification and ghost memory.
     * @default true
     */
    enableReIdentification?: boolean;

    /**
     * Ghost memory time-to-live in milliseconds (default: 60000ms / 60s).
     * @default 60000
     */
    ghostTtlMs?: number;

    /**
     * Interaction mode: 'classic' (single central eye) or 'multi' (spatial multi-eye spawning).
     * @default 'multi'
     */
    mode?: 'classic' | 'multi';

    /**
     * Callback invoked whenever any person lifecycle or active person change occurs.
     */
    onPersonChange?: (event: PersonChangeEvent) => void;

    /**
     * Callback invoked when a new person spawns.
     */
    onPersonEnter?: (person: TrackedPerson, allPeople: TrackedPerson[]) => void;

    /**
     * Callback invoked when a person despawns.
     */
    onPersonLeave?: (person: TrackedPerson, allPeople: TrackedPerson[]) => void;

    /**
     * Callback invoked when a known person is re-identified from ghost memory.
     */
    onPersonReidentified?: (person: TrackedPerson, allPeople: TrackedPerson[]) => void;

    /**
     * Callback invoked when the primary focused/main person changes.
     */
    onMainPersonChange?: (mainPerson: TrackedPerson | null, previousPerson: TrackedPerson | null) => void;
}

export const Subliminal: React.FC<SubliminalProps>;

export interface SubliminalEyeProps {
    metrics?: any;
    animationState?: any;
    isCameraOn?: boolean;
    cameraStatus?: string;
    cameraError?: string | null;
    isModelLoading?: boolean;
    hasFace?: boolean;
    isTracked?: boolean;
    trackedPeople?: TrackedPerson[];
    enableMultiTrack?: boolean;
    mode?: 'classic' | 'multi';
    isPerformanceThrottled?: boolean;
    videoRef?(element: HTMLVideoElement | null): void;
    isCalibrating?: boolean;
    calibrationStep?: number;
    handleCalibrationClick?(x: number, y: number): void;
    CALIBRATION_DOTS?: Array<{ x: number; y: number }>;
    showGazePointer?: boolean;
    setIsCalibrating?(value: boolean): void;
    toggleCamera?(): void;
    perception?: any;
    showPerceptionText?: boolean;
    scale?: number;
}

export const SubliminalEye: React.FC<SubliminalEyeProps>;

export interface DynamicEyeLogoProps {
    id?: string;
    isFocused?: boolean;
    isOpen?: boolean;
    isCameraOn?: boolean;
    size?: number;
    animationState?: any;
    palette?: {
        id?: string;
        name?: string;
        stops: string[];
        iris: string;
        glow?: string;
    } | null;
    /** When false, eye is driven purely by expressive state & gazeTarget (no user mirroring). @default true */
    mirrorSignals?: boolean;
    /** Explicit gaze target { x: 0..1, y: 0..1 } used when mirrorSignals is false. */
    gazeTarget?: { x: number; y: number } | null;
    /** Optional explicit pupil scale override (e.g., 1.48 when thinking). */
    pupilScaleOverride?: number | null;
}

export const DynamicEyeLogo: React.FC<DynamicEyeLogoProps>;

export type PersonChangeType = 'spawned' | 'despawned' | 'reidentified' | 'main_changed';

export interface PersonChangeEvent {
    type: PersonChangeType;
    person: TrackedPerson | null;
    previousPerson?: TrackedPerson | null;
    trackedPeople?: TrackedPerson[];
    timestamp: number;
}

export interface GhostTrack {
    id: string;
    palette: {
        id: string;
        name: string;
        stops: string[];
        iris: string;
        glow: string;
    };
    signature: number[];
    lastSmoothedX: number;
    lastSmoothedY: number;
    despawnTimestamp: number;
}

export interface KnownPerson {
    id: string;
    status: 'active' | 'ghost';
    palette: {
        id: string;
        name: string;
        stops: string[];
        iris: string;
        glow: string;
    };
    signature?: number[];
    lastSeen?: number;
    despawnTimestamp?: number;
}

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
     * Initial eye tracking preference ('left' | 'right' | 'both').
     * @default 'both'
     */
    initialEyePreference?: 'left' | 'right' | 'both';

    /**
     * Whether to enable multi-person spatial eye tracking and spawning.
     * Set to false to disable spawning and use classic single-eye modality.
     * @default true
     */
    enableMultiTrack?: boolean;

    /**
     * Whether to enable 3D geometric face re-identification and ghost memory.
     * @default true
     */
    enableReIdentification?: boolean;

    /**
     * Ghost memory time-to-live in milliseconds (default: 60000ms / 60s).
     * @default 60000
     */
    ghostTtlMs?: number;

    /**
     * Convenience mode alias: 'classic' for single eye, 'multi' for spatial multi-eye spawning.
     * @default 'multi'
     */
    mode?: 'classic' | 'multi';

    /**
     * Callback invoked whenever the camera on/off state changes.
     */
    onCameraChange?(isOn: boolean): void;

    /**
     * Callback invoked on every analyzed frame.
     */
    onAnalysisFrame?(result: any, headPose: any): void;

    /**
     * Callback invoked whenever any person lifecycle or active person change occurs.
     */
    onPersonChange?(event: PersonChangeEvent): void;

    /**
     * Callback invoked when a new person spawns.
     */
    onPersonEnter?(person: TrackedPerson, allPeople: TrackedPerson[]): void;

    /**
     * Callback invoked when a person despawns.
     */
    onPersonLeave?(person: TrackedPerson, allPeople: TrackedPerson[]): void;

    /**
     * Callback invoked when a known person is re-identified from ghost memory.
     */
    onPersonReidentified?(person: TrackedPerson, allPeople: TrackedPerson[]): void;

    /**
     * Callback invoked when the primary focused/main person changes.
     */
    onMainPersonChange?(mainPerson: TrackedPerson | null, previousPerson: TrackedPerson | null): void;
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

    /** Primary focused / foremost person */
    mainPerson: TrackedPerson | null;

    /** Retrieve all currently cached ghost tracks within retention window */
    getGhostPeople(): Array<GhostTrack>;

    /** Retrieve all active and ghost person identities */
    getKnownPeople(): Array<KnownPerson>;

    /** Explicitly forget a person by ID from active tracks and ghost memory */
    forgetPerson(trackId: string): boolean;

    /** Clear ghost re-identification memory */
    clearGhostMemory(): void;

    /** Reference to the MultiFaceTracker instance */
    multiFaceTracker: MultiFaceTracker | null;

    /** Whether tracking is active and initialized */
    isTracked: boolean;

    /** Dynamic performance throttle state */
    isPerformanceThrottled: boolean;

    /** Whether multi-person spatial spawning is currently active */
    enableMultiTrack: boolean;

    /** Set multi-person spatial spawning active state */
    setEnableMultiTrack(enabled: boolean): void;

    /** Current modality ('classic' | 'multi') */
    mode: 'classic' | 'multi';

    /** Set modality */
    setMode(mode: 'classic' | 'multi'): void;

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
    isReidentified?: boolean;
    signature?: number[];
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

export function computeFaceSignature(landmarks: any[], metrics: any): number[];
export function computeSignatureSimilarity(sigA: number[], sigB: number[]): number;

export class MultiFaceTracker {
    constructor(options?: {
        enabled?: boolean;
        enableReIdentification?: boolean;
        spawnDelayMs?: number;
        despawnDelayMs?: number;
        ghostTtlMs?: number;
        minFaceArea?: number;
        maxMatchDistance?: number;
        maxFaces?: number;
        onPersonChange?: (event: PersonChangeEvent) => void;
    });
    update(detectionResult: any, timestamp?: number): TrackedPerson[];
    recordPerformance(frameDurationMs: number): void;
    getKnownPeople(): KnownPerson[];
    getGhostTracks(): GhostTrack[];
    forgetPerson(trackId: string): boolean;
    clearGhostMemory(): void;
    reset(): void;
}
export const PERSON_PALETTES: Array<{
    id: string;
    name: string;
    stops: string[];
    iris: string;
    glow: string;
}>;
