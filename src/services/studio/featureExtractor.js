/**
 * Feature Extractor for Studio Recording
 *
 * Takes raw MediaPipe face results and derived head pose data,
 * normalizes them, and flattens them into Float32Arrays for
 * efficient Protobuf serialization.
 */

// MediaPipe nose tip landmark index
const NOSE_TIP_INDEX = 1;

/**
 * Normalizes and extracts features from a single frame's analysis results.
 * 
 * @param {import('../../types/analyzer.js').FaceAnalysisResult} faceResult - Raw MediaPipe output
 * @param {Object} poseData - Output from HeadPoseTracker { pitch, yaw, roll, velocity: { pitch, yaw, roll } }
 * @returns {Object} Extracted features { landmarks: Float32Array, blendshapes: Float32Array, pose: Float32Array }
 */
export function extractFrameFeatures(faceResult, poseData) {
    if (!faceResult || !faceResult.faceLandmarks || faceResult.faceLandmarks.length === 0) {
        return null;
    }

    const landmarks = faceResult.faceLandmarks[0];
    const blendshapes = faceResult.faceBlendshapes?.[0]?.categories || [];

    // 1. Normalize Landmarks
    // Translate all landmarks so the nose tip is at (0,0,0)
    // We do NOT scale them here because the ML model might benefit from absolute scale variation,
    // or we can implement scaling (e.g., by inter-pupil distance) later if strictly needed.
    const noseTip = landmarks[NOSE_TIP_INDEX];
    const flatLandmarks = new Float32Array(landmarks.length * 3);

    for (let i = 0; i < landmarks.length; i++) {
        const lm = landmarks[i];
        // Store as x, y, z contiguous floats
        flatLandmarks[i * 3 + 0] = lm.x - noseTip.x;
        flatLandmarks[i * 3 + 1] = lm.y - noseTip.y;
        flatLandmarks[i * 3 + 2] = lm.z - noseTip.z;
    }

    // 2. Extract Blendshapes
    // Ensure we always have 52 blendshapes as expected by MediaPipe
    const flatBlendshapes = new Float32Array(52);
    for (let i = 0; i < Math.min(blendshapes.length, 52); i++) {
        flatBlendshapes[i] = blendshapes[i].score;
    }

    // 3. Extract Pose
    // [pitch, yaw, roll, vPitch, vYaw, vRoll]
    const flatPose = new Float32Array(6);
    if (poseData) {
        flatPose[0] = poseData.pitch || 0;
        flatPose[1] = poseData.yaw || 0;
        flatPose[2] = poseData.roll || 0;
        flatPose[3] = poseData.velocity?.pitch || 0;
        flatPose[4] = poseData.velocity?.yaw || 0;
        flatPose[5] = poseData.velocity?.roll || 0;
    }

    return {
        landmarks: Array.from(flatLandmarks),
        blendshapes: Array.from(flatBlendshapes),
        pose: Array.from(flatPose)
    };
}
