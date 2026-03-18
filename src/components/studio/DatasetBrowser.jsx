import React, { useEffect, useState } from 'react';
import { datasetStore } from '../../services/studio/datasetStore';
import { PoseGraph } from './PoseGraph';

const LABEL_COLORS = {
    nod: '#4dd9ac', shake: '#f4a261', tilt: '#c77dff',
    wobble: '#66cfff', idle: '#888', talking: '#f1c40f',
};

/**
 * DatasetBrowser
 *
 * Displays all saved, trimmed segments from IndexedDB.
 * Groups them by label with count badges.
 * Allows individuals to be deleted or previewed.
 * Provides bulk ZIP export.
 *
 * @param {Object} props
 * @param {number} props.refreshTrigger - Increment to force a refresh after saves
 */
export function DatasetBrowser({ refreshTrigger = 0 }) {
    const [recordings, setRecordings] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [exporting, setExporting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        datasetStore.getAll()
            .then(setRecordings)
            .catch(e => setError(String(e)));
    }, [refreshTrigger]);

    const handleDelete = async (id) => {
        if (!confirm('Delete this recording?')) return;
        await datasetStore.deleteRecording(id);
        setRecordings(prev => prev.filter(r => r.id !== id));
        if (selectedId === id) setSelectedId(null);
    };

    const handleExportAll = async () => {
        try {
            setExporting(true);
            await datasetStore.exportZip();
        } catch (e) {
            setError(String(e));
        } finally {
            setExporting(false);
        }
    };

    const handleClearAll = async () => {
        if (!confirm(`Delete all ${recordings.length} recordings? This cannot be undone.`)) return;
        await datasetStore.clearAll();
        setRecordings([]);
        setSelectedId(null);
    };

    // Group by label
    const byLabel = {};
    for (const r of recordings) {
        if (!byLabel[r.label]) byLabel[r.label] = [];
        byLabel[r.label].push(r);
    }

    const selectedRec = recordings.find(r => r.id === selectedId);

    if (recordings.length === 0) {
        return (
            <div style={styles.empty}>
                <div style={styles.emptyIcon}>📭</div>
                <div>No segments saved yet.</div>
                <div style={{ color: '#555', fontSize: 13 }}>Record a session and annotate some gestures above.</div>
            </div>
        );
    }

    return (
        <div style={styles.root}>
            {/* Summary chips by label */}
            <div style={styles.summaryRow}>
                {Object.entries(byLabel).map(([label, recs]) => (
                    <div key={label} style={{ ...styles.chip, borderColor: LABEL_COLORS[label] || '#444' }}>
                        <span style={{ color: LABEL_COLORS[label] || '#aaa', fontWeight: 700 }}>{label}</span>
                        <span style={styles.chipCount}>{recs.length}</span>
                    </div>
                ))}
                <div style={styles.totalsChip}>Total: {recordings.length}</div>
            </div>

            {/* Recordings grid */}
            <div style={styles.grid}>
                {recordings.map(r => (
                    <div
                        key={r.id}
                        onClick={() => setSelectedId(r.id === selectedId ? null : r.id)}
                        style={{
                            ...styles.card,
                            borderColor: selectedId === r.id
                                ? (LABEL_COLORS[r.label] || '#66cfff')
                                : '#2a2a3e',
                        }}
                    >
                        <div style={{ ...styles.cardLabel, color: LABEL_COLORS[r.label] || '#aaa' }}>
                            {r.label}
                        </div>
                        <div style={styles.cardMeta}>
                            {(r.duration_ms / 1000).toFixed(1)}s · {r.frame_count} frames
                        </div>
                        <div style={styles.cardTime}>
                            {new Date(r.created_at).toLocaleTimeString()}
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(r.id); }}
                            style={styles.deleteBtn}
                        >✕</button>
                    </div>
                ))}
            </div>

            {/* Pose preview for selected recording */}
            {selectedRec && (
                <div style={styles.preview}>
                    <div style={styles.previewTitle}>
                        Preview: <span style={{ color: LABEL_COLORS[selectedRec.label] || '#aaa' }}>
                            {selectedRec.label}
                        </span>
                        <span style={{ fontSize: 12, color: '#555', marginLeft: 10 }}>
                            {selectedRec.id}
                        </span>
                    </div>
                    <PoseGraph frames={selectedRec.frames} />
                </div>
            )}

            {error && <div style={styles.error}>{error}</div>}

            {/* Export actions */}
            <div style={styles.actions}>
                <button
                    onClick={handleExportAll}
                    disabled={exporting}
                    style={styles.exportBtn}
                >
                    {exporting ? '⏳ Packing…' : '📦 Export All as ZIP'}
                </button>
                <button onClick={handleClearAll} style={styles.clearBtn}>
                    🗑 Clear All
                </button>
            </div>
        </div>
    );
}

const styles = {
    root: { display: 'flex', flexDirection: 'column', gap: 16 },
    empty: { textAlign: 'center', color: '#777', padding: '32px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 },
    emptyIcon: { fontSize: 32 },
    summaryRow: { display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' },
    chip: {
        display: 'flex', alignItems: 'center', gap: 8,
        border: '1px solid', borderRadius: 20, padding: '4px 12px', fontSize: 13,
        background: '#0d0d1a',
    },
    chipCount: { color: '#e0e0ff', background: '#22223a', borderRadius: 10, padding: '0 6px', fontSize: 12, fontWeight: 700 },
    totalsChip: { marginLeft: 'auto', color: '#555', fontSize: 13 },
    grid: {
        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: 10,
    },
    card: {
        position: 'relative', background: '#0f0f1f', border: '1px solid',
        borderRadius: 10, padding: '10px 12px', cursor: 'pointer',
        transition: 'border-color 0.15s',
        display: 'flex', flexDirection: 'column', gap: 4,
    },
    cardLabel: { fontSize: 14, fontWeight: 700 },
    cardMeta: { fontSize: 12, color: '#888' },
    cardTime: { fontSize: 11, color: '#555' },
    deleteBtn: {
        position: 'absolute', top: 8, right: 8, background: 'transparent',
        border: 'none', color: '#555', cursor: 'pointer', fontSize: 13,
        lineHeight: 1, padding: 2,
    },
    preview: { background: '#0d0d1a', borderRadius: 10, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 },
    previewTitle: { fontSize: 13, color: '#aaa', display: 'flex', alignItems: 'center', gap: 4 },
    error: { background: '#3a1a1a', border: '1px solid #a33', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#f88' },
    actions: { display: 'flex', gap: 10, flexWrap: 'wrap' },
    exportBtn: {
        padding: '10px 20px', background: 'linear-gradient(135deg, #0d3b5e, #0072b5)',
        color: '#fff', border: 'none', borderRadius: 8, fontSize: 14,
        fontWeight: 600, cursor: 'pointer',
    },
    clearBtn: {
        padding: '10px 18px', background: 'transparent', color: '#888',
        border: '1px solid #444', borderRadius: 8, fontSize: 13, cursor: 'pointer',
    },
};
