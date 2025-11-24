// Biometric Analysis Configuration
// All thresholds and constants for MediaPipe-based metrics calculation

export const CONFIG = {
    // Frame rates and update intervals
    FRAME_RATES: {
        FACE_DETECTION: 15,      // fps - MediaPipe face detection
        PARAGRAPH_CHECK: 2,      // Hz - Gaze-to-paragraph mapping
        METRICS_UPDATE: 1,       // Hz - UI metrics history update
    },

    // Throttle intervals (milliseconds)
    THROTTLE: {
        FACE_DETECTION: 66,      // ~15fps (1000/15)
        PARAGRAPH_CHECK: 500,    // 2Hz
        METRICS_UPDATE: 1000,    // 1Hz
    },

    // Attention Score Calculation
    ATTENTION: {
        // Eye Aspect Ratio (EAR) thresholds
        EAR_THRESHOLD: 0.21,     // Below this = eyes closed/drowsy
        EAR_WEIGHT: 0.4,         // Weight in attention score

        // Gaze deviation thresholds (pixels from center)
        GAZE_CENTER_THRESHOLD: 200,
        GAZE_FAR_THRESHOLD: 400,
        GAZE_WEIGHT: 0.3,

        // Head pose thresholds (degrees)
        HEAD_YAW_THRESHOLD: 15,
        HEAD_PITCH_THRESHOLD: 10,
        HEAD_POSE_WEIGHT: 0.3,
    },

    // Stress Level Calculation
    STRESS: {
        // Blink rate thresholds (blinks per minute)
        NORMAL_BLINK_RATE: 17,
        HIGH_BLINK_THRESHOLD: 25,

        // Pupil dilation variance threshold
        PUPIL_VARIANCE_THRESHOLD: 5,

        // Heart rate thresholds (bpm)
        NORMAL_HR: 70,
        ELEVATED_HR: 85,
    },

    // Tiredness Detection
    TIREDNESS: {
        // Consecutive blinks threshold
        BLINK_SEQUENCE_THRESHOLD: 3,
        BLINK_SEQUENCE_WINDOW: 2000, // ms

        // Eye closure duration (ms)
        LONG_BLINK_THRESHOLD: 500,

        // EAR for tiredness
        TIRED_EAR_THRESHOLD: 0.18,
    },

    // Calibration
    CALIBRATION: {
        // 9-point grid (percentages)
        DOTS: [
            { x: 10, y: 10 }, { x: 50, y: 10 }, { x: 90, y: 10 },
            { x: 10, y: 50 }, { x: 50, y: 50 }, { x: 90, y: 50 },
            { x: 10, y: 90 }, { x: 50, y: 90 }, { x: 90, y: 90 }
        ],
        SAMPLES_PER_DOT: 30,
        EXTRAPOLATION_FACTOR: 1.2, // Extend calibration bounds by 20%
    },

    // Paragraph Highlighting
    PARAGRAPH: {
        BORDER_WIDTH: 4,         // px
        TRANSITION_DURATION: 300, // ms

        // Colors (theme-based)
        COLORS: {
            LIGHT: {
                SUBTLE: 'rgba(168, 85, 247, 0.15)',
                HIGHLIGHT: 'rgba(168, 85, 247, 0.7)',
            },
            DARK: {
                SUBTLE: 'rgba(168, 85, 247, 0.2)',
                HIGHLIGHT: 'rgba(168, 85, 247, 0.8)',
            },
            SEPIA: {
                SUBTLE: 'rgba(139, 69, 19, 0.2)',
                HIGHLIGHT: 'rgba(139, 69, 19, 0.8)',
            },
        },
    },

    // MediaPipe Models
    MEDIAPIPE: {
        FACE_DETECTOR: {
            baseOptions: {
                modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite',
                delegate: 'GPU',
            },
            runningMode: 'VIDEO',
            minDetectionConfidence: 0.5,
        },
        FACE_LANDMARKER: {
            baseOptions: {
                modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
                delegate: 'GPU',
            },
            runningMode: 'VIDEO',
            numFaces: 1,
            minFaceDetectionConfidence: 0.5,
            minFacePresenceConfidence: 0.5,
            minTrackingConfidence: 0.5,
            outputFaceBlendshapes: true,
            outputFacialTransformationMatrixes: true,
        },
    },
};

// Helper functions to access config
export const getFrameRate = (type) => CONFIG.FRAME_RATES[type];
export const getThrottle = (type) => CONFIG.THROTTLE[type];
export const getAttentionConfig = () => CONFIG.ATTENTION;
export const getStressConfig = () => CONFIG.STRESS;
export const getTirednessConfig = () => CONFIG.TIREDNESS;
export const getCalibrationConfig = () => CONFIG.CALIBRATION;
export const getParagraphConfig = () => CONFIG.PARAGRAPH;
export const getMediaPipeConfig = (model) => CONFIG.MEDIAPIPE[model];
