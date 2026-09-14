import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Manages camera stream lifecycle: toggle, video ref, focus/blur handling.
 * 
 * @param {Object} options
 * @param {boolean} options.initialIsCameraOn - Initial camera state
 * @param {Function} options.onCameraChange - Callback when camera state changes
 * @param {Function} options.onStreamReady - Callback when video stream is ready
 * @returns {Object}
 */
export const useCameraStream = ({
    initialIsCameraOn = false,
    onCameraChange,
    onStreamReady
} = {}) => {
    // Load initial state from localStorage or prop
    const [isCameraOn, setIsCameraOn] = useState(() => {
        const saved = localStorage.getItem('subliminal_camera_state');
        return saved !== null ? saved === 'true' : initialIsCameraOn;
    });

    const videoRef = useRef(null);
    const isFocusedRef = useRef(true);
    const intendedCameraStateRef = useRef(isCameraOn);
    const videoElementReadyRef = useRef(false);
    const pendingStartRef = useRef(false);
    const streamRef = useRef(null);
    // Keep a ref to the latest isCameraOn so startStream never has it as a dep
    const isCameraOnRef = useRef(isCameraOn);
    // Keep a stable ref to onStreamReady so startStream doesn't re-create on prop change
    const onStreamReadyRef = useRef(onStreamReady);
    useEffect(() => { onStreamReadyRef.current = onStreamReady; }, [onStreamReady]);
    useEffect(() => { isCameraOnRef.current = isCameraOn; }, [isCameraOn]);

    const [cameraStatus, setCameraStatus] = useState('idle'); // 'idle' | 'requesting' | 'streaming' | 'denied' | 'error'
    const [cameraError, setCameraError] = useState(null);

    // Toggle camera
    const toggleCamera = useCallback(() => {
        setIsCameraOn(prev => {
            const next = !prev;
            localStorage.setItem('subliminal_camera_state', String(next));
            intendedCameraStateRef.current = next;
            if (!next) {
                setCameraStatus('idle');
                setCameraError(null);
            }
            onCameraChange?.(next);
            return next;
        });
    }, [onCameraChange]);

    // Start camera stream — stable function (no isCameraOn in deps, read via ref)
    const startStream = useCallback(async () => {
        if (!isCameraOnRef.current || !isFocusedRef.current || !videoRef.current) return;
        if (streamRef.current?.active) {
            setCameraStatus('streaming');
            return;
        }

        try {
            setCameraStatus('requesting');
            setCameraError(null);
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            streamRef.current = stream;

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                try {
                    await videoRef.current.play();
                } catch {
                    // Ignore autoplay / play abort errors
                }
                setCameraStatus('streaming');
                onStreamReadyRef.current?.(videoRef.current);
            }
        } catch (err) {
            console.error('[useCameraStream] Failed:', err.name, err.message);
            if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                setCameraStatus('denied');
                setCameraError('Camera permission was denied. Please allow camera access in browser settings.');
            } else {
                setCameraStatus('error');
                setCameraError(err.message || 'Could not access camera.');
            }
        }
    }, []); // stable — no deps that change

    // Stop camera stream
    const stopStream = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
    }, []);

    // Handle window focus/blur
    useEffect(() => {
        const handleFocus = () => {
            isFocusedRef.current = true;
            if (intendedCameraStateRef.current) {
                startStream();
            }
        };

        const handleBlur = () => {
            isFocusedRef.current = false;
            stopStream();
        };

        const handleVisibility = () => {
            document.hidden ? handleBlur() : handleFocus();
        };

        window.addEventListener('focus', handleFocus);
        window.addEventListener('blur', handleBlur);
        document.addEventListener('visibilitychange', handleVisibility);

        return () => {
            window.removeEventListener('focus', handleFocus);
            window.removeEventListener('blur', handleBlur);
            document.removeEventListener('visibilitychange', handleVisibility);
        };
    }, [startStream, stopStream]);

    // Handle camera state changes — NO cleanup teardown here to avoid flicker.
    // The stream is only stopped explicitly when isCameraOn goes false.
    useEffect(() => {
        if (isCameraOn && isFocusedRef.current) {
            if (videoElementReadyRef.current) {
                startStream();
            } else {
                pendingStartRef.current = true;
            }
        } else {
            pendingStartRef.current = false;
            stopStream();
        }
        // No `return stopStream` — that caused the flicker by stopping the
        // stream on every re-render of this effect before the new one ran.
    }, [isCameraOn, startStream, stopStream]);

    // Teardown only on unmount
    useEffect(() => () => stopStream(), [stopStream]);

    // Callback ref for video element
    const setVideoRef = useCallback((element) => {
        videoRef.current = element;

        if (element) {
            videoElementReadyRef.current = true;
            if (pendingStartRef.current && isCameraOn && isFocusedRef.current) {
                pendingStartRef.current = false;
                setTimeout(startStream, 0);
            }
        } else {
            videoElementReadyRef.current = false;
            stopStream();
        }
    }, [isCameraOn, startStream, stopStream]);

    return {
        isCameraOn,
        toggleCamera,
        cameraStatus,
        cameraError,
        videoRef: setVideoRef,
        videoElement: videoRef.current,
        isFocused: isFocusedRef.current
    };
};

