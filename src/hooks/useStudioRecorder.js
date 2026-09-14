import { useState, useRef, useCallback } from 'react';

export function useStudioRecorder({ videoElement }) {
    const [isRecording, setIsRecording] = useState(false);
    const [session, setSession] = useState(null); 

    const framesRef = useRef([]);
    const startTimeRef = useRef(null);

    const captureFrame = useCallback((faceResult, poseData) => {
        if (!isRecording || !startTimeRef.current) return;

        const t = Date.now() - startTimeRef.current;
        const landmarks = faceResult?.faceLandmarks?.[0];
        const blendshapeCategories = faceResult?.faceBlendshapes?.[0]?.categories || [];

        if (!landmarks) return;

        const noseTip = landmarks[1];
        const flatLandmarks = [];
        for (const lm of landmarks) {
            flatLandmarks.push(lm.x - noseTip.x, lm.y - noseTip.y, lm.z - noseTip.z);
        }

        const flatBlendshapes = new Array(52).fill(0);
        for (let i = 0; i < Math.min(blendshapeCategories.length, 52); i++) {
            flatBlendshapes[i] = blendshapeCategories[i].score;
        }

        framesRef.current.push({
            t,
            landmarks: flatLandmarks,
            blendshapes: flatBlendshapes,
            pose: [
                poseData?.pitch || 0,
                poseData?.yaw || 0,
                poseData?.roll || 0,
                poseData?.velocity?.pitch || 0,
                poseData?.velocity?.yaw || 0,
                poseData?.velocity?.roll || 0,
            ],
        });
    }, [isRecording]);

    const start = useCallback(() => {
        framesRef.current = [];
        startTimeRef.current = Date.now();
        setSession(null);
        setIsRecording(true);
    }, []);

    const stop = useCallback(() => {
        if (!isRecording) return;

        const durationMs = Date.now() - (startTimeRef.current || Date.now());
        setIsRecording(false);

        const capturedFrames = [...framesRef.current];
        framesRef.current = [];

        setSession({
            frames: capturedFrames,
            viewOnly: true, // Marker to indicate no video
            durationMs,
            fps: capturedFrames.length > 0
                ? Math.round((capturedFrames.length / durationMs) * 1000)
                : 30,
        });
    }, [isRecording]);

    return { start, stop, captureFrame, isRecording, session };
}
