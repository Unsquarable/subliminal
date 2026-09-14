import React, { useRef, useState, useEffect, useCallback } from 'react';
import { PoseGraph } from './PoseGraph';
import { LandmarksPreview } from './LandmarksPreview';

const LABELS = [
    { value: 'nod', label: '↕ Nod', color: '#4dd9ac' },
    { value: 'shake', label: '↔ Shake', color: '#f4a261' },
    { value: 'tilt', label: '↗ Tilt', color: '#c77dff' },
    { value: 'wobble', label: '〰 Wobble', color: '#66cfff' },
    { value: 'idle', label: '· Idle', color: '#888' },
    { value: 'talking', label: '💬 Talking', color: '#f1c40f' },
];

/**
 * TimelineScrubber + SegmentAnnotator (combined to keep state co-located)
 *
 * Step 2 of the annotation workflow: the user scrubs through the recorded
 * session, picks an IN/OUT range around a gesture, labels it, and saves.
 *
 * @param {Object} props
 * @param {Object} props.session - { frames, videoBlobUrl, durationMs }
 * @param {Function} props.onSaveSegment - Called with { label, frames, durationMs, fps }
 * @param {Function} props.onDiscard - Called to discard this session
 */
export function TimelineScrubber({ session, onSaveSegment, onDiscard }) {
    const [inPoint, setInPoint] = useState(0);
    const [outPoint, setOutPoint] = useState(session?.durationMs || 0);
    const [selectedLabel, setSelectedLabel] = useState(session?.suggestedLabel || 'nod');
    const [savedCount, setSavedCount] = useState(0);
    
    // Playback state
    const [playHeadMs, setPlayHeadMs] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const animRef = useRef(null);
    const lastTimeRef = useRef(0);

    const totalMs = session?.durationMs || 1;

    // Advanced manual sync
    const handleSave = () => {
        if (!session) return;
        const trimmed = session.frames.filter(f => f.t >= inPoint && f.t <= outPoint);
        if (trimmed.length < 5) {
            alert('Selection is too short — please select at least 5 frames.');
            return;
        }
        const segmentDurationMs = outPoint - inPoint;
        const fps = Math.round((trimmed.length / segmentDurationMs) * 1000);
        onSaveSegment?.({ label: selectedLabel, frames: trimmed, durationMs: segmentDurationMs, fps });
        setSavedCount(n => n + 1);
        setInPoint(outPoint);
        setOutPoint(Math.min(totalMs, outPoint + (outPoint - inPoint)));
    };

    const handleInChange = (ms) => {
        setInPoint(Math.min(ms, outPoint - 100));
        setPlayHeadMs(Math.min(ms, outPoint - 100));
    };
    const handleOutChange = (ms) => {
        setOutPoint(Math.max(ms, inPoint + 100));
        setPlayHeadMs(Math.max(ms, inPoint + 100));
    };

    // Playback loop
    useEffect(() => {
        if (!isPlaying) {
            cancelAnimationFrame(animRef.current);
            return;
        }

        lastTimeRef.current = Date.now();
        const loop = () => {
            const now = Date.now();
            const delta = now - lastTimeRef.current;
            lastTimeRef.current = now;

            setPlayHeadMs(current => {
                const next = current + delta;
                if (next >= outPoint) { // auto constraint to loop points? Or just totalMs?
                    if (next >= totalMs) {
                        setIsPlaying(false);
                        return 0; // stop & reset
                    }
                }
                return next;
            });

            animRef.current = requestAnimationFrame(loop);
        };
        animRef.current = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(animRef.current);
    }, [isPlaying, outPoint, totalMs]);

    const formatMs = (ms) => `${(ms / 1000).toFixed(1)}s`;

    return (
        <div style={styles.root}>
            <div style={styles.header}>
                <h3 style={styles.heading}>
                    Review &amp; Annotate
                    {savedCount > 0 && <span style={styles.badge}>{savedCount} saved</span>}
                </h3>
                <button onClick={onDiscard} style={styles.recordNextBtn}>
                    {savedCount > 0 ? '✓ Done — Record Next Session' : '✕ Discard Session'}
                </button>
            </div>

            {/* Central ML features preview */}
            <div style={styles.previewContainer}>
                <div style={styles.centralPreviewBox}>
                    <LandmarksPreview 
                        session={session} 
                        timeMs={playHeadMs}
                    />
                </div>
            </div>
            
            {/* Playback Controls */}
            <div style={styles.playbackControls}>
                <button 
                    onClick={() => setIsPlaying(!isPlaying)} 
                    style={styles.playBtn}
                >
                    {isPlaying ? '⏸ Pause' : '▶ Play'}
                </button>
                <input 
                    type="range" 
                    min={0} 
                    max={totalMs} 
                    value={playHeadMs} 
                    onChange={(e) => {
                        setIsPlaying(false);
                        setPlayHeadMs(Number(e.target.value));
                    }}
                    style={{ flex: 1 }}
                />
                <div style={styles.timeLabel}>{formatMs(playHeadMs)} / {formatMs(totalMs)}</div>
            </div>

            {/* Pose graph with interactive IN/OUT markers */}
            <PoseGraph
                frames={session?.frames || []}
                inPoint={inPoint}
                outPoint={outPoint}
                onInChange={handleInChange}
                onOutChange={handleOutChange}
                interactive
            />

            {/* Range sliders */}
            <div style={styles.sliderRow}>
                <div style={styles.sliderGroup}>
                    <label style={{ ...styles.sliderLabel, color: '#4ade80' }}>
                        IN: {formatMs(inPoint)}
                    </label>
                    <input
                        type="range" min={0} max={totalMs} value={inPoint} step={33}
                        onChange={e => handleInChange(Number(e.target.value))}
                        style={styles.slider}
                    />
                </div>
                <div style={styles.sliderGroup}>
                    <label style={{ ...styles.sliderLabel, color: '#f87171' }}>
                        OUT: {formatMs(outPoint)}
                    </label>
                    <input
                        type="range" min={0} max={totalMs} value={outPoint} step={33}
                        onChange={e => handleOutChange(Number(e.target.value))}
                        style={styles.slider}
                    />
                </div>
            </div>

            <div style={styles.hint}>
                ↑ Drag sliders or click the pose graph to set IN/OUT points around a gesture.
                Duration: <strong style={{ color: '#e0e0ff' }}>{formatMs(outPoint - inPoint)}</strong>
            </div>

            {/* Label selector */}
            <div style={styles.labelRow}>
                {LABELS.map(l => (
                    <button
                        key={l.value}
                        onClick={() => setSelectedLabel(l.value)}
                        style={{
                            ...styles.labelBtn,
                            borderColor: selectedLabel === l.value ? l.color : '#333',
                            color: selectedLabel === l.value ? l.color : '#888',
                            background: selectedLabel === l.value ? `${l.color}18` : 'transparent',
                        }}
                    >
                        {l.label}
                    </button>
                ))}
            </div>

            <button onClick={handleSave} style={styles.saveBtn}>
                💾 Save Segment as "{selectedLabel}"
            </button>
        </div>
    );
}

