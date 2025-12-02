import { FilesetResolver, FaceLandmarker } from '@mediapipe/tasks-vision';

let faceLandmarker = null;
let mediaPipeBasePath = '/mediapipe';

/**
 * Configure the base path for MediaPipe WASM and model files.
 * This should be called before creating the face landmarker.
 * 
 * @param {string} basePath - Base path where MediaPipe files are served from.
 *                            Default: '/mediapipe'
 *                            For npm packages, you might use: '/node_modules/subliminal-eye/dist/mediapipe'
 *                            Or copy files to your public folder and use: '/mediapipe'
 */
export const setMediaPipeBasePath = (basePath) => {
    mediaPipeBasePath = basePath;
};

export const createFaceLandmarker = async () => {
    if (faceLandmarker) return faceLandmarker;

    const wasmPath = `${mediaPipeBasePath}/wasm`;
    const modelPath = `${mediaPipeBasePath}/models/face_landmarker.task`;

    const filesetResolver = await FilesetResolver.forVisionTasks(wasmPath);

    faceLandmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
            modelAssetPath: modelPath,
            delegate: 'GPU'
        },
        outputFaceBlendshapes: true,
        outputFacialTransformationMatrix: true,
        runningMode: 'VIDEO',
        numFaces: 1,
        refineLandmarks: true,
        minFaceDetectionConfidence: 0.3,
        minFacePresenceConfidence: 0.3,
        minTrackingConfidence: 0.3
    });
    console.log('[GazeDebug] FaceLandmarker created with refineLandmarks: true (using local models)');

    return faceLandmarker;
};

export const getFaceLandmarker = () => faceLandmarker;

export const detectFace = (videoElement, startTimeMs) => {
    if (!faceLandmarker) return null;

    const result = faceLandmarker.detectForVideo(videoElement, startTimeMs);

    // Log result structure occasionally
    if (Math.random() < 0.05) {
        if (result.faceLandmarks.length > 0) {
            // console.log('[GazeDebug] Face detected');
        } else {
            // console.log('[GazeDebug] No face detected');
        }
    }

    return result;
};
