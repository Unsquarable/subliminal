import React, { useRef, useState, useEffect } from 'react';
import { useSubliminal } from '../../hooks/useSubliminal';
import { useStudioRecorder } from '../../hooks/useStudioRecorder';
import { SubliminalEye } from '../SubliminalEye';

const GESTURE_INSTRUCTIONS = {
    nod: 'Nod your head slowly up and down (2–3 times)',
    shake: 'Shake your head side to side (2–3 times)',
    tilt: 'Tilt your head to one side and hold',
    wobble: 'Rock your head gently back and forth',
    idle: 'Stay still and look at the camera naturally',
    talking: 'Talk or mouth words while keeping your head relatively still',
};

/**
 * SessionRecorder
 *
 * Step 1 of the annotation workflow: continuous session capture.
 * The user records a 10–30s raw session of head movements.
 * No labels are assigned here — slicing/labeling happens in TimelineScrubber.
 *
 * @param {Object} props
 * @param {Function} props.onSessionComplete - Called with completed session object
 */
export function SessionRecorder({ onSessionComplete }) {
    const { videoRef, isCameraOn, toggleCamera, metrics, animationState } = useSubliminal({
        initialIsCameraOn: true,
        analysisFrequency: 30,
    });

    const { start, stop, captureFrame, isRecording, session } = useStudioRecorder({ videoRef });
    const [hint, setHint] = useState('idle');
    const [elapsed, setElapsed] = useState(0);
    const intervalRef = useRef(null);

    // Forward the current MediaPipe+pose frame into the recorder
    useEffect(() => {
        if (!isRecording || !metrics?.rawFaceResult) return;
        captureFrame(metrics.rawFaceResult, metrics.headPose);
    }, [metrics, isRecording, captureFrame]);

    // Timer
    useEffect(() => {
        if (isRecording) {
            setElapsed(0);
            intervalRef.current = setInterval(() => setElapsed(s => s + 1), 1000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [isRecording]);

    // When session completes, hand it up
    useEffect(() => {
        if (session && onSessionComplete) {
            onSessionComplete(session);
        }
    }, [session, onSessionComplete]);

    const handleRecord = () => {
        if (isRecording) stop();
        else start();
    };

    return (
        <div style={styles.root}>
            {/* Eye + camera feed */}
            <div style={styles.previewRow}>
                <div style={styles.eyeWrapper}>
                    <SubliminalEye
                        animationState={animationState}
                        isCameraOn={isCameraOn}
                        hasFace={metrics?.hasFace ?? false}
                        videoRef={videoRef}
                    />
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        style={styles.mirrorVideo}
                    />
                </div>

                <div style={styles.controls}>
                    <h3 style={styles.heading}>Session Capture</h3>
                    <p style={styles.sub}>
                        Record a continuous 10–30 second session. Perform a mix of gestures or
                        hold still. You will label specific segments afterwards.
                    </p>

                    {/* Hint selector */}
                    <label style={styles.label}>Cue yourself (optional)</label>
                    <select
                        value={hint}
                        onChange={e => setHint(e.target.value)}
                        style={styles.select}
                    >
                        {Object.keys(GESTURE_INSTRUCTIONS).map(k => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </select>
                    {hint && (
                        <div style={styles.instruction}>{GESTURE_INSTRUCTIONS[hint]}</div>
                    )}

                    {/* Record button */}
                    <button
                        onClick={handleRecord}
                        style={{ ...styles.btn, ...(isRecording ? styles.btnStop : styles.btnRecord) }}
                    >
                        {isRecording ? `⏹ Stop  ${elapsed}s` : '⏺ Start Recording'}
                    </button>

                    {isRecording && (
                        <div style={styles.recordingBadge}>
                            <span style={styles.dot} />
                            RECORDING
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const styles = {
    root: { display: 'flex', flexDirection: 'column', gap: 16 },
    previewRow: { display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' },
    eyeWrapper: { position: 'relative', width: 200, height: 200, flexShrink: 0 },
    mirrorVideo: {
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
        objectFit: 'cover', borderRadius: 12, opacity: 0.4, transform: 'scaleX(-1)',
    },
    controls: { flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 12 },
    heading: { margin: 0, fontSize: 16, color: '#e0e0ff', fontWeight: 600 },
    sub: { margin: 0, fontSize: 13, color: '#888', lineHeight: 1.5 },
    label: { fontSize: 12, color: '#666', textTransform: 'uppercase', letterSpacing: 1 },
    select: {
        background: '#1a1a2e', color: '#e0e0ff', border: '1px solid #333',
        borderRadius: 6, padding: '6px 10px', fontSize: 13,
    },
    instruction: {
        fontSize: 13, color: '#a0cfff', background: '#0f1e3a',
        border: '1px solid #1e4080', borderRadius: 8, padding: '10px 14px',
        fontStyle: 'italic',
    },
    btn: {
        padding: '10px 20px', borderRadius: 8, border: 'none',
        fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s',
    },
    btnRecord: { background: '#e63946', color: '#fff' },
    btnStop: { background: '#444', color: '#fff' },
    recordingBadge: {
        display: 'flex', alignItems: 'center', gap: 8,
        fontSize: 12, color: '#e63946', fontWeight: 700, letterSpacing: 2,
    },
    dot: {
        width: 8, height: 8, borderRadius: '50%',
        background: '#e63946', display: 'inline-block',
        animation: 'pulse 1s ease-in-out infinite',
    },
};
