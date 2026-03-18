import React, { useState, useCallback } from 'react';
import { SessionRecorder } from './SessionRecorder';
import { TimelineScrubber } from './TimelineScrubber';
import { DatasetBrowser } from './DatasetBrowser';
import { datasetStore } from '../../services/studio/datasetStore';

const STEPS = {
    RECORD: 'record',
    REVIEW: 'review',
};

/**
 * AnnotationStudio
 *
 * Main shell for the Studio data-collection workflow.
 * Implements the "Record → Review & Trim → Label → Save" pipeline.
 *
 * Route: /studio
 */
export function AnnotationStudio() {
    const [step, setStep] = useState(STEPS.RECORD);
    const [session, setSession] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [saveError, setSaveError] = useState(null);

    const handleSessionComplete = useCallback((completedSession) => {
        setSession(completedSession);
        setStep(STEPS.REVIEW);
    }, []);

    const handleSaveSegment = useCallback(async (segmentData) => {
        setSaveError(null);
        try {
            await datasetStore.saveRecording({
                label: segmentData.label,
                frames: segmentData.frames,
                duration_ms: segmentData.durationMs,
                frame_count: segmentData.frames.length,
                fps: segmentData.fps,
            });
            setRefreshTrigger(n => n + 1);
        } catch (e) {
            setSaveError(String(e));
        }
    }, []);

    const handleDiscard = useCallback(() => {
        setSession(null);
        setStep(STEPS.RECORD);
    }, []);

    return (
        <div style={styles.root}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.logo}>
                    <span style={styles.logoEye}>◎</span>
                    <span style={styles.logoText}>Subliminal</span>
                    <span style={styles.logoSeparator}>/</span>
                    <span style={styles.logoStudio}>Studio</span>
                </div>
                <div style={styles.stepIndicator}>
                    <StepDot active={step === STEPS.RECORD} done={step === STEPS.REVIEW} label="Record" />
                    <div style={styles.stepLine} />
                    <StepDot active={step === STEPS.REVIEW} done={false} label="Review & Label" />
                </div>
            </div>

            {/* Main content: 2-column layout */}
            <div style={styles.layout}>
                {/* Left panel: Record → Review */}
                <div style={styles.mainPanel}>
                    {step === STEPS.RECORD && (
                        <AnnotationSection
                            title="Step 1 — Record Session"
                            description="Record a continuous 10–30s session. You will label specific gestures afterwards in the review step."
                        >
                            <SessionRecorder onSessionComplete={handleSessionComplete} />
                        </AnnotationSection>
                    )}

                    {step === STEPS.REVIEW && session && (
                        <AnnotationSection
                            title="Step 2 — Review & Annotate"
                            description="Scrub through the timeline. Set IN/OUT markers around each gesture, pick a label, and save. You can save multiple segments from one session."
                        >
                            {saveError && <div style={styles.errorBanner}>{saveError}</div>}
                            <TimelineScrubber
                                session={session}
                                onSaveSegment={handleSaveSegment}
                                onDiscard={handleDiscard}
                            />
                        </AnnotationSection>
                    )}
                </div>

                {/* Right panel: Dataset browser (always visible) */}
                <div style={styles.sidePanel}>
                    <AnnotationSection
                        title="Dataset"
                        description="Saved segments. Click a card to preview its pose graph."
                    >
                        <DatasetBrowser refreshTrigger={refreshTrigger} />
                    </AnnotationSection>
                </div>
            </div>
        </div>
    );
}

// --- Small layout helpers ---

function AnnotationSection({ title, description, children }) {
    return (
        <div style={sectionStyles.root}>
            <div style={sectionStyles.titleRow}>
                <h2 style={sectionStyles.title}>{title}</h2>
                {description && <p style={sectionStyles.desc}>{description}</p>}
            </div>
            {children}
        </div>
    );
}

function StepDot({ active, done, label }) {
    return (
        <div style={stepStyles.wrapper}>
            <div style={{
                ...stepStyles.dot,
                background: active ? '#66cfff' : done ? '#4dd9ac' : '#222',
                border: `2px solid ${active ? '#66cfff' : done ? '#4dd9ac' : '#444'}`,
            }}>
                {done && '✓'}
            </div>
            <span style={{ ...stepStyles.label, color: active ? '#e0e0ff' : '#666' }}>{label}</span>
        </div>
    );
}

const styles = {
    root: {
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #06060f 0%, #0a0a1f 100%)',
        fontFamily: "'Inter', system-ui, sans-serif",
        color: '#e0e0ff',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'clip',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 28px',
        borderBottom: '1px solid #1a1a2e',
        background: '#08081a',
    },
    logo: { display: 'flex', alignItems: 'center', gap: 8 },
    logoEye: { fontSize: 22, color: '#66cfff' },
    logoText: { fontSize: 16, fontWeight: 700, color: '#e0e0ff' },
    logoSeparator: { color: '#333', fontSize: 18 },
    logoStudio: { fontSize: 16, fontWeight: 400, color: '#66cfff', letterSpacing: 2, textTransform: 'uppercase' },
    stepIndicator: { display: 'flex', alignItems: 'center', gap: 0 },
    stepLine: { width: 40, height: 1, background: '#2a2a3e', margin: '0 6px' },
    layout: {
        display: 'grid',
        gridTemplateColumns: '1fr 360px',
        gap: 0,
        flex: 1,
        overflow: 'hidden',
    },
    mainPanel: {
        padding: 24,
        overflowY: 'auto',
        borderRight: '1px solid #1a1a2e',
    },
    sidePanel: {
        padding: 24,
        overflowY: 'auto',
        background: '#07071a',
    },
    errorBanner: {
        background: '#3a1a1a', border: '1px solid #a33', borderRadius: 8,
        padding: '8px 12px', fontSize: 13, color: '#f88', marginBottom: 8,
    },
};

const sectionStyles = {
    root: { display: 'flex', flexDirection: 'column', gap: 14 },
    titleRow: { display: 'flex', flexDirection: 'column', gap: 4 },
    title: { margin: 0, fontSize: 15, fontWeight: 700, color: '#e0e0ff', textTransform: 'uppercase', letterSpacing: 1 },
    desc: { margin: 0, fontSize: 13, color: '#666', lineHeight: 1.5 },
};

const stepStyles = {
    wrapper: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 },
    dot: { width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#000', fontWeight: 700 },
    label: { fontSize: 11, fontWeight: 600, letterSpacing: 0.5 },
};
