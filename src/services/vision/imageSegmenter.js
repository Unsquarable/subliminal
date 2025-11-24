import { FilesetResolver, ImageSegmenter } from '@mediapipe/tasks-vision';

let imageSegmenter = null;

export const createImageSegmenter = async () => {
    if (imageSegmenter) return imageSegmenter;

    const filesetResolver = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
    );

    imageSegmenter = await ImageSegmenter.createFromOptions(filesetResolver, {
        baseOptions: {
            modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite',
            delegate: 'GPU'
        },
        runningMode: 'VIDEO',
        outputCategoryMask: false,
        outputConfidenceMasks: true
    });

    return imageSegmenter;
};

export const getImageSegmenter = () => imageSegmenter;

export const segmentPeople = (videoElement, startTimeMs) => {
    if (!imageSegmenter) return null;

    return new Promise((resolve) => {
        // Add a timeout to prevent hanging the video loop
        const t = setTimeout(() => {
            // console.warn("Segmentation timed out");
            resolve(null);
        }, 100);

        try {
            imageSegmenter.segmentForVideo(videoElement, startTimeMs, (result) => {
                clearTimeout(t);
                resolve(result);
            });
        } catch (e) {
            clearTimeout(t);
            console.error("Segmentation error:", e);
            resolve(null);
        }
    });
};
