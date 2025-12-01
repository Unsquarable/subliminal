/**
 * Layer Behavior Configuration
 *
 * Centralizes tunable parameters for all layers so they can be:
 * - Inspected and modified from a future workbench
 * - Versioned independently from implementation code
 *
 * NOTE: Values mirror the current hardcoded defaults to preserve behavior.
 */

export const orchestratorConfig = {
  // RxJS buffer window for combining analyzer events
  timeWindowMs: 50,
  priorityOrder: ['blink', 'emotion', 'gaze', 'breathing', 'pupil'],
  enableBlending: true,
};

export const layer0Config = {
  // Mirroring layer: gaze, pupil, breathing, etc.
  gaze: {
    sensitivity: 4.0,
    centerX: 0.5,
    centerY: 0.4,
    smoothingAlpha: 0.2,
    logIntervalMs: 1000,
  },
  breathing: {
    historyWindowMs: 15000, // 15 seconds
    minHistorySize: 180, // ~3 seconds at 60fps
    analysisWindowSize: 600, // 10 seconds at 60fps
    minAnalysisSize: 60, // 1 second minimum
    smoothingWindow: 10,
    peakThreshold: 0.001,
    minBreathingRate: 8, // BPM
    maxBreathingRate: 30, // BPM
  },
};

export const layer1Config = {
  // Emotions layer
  emotions: {
    // EmotionAnalyzer
    neutralThreshold: 0.3,
    confidenceSmoothing: 0.7,
    maxHistorySize: 100,

    // LayeredEventSynthesizer gating
    minDurationMs: 1000,
    minConfidence: 0.6,
  },
};

export const layer3Config = {
  // Meaning layer (head gestures)
  gestures: {
    // HeadGestureAnalyzer settings
    analyzer: {
      minConfidence: 0.3,
      cooldownMs: 400,
      sensitivity: 0.7,
      poseTrackingInterval: 1, // track pose every frame
      gestureMinDurationMs: 200,
    },

    // GestureDetector thresholds
    detector: {
      verticalNod: {
        minAmplitude: 3,
        maxAmplitude: 40,
        minOscillations: 1,
        minFrequency: 0.5,
        maxFrequency: 3.0,
      },
      horizontalShake: {
        minAmplitude: 2.5,
        maxAmplitude: 50,
        minOscillations: 1,
        minFrequency: 0.5,
        maxFrequency: 4.0,
        largeAmplitudeThreshold: 20, // for single-oscillation large shakes
        amplitudeTolerance: 0.5, // leniency around minAmplitude
      },
      headTilt: {
        minAngle: 15,
        sustainedDurationMs: 300,
      },
      upwardNod: {
        minAngle: 10,
        quick: true,
      },
      headWobble: {
        minAmplitude: 5,
        maxAmplitude: 15,
        minOscillations: 2,
        smoothness: 0.6,
      },
    },
    // Gesture instance-level behavior (grouping micro-events into short/long gestures)
    instanceConfig: {
      verticalNod: {
        inactivityMs: 300, // gap after last micro-event to close instance
        short: {
          maxDurationMs: 800,
          maxMicroCount: 3,
        },
        long: {
          minDurationMs: 800,
          minMicroCount: 3,
          maxDurationMs: 4000,
        },
      },
      horizontalShake: {
        inactivityMs: 300,
        short: {
          maxDurationMs: 800,
          maxMicroCount: 3,
        },
        long: {
          minDurationMs: 800,
          minMicroCount: 3,
          maxDurationMs: 4000,
        },
      },
    },
  },
};

export const layer4Config = {
  // States layer: blinking / engaged / disengaged
  states: {
    // Time without face detection before entering "disengaged"
    disengagedTimeoutMs: 1000,
  },
  // Blink-specific thresholds live in BlinkAnalyzer options; see below.
  blink: {
    blinkThreshold: 0.5,
    blinkWindowMs: 60000,
    maxHistorySize: 100,
  },
};

export const attentionConfig = {
  blinkWindowMs: 60000,
  maxHistorySize: 100,
};


