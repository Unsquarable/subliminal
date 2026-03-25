import { useState, useRef, useCallback, useEffect } from 'react';

/**
 * useStudioRecorder
 *
 * Records a continuous session of face/gesture data.
 * Simultaneously captures a local-only WebM video (for the timeline scrubber UI)
 * that is NEVER exported — only features are persisted.
 *
 * Usage:
 *   const { start, stop, isRecording, session } = useStudioRecorder({ videoRef });
 *   - session = { frames: [...], videoBlobUrl: '...', durationMs }
 */
export function useStudioRecorder({ videoElement }) {
    const [isRecording, setIsRecording] = useState(false);
    const [session, setSession] = useState(null); // Completed session data

    const mediaRecorderRef = useRef(null);
    const videoChunksRef = useRef([]);
    const framesRef = useRef([]);
    const startTimeRef = useRef(null);

    /**
     * Call this on every analysis frame while recording is active.
     * faceResult: raw MediaPipe output
     * poseData: { pitch, yaw, roll, velocity }
     */
    const captureFrame = useCallback((faceResult, poseData) => {
        if (!isRecording || !startTimeRef.current) return;

        const t = Date.now() - startTimeRef.current;
        const landmarks = faceResult?.faceLandmarks?.[0];
        const blendshapeCategories = faceResult?.faceBlendshapes?.[0]?.categories || [];

        if (!landmarks) return; // No face detected, skip frame

        // Normalize landmarks relative to nose tip (index 1)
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
        videoChunksRef.current = [];
        startTimeRef.current = Date.now();
        setSession(null);

        // Set up local-only MediaRecorder from the live camera feed
        const stream = videoElement?.srcObject;
        if (stream) {
            try {
                let options = { mimeType: 'video/webm; codecs=vp8' };
                if (!MediaRecorder.isTypeSupported(options.mimeType)) {
                    options = { mimeType: 'video/webm' };
                    if (!MediaRecorder.isTypeSupported(options.mimeType)) {
                        options = { mimeType: 'video/mp4' };
                        if (!MediaRecorder.isTypeSupported(options.mimeType)) {
                            options = {}; // Let browser pick the default
                        }
                    }
                }
                
                const mr = new MediaRecorder(stream, options);
                mr.ondataavailable = (e) => {
                    if (e.data.size > 0) videoChunksRef.current.push(e.data);
                };
                mr.start(100); // Collect in 100ms chunks
                mediaRecorderRef.current = mr;
            } catch (e) {
                console.warn('[useStudioRecorder] MediaRecorder not supported or stream unavailable:', e);
            }
        }

        setIsRecording(true);
    }, [videoElement]);

    const stop = useCallback(() => {
        if (!isRecording) return;

        const durationMs = Date.now() - (startTimeRef.current || Date.now());
        setIsRecording(false);

        const capturedFrames = [...framesRef.current];
        framesRef.current = [];

        const finalize = (videoBlobUrl) => {
            setSession({
                frames: capturedFrames,
                videoBlobUrl,
                durationMs,
                fps: capturedFrames.length > 0
                    ? Math.round((capturedFrames.length / durationMs) * 1000)
                    : 30,
            });
        };

        const mr = mediaRecorderRef.current;
        if (mr && mr.state !== 'inactive') {
            mr.onstop = () => {
                const blob = new Blob(videoChunksRef.current, { type: mr.mimeType || 'video/webm' });
                finalize(URL.createObjectURL(blob));
            };
            mr.stop();
        } else {
            finalize(null);
        }

        mediaRecorderRef.current = null;
    }, [isRecording]);

    // Cleanup blob URL when session is replaced
    useEffect(() => {
        return () => {
            if (session?.videoBlobUrl) {
                URL.revokeObjectURL(session.videoBlobUrl);
            }
        };
    }, [session]);

    return { start, stop, captureFrame, isRecording, session };
}
