/**
 * PoseGraph
 * 
 * Inline SVG time-series of pitch, yaw and roll for reviewing recording quality.
 * Optionally displays IN/OUT range markers for trimming.
 *
 * @param {Object} props
 * @param {Array} props.frames - Array of { t, pose: [pitch, yaw, roll, ...] }
 * @param {number} [props.inPoint=0] - IN point in ms
 * @param {number} [props.outPoint] - OUT point in ms (default: last frame)
 * @param {Function} [props.onInChange] - Called with new in-point ms
 * @param {Function} [props.onOutChange] - Called with new out-point ms
 * @param {boolean} [props.interactive=false] - Show draggable IN/OUT handles
 */
export function PoseGraph({ frames = [], inPoint = 0, outPoint, onInChange, onOutChange, interactive = false }) {
    if (!frames || frames.length < 2) {
        return (
            <div style={styles.empty}>No pose data to display</div>
        );
    }

    const W = 600;
    const H = 100;
    const PAD = 2;

    const totalMs = frames[frames.length - 1].t || 1;
    const outMs = outPoint ?? totalMs;

    // Compute min/max across pitch+yaw+roll for scaling
    let minV = Infinity, maxV = -Infinity;
    for (const f of frames) {
        const [pitch, yaw, roll] = f.pose || [0, 0, 0];
        minV = Math.min(minV, pitch, yaw, roll);
        maxV = Math.max(maxV, pitch, yaw, roll);
    }
    const range = (maxV - minV) || 1;

    const toX = (t) => PAD + ((t / totalMs) * (W - 2 * PAD));
    const toY = (v) => H - PAD - (((v - minV) / range) * (H - 2 * PAD));

    const buildPath = (index) => {
        return frames.map((f, i) => {
            const x = toX(f.t);
            const y = toY((f.pose || [])[index] || 0);
            return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
        }).join(' ');
    };

    const inX = toX(inPoint);
    const outX = toX(outMs);

    const handleDrag = (e, setter, getMs) => {
        if (!interactive || !setter) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        setter(Math.round(ratio * totalMs));
    };

    return (
        <div style={styles.wrapper}>
            <svg
                viewBox={`0 0 ${W} ${H}`}
                style={styles.svg}
                onClick={interactive ? (e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = (e.clientX - rect.left) / rect.width;
                    const ms = Math.round(ratio * totalMs);
                    // Click closer to the in-handle vs out-handle
                    const distIn = Math.abs(ms - inPoint);
                    const distOut = Math.abs(ms - outMs);
                    if (distIn < distOut && onInChange) onInChange(ms);
                    else if (onOutChange) onOutChange(ms);
                } : undefined}
            >
                {/* Zero baseline */}
                <line x1={PAD} y1={toY(0)} x2={W - PAD} y2={toY(0)} stroke="#ffffff22" strokeWidth="0.5" />

                {/* IN/OUT shaded region */}
                <rect x={inX} y={0} width={outX - inX} height={H} fill="#66ccff11" />

                {/* Pitch (teal), Yaw (orange), Roll (purple) */}
                <path d={buildPath(0)} fill="none" stroke="#4dd9ac" strokeWidth="1.2" />
                <path d={buildPath(1)} fill="none" stroke="#f4a261" strokeWidth="1.2" />
                <path d={buildPath(2)} fill="none" stroke="#c77dff" strokeWidth="1.2" />

                {/* IN marker */}
                <line x1={inX} y1={0} x2={inX} y2={H} stroke="#4ade80" strokeWidth="1.5" />
                {/* OUT marker */}
                <line x1={outX} y1={0} x2={outX} y2={H} stroke="#f87171" strokeWidth="1.5" />
            </svg>
            <div style={styles.legend}>
                <span style={styles.legendItem}>
                    <span style={{ ...styles.dot, background: '#4dd9ac' }} /> Pitch
                </span>
                <span style={styles.legendItem}>
                    <span style={{ ...styles.dot, background: '#f4a261' }} /> Yaw
                </span>
                <span style={styles.legendItem}>
                    <span style={{ ...styles.dot, background: '#c77dff' }} /> Roll
                </span>
                {interactive && (
                    <span style={{ ...styles.legendItem, marginLeft: 'auto', fontSize: 11, opacity: 0.7 }}>
                        Click graph to move IN/OUT markers
                    </span>
                )}
            </div>
        </div>
    );
}

const styles = {
    wrapper: { width: '100%', display: 'flex', flexDirection: 'column', gap: 4 },
    svg: { width: '100%', height: 100, cursor: 'crosshair', borderRadius: 6, background: '#0d0d1a' },
    legend: { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' },
    legendItem: { display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#aaa' },
    dot: { width: 8, height: 8, borderRadius: '50%', display: 'inline-block' },
    empty: { color: '#555', fontStyle: 'italic', fontSize: 13, padding: '12px 0' },
};
