import { FilesetResolver, FaceLandmarker } from '@mediapipe/tasks-vision';

let faceLandmarker = null;

export const createFaceLandmarker = async () => {
    if (faceLandmarker) return faceLandmarker;

    const filesetResolver = await FilesetResolver.forVisionTasks(
        '/mediapipe/wasm'
    );

    faceLandmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
            modelAssetPath: `/mediapipe/models/face_landmarker.task`,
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
        console.log('[GazeDebug] detectFace result:', {
            faceLandmarksLength: result?.faceLandmarks?.length || 0,
            faceBlendshapesLength: result?.faceBlendshapes?.length || 0,
            videoWidth: videoElement.videoWidth,
            videoHeight: videoElement.videoHeight,
            readyState: videoElement.readyState
        });
    }

    return result;
};
