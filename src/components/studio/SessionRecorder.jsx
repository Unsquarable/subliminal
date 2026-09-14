import React, { useRef, useState, useEffect } from 'react';
import { useSubliminal } from '../../hooks/useSubliminal';
import { useStudioRecorder } from '../../hooks/useStudioRecorder';

const GESTURE_INSTRUCTIONS = {
    nod: 'Nod your head slowly up and down (2–3 times)',
    shake: 'Shake your head side to side (2–3 times)',
    tilt: 'Tilt your head to one side and hold for ~1s',
    wobble: 'Rock your head gently back and forth',
    idle: 'Stay still and look at the camera naturally',
    talking: 'Talk or mouth words while keeping your head relatively still',
};

/**
 * SessionRecorder
 *
 * Step 1 of the annotation workflow: continuous session capture.
 * The user records a 10–30s raw session of head movements.
 * No labels are assigned here — slicing and labeling happen in TimelineScrubber.
 *
 * @param {Object} props
 * @param {Function} props.onSessionComplete - Called with completed session object
 */
export function SessionRecorder({ onSessionComplete }) {
    const isRecordingRef = useRef(false);
    const captureFrameRef = useRef(null);
    const canvasRef = useRef(null);

    const { videoRef, videoElement, metrics, hasFace } = useSubliminal({
        initialIsCameraOn: true,
        analysisFrequency: 30,
        onAnalysisFrame: (faceResult, headPose) => {
            // Forward to recording engine
            if (isRecordingRef.current && captureFrameRef.current) {
                captureFrameRef.current(faceResult, headPose);
            }

            // Draw live overlay
            if (canvasRef.current && faceResult?.faceLandmarks?.length > 0) {
                const ctx = canvasRef.current.getContext('2d');
                const w = canvasRef.current.width;
                const h = canvasRef.current.height;
                ctx.clearRect(0, 0, w, h);

                const landmarks = faceResult.faceLandmarks[0];
                ctx.fillStyle = '#4dd9ac';
                for (let i = 0; i < landmarks.length; i++) {
                    const lm = landmarks[i];
                    // Mirror X because the video underlying it is mirrored
                    const px = (1 - lm.x) * w;
                    const py = lm.y * h;
                    ctx.fillRect(px, py, 1.5, 1.5);
                }
            } else if (canvasRef.current) {
                // Clear when no face
                const ctx = canvasRef.current.getContext('2d');
                ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
            }
        }
    });

    const { start, stop, captureFrame, isRecording, session } = useStudioRecorder({ videoElement });
    const [hint, setHint] = useState('idle');
    const [elapsed, setElapsed] = useState(0);
    const intervalRef = useRef(null);

    // Sync refs for the callback
    useEffect(() => {
        isRecordingRef.current = isRecording;
        captureFrameRef.current = captureFrame;
    }, [isRecording, captureFrame]);

    // Elapsed timer while recording
    useEffect(() => {
        if (isRecording) {
            setElapsed(0);
            intervalRef.current = setInterval(() => setElapsed(s => s + 1), 1000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [isRecording]);

    // Hand off completed session to parent
    useEffect(() => {
        if (session && onSessionComplete) {
            onSessionComplete({ ...session, suggestedLabel: hint });
        }
    }, [session, onSessionComplete, hint]);

    const handleRecord = () => {
        if (isRecording) stop();
        else start();
    };

    return (
        <div style={styles.root}>

            {/* ── Camera preview row ─────────────────────────────────────── */}
            <div style={styles.previewRow}>

                {/* Self-contained camera mirror */}
                <div style={styles.cameraBox}>
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        style={styles.cameraFeed}
                    />
                    <canvas
                        ref={canvasRef}
                        width={220}
                        height={165}
                        style={styles.canvasOverlay}
                    />
                    {/* Face detection badge */}
                    <div style={{ ...styles.faceBadge, borderColor: hasFace ? '#4dd9ac' : '#f87171' }}>
                        <span style={{ ...styles.faceDot, background: hasFace ? '#4dd9ac' : '#f87171' }} />
                        {hasFace ? 'Face detected' : 'No face'}
                    </div>
                    {/* Recording indicator overlay */}
                    {isRecording && (
                        <div style={styles.recOverlay}>
                            <span style={styles.recDot} />
                            REC {elapsed}s
                        </div>
                    )}
                </div>

                {/* ── Controls ─────────────────────────────────────────────── */}
                <div style={styles.controls}>
                    <p style={styles.sub}>
                        Record a continuous 10–30 second session. Perform a mix of gestures or
                        hold still. You will label specific segments afterwards.
                    </p>

                    {/* Cue selector */}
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

                    {/* Record / Stop button */}
                    <button
                        onClick={handleRecord}
                        disabled={!hasFace && !isRecording}
                        title={!hasFace && !isRecording ? 'Position your face in the camera first' : undefined}
                        style={{
                            ...styles.btn,
                            ...(isRecording ? styles.btnStop : styles.btnRecord),
                            opacity: (!hasFace && !isRecording) ? 0.45 : 1,
                        }}
                    >
                        {isRecording ? `⏹  Stop recording` : '⏺  Start Recording'}
                    </button>

                    {!hasFace && !isRecording && (
                        <div style={styles.noFaceHint}>
                            Position your face in frame to enable recording.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const styles = {
    root: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
    },
    previewRow: {
        display: 'flex',
        gap: 20,
        alignItems: 'flex-start',
        flexWrap: 'wrap',
    },

    /* Camera box — fully self-contained, never bleeds */
    cameraBox: {
        position: 'relative',
        width: 220,
        height: 165,
        flexShrink: 0,
        borderRadius: 10,
        overflow: 'hidden',
        background: '#0a0a18',
        border: '1px solid #2a2a3e',
    },
    cameraFeed: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transform: 'scaleX(-1)', // mirror
        display: 'block',
    },
    canvasOverlay: {
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        pointerEvents: 'none',
    },
    faceBadge: {
        position: 'absolute',
        bottom: 8,
        left: 8,
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        background: 'rgba(0,0,0,0.6)',
        border: '1px solid',
        borderRadius: 20,
        padding: '3px 10px',
        fontSize: 11,
        color: '#ddd',
        backdropFilter: 'blur(4px)',
    },
    faceDot: {
        width: 6,
        height: 6,
        borderRadius: '50%',
        display: 'inline-block',
    },
    recOverlay: {
        position: 'absolute',
        top: 8,
        right: 8,
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        background: 'rgba(0,0,0,0.65)',
        borderRadius: 20,
        padding: '3px 10px',
        fontSize: 11,
        color: '#e63946',
        fontWeight: 700,
        letterSpacing: 1,
    },
    recDot: {
        width: 6,
        height: 6,
        borderRadius: '50%',
        background: '#e63946',
        display: 'inline-block',
    },

    /* Right-side controls */
    controls: {
        flex: 1,
        minWidth: 220,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
    },
    sub: {
        margin: 0,
        fontSize: 13,
        color: '#888',
        lineHeight: 1.5,
    },
    label: {
        fontSize: 11,
        color: '#555',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    select: {
        background: '#1a1a2e',
        color: '#e0e0ff',
        border: '1px solid #333',
        borderRadius: 6,
        padding: '6px 10px',
        fontSize: 13,
    },
    instruction: {
        fontSize: 13,
        color: '#a0cfff',
        background: '#0f1e3a',
        border: '1px solid #1e4080',
        borderRadius: 8,
        padding: '8px 12px',
        fontStyle: 'italic',
    },
    btn: {
        padding: '10px 20px',
        borderRadius: 8,
        border: 'none',
        fontSize: 14,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'background 0.2s',
    },
    btnRecord: { background: '#e63946', color: '#fff' },
    btnStop:   { background: '#444', color: '#fff' },
    noFaceHint: {
        fontSize: 12,
        color: '#f87171',
        fontStyle: 'italic',
    },
};
