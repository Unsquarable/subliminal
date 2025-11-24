import { FilesetResolver, FaceLandmarker } from '@mediapipe/tasks-vision';

let faceLandmarker = null;

export const createFaceLandmarker = async () => {
    if (faceLandmarker) return faceLandmarker;

    const filesetResolver = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm'
    );

    faceLandmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
        baseOptions: {
            modelAssetPath: `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task`,
            delegate: 'GPU'
        },
        outputFaceBlendshapes: true,
        outputFacialTransformationMatrix: true,
        runningMode: 'VIDEO',
        numFaces: 1
    });

    return faceLandmarker;
};

export const getFaceLandmarker = () => faceLandmarker;

export const detectFace = (videoElement, startTimeMs) => {
    if (!faceLandmarker) return null;
    return faceLandmarker.detectForVideo(videoElement, startTimeMs);
};
