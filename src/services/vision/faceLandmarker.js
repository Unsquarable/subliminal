import { FilesetResolver, FaceLandmarker } from '@mediapipe/tasks-vision';
import { debugLog, debugWarn, debugError } from '../../utils/debug';

let faceLandmarker = null;
let mediaPipeBasePath = null;

function resolveMediaPipeBasePath() {
    if (mediaPipeBasePath) return mediaPipeBasePath.replace(/\/+$/, '');
    const viteBase = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL)
        ? import.meta.env.BASE_URL
        : '/';
    if (viteBase && viteBase !== './') {
        const cleanBase = viteBase.endsWith('/') ? viteBase : `${viteBase}/`;
        return `${cleanBase}mediapipe`;
    }
    return '/mediapipe';
}

/**
 * Configure the base path for MediaPipe WASM and model files.
 * This should be called before creating the face landmarker.
 * 
 * @param {string} basePath - Base path where MediaPipe files are served from.
 *                            Default: relative './mediapipe' (works at / and in subfolders like /subliminal/)
 *                            For npm packages, you might use: '/node_modules/subliminal-eye/dist/mediapipe'
 *                            Or copy files to your public folder and use: '/mediapipe'
 */
export const setMediaPipeBasePath = (basePath) => {
    mediaPipeBasePath = basePath;
};

export const createFaceLandmarker = async ({ maxNumFaces = 4 } = {}) => {
    if (faceLandmarker) return faceLandmarker;

    const base = resolveMediaPipeBasePath();
    const wasmPath = `${base}/wasm`;
    const modelPath = `${base}/models/face_landmarker.task`;

    try {
        debugLog('FaceLandmarker', ` Initializing with WASM path: ${wasmPath}`);
        debugLog('FaceLandmarker', ` Model path: ${modelPath}`);
        
        const filesetResolver = await FilesetResolver.forVisionTasks(wasmPath);
        debugLog('FaceLandmarker', ' FilesetResolver created successfully');

        faceLandmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
            baseOptions: {
                modelAssetPath: modelPath,
                delegate: 'GPU'
            },
            outputFaceBlendshapes: true,
            outputFacialTransformationMatrix: true,
            runningMode: 'VIDEO',
            numFaces: maxNumFaces,
            refineLandmarks: true,
            minFaceDetectionConfidence: 0.3,
            minFacePresenceConfidence: 0.3,
            minTrackingConfidence: 0.3
        });
        debugLog('GazeDebug', ` FaceLandmarker created with refineLandmarks: true (maxFaces: ${maxNumFaces})`);

        return faceLandmarker;
    } catch (error) {
        debugError('FaceLandmarker', ' Failed to create face landmarker:', error);
        debugError('FaceLandmarker', ' WASM path:', wasmPath);
        debugError('FaceLandmarker', ' Model path:', modelPath);
        debugError('FaceLandmarker', ' Make sure MediaPipe files are accessible at the configured base path');
        throw error;
    }
};

export const getFaceLandmarker = () => faceLandmarker;

export const detectFace = (videoElement, startTimeMs) => {
    if (!faceLandmarker) {
        // Log once per second if MediaPipe isn't initialized
        if (!detectFace._lastWarning || Date.now() - detectFace._lastWarning > 1000) {
            debugWarn('FaceLandmarker', ' detectFace called but faceLandmarker is not initialized. Call createFaceLandmarker() first.');
            detectFace._lastWarning = Date.now();
        }
        return null;
    }

    if (!videoElement) {
        debugWarn('FaceLandmarker', ' detectFace called without video element');
        return null;
    }

    if (videoElement.readyState < 2) {
        // Video not ready yet
        return null;
    }

    try {
        const result = faceLandmarker.detectForVideo(videoElement, startTimeMs);

        // Log result structure occasionally for debugging
        if (Math.random() < 0.01) { // ~1% of frames
            if (!result) {
                debugLog('FaceLandmarker', ' detectForVideo returned null');
            } else if (!result.faceLandmarks || result.faceLandmarks.length === 0) {
                debugLog('FaceLandmarker', ' No face detected in frame');
            } else {
                debugLog('App', '[FaceLandmarker] Face detected:', {
                    landmarks: result.faceLandmarks.length,
                    hasBlendshapes: !!result.faceBlendshapes
                });
            }
        }

        return result;
    } catch (error) {
        debugError('FaceLandmarker', ' Error during face detection:', error);
        return null;
    }
};