const styles = {
    root: { display: 'flex', flexDirection: 'column', gap: 14 },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    heading: { margin: 0, fontSize: 16, color: '#e0e0ff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10 },
    badge: { background: '#4dd9ac', color: '#000', borderRadius: 12, padding: '2px 8px', fontSize: 12, fontWeight: 700 },
    recordNextBtn: {
        background: '#1a1a2e', border: '1px solid #444', color: '#e0e0ff',
        borderRadius: 6, padding: '6px 14px', cursor: 'pointer', fontSize: 13,
        fontWeight: 600, transition: 'all 0.2s',
    },
    previewContainer: { position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' },
    centralPreviewBox: { position: 'relative', width: 320, height: 320, background: '#0a0a18', borderRadius: 12, overflow: 'hidden' },
    playbackControls: { display: 'flex', alignItems: 'center', gap: 12, background: '#1a1a2e', padding: '10px 16px', borderRadius: 8 },
    playBtn: { background: '#2a2a3e', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: 4, cursor: 'pointer', fontWeight: 'bold' },
    timeLabel: { fontSize: 13, fontFamily: 'monospace', color: '#aaa', minWidth: 80, textAlign: 'right' },
    sliderRow: { display: 'flex', gap: 16, flexWrap: 'wrap' },
    sliderGroup: { flex: 1, minWidth: 120, display: 'flex', flexDirection: 'column', gap: 4 },
    sliderLabel: { fontSize: 12, fontWeight: 600, fontFamily: 'monospace' },
    slider: { width: '100%', accentColor: '#66cfff' },
    hint: { fontSize: 12, color: '#666', fontStyle: 'italic' },
    labelRow: { display: 'flex', flexWrap: 'wrap', gap: 8 },
    labelBtn: {
        padding: '6px 14px', borderRadius: 20, border: '1px solid', cursor: 'pointer',
        fontSize: 13, fontWeight: 500, transition: 'all 0.15s', background: 'transparent',
    },
    saveBtn: {
        padding: '12px 24px', background: 'linear-gradient(135deg, #1e4080, #0d6efd)',
        color: '#fff', border: 'none', borderRadius: 10, fontSize: 14,
        fontWeight: 700, cursor: 'pointer', alignSelf: 'flex-start',
    },
};
