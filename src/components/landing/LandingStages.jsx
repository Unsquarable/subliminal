import React from 'react';
import { DynamicEyeLogo } from '../DynamicEyeLogo.jsx';
import { PERSON_PALETTES } from '../../services/vision/MultiFaceTracker.js';

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * 1. Hero Stage: Real Subliminal DynamicEyeLogo above an abstracted non-verbal presence card.
 * Cycles through: reading -> eye contact -> thinking dilation -> gentle blink.
 */
export const HeroEyeStage = ({ time = 0 }) => {
    const cycle = (time % 10) / 10; // 0..1 over 10s
    let gazeX = 0.5;
    let gazeY = 0.5;
    let pupilScale = 1.05;
    let emotion = 'curious';
    let isBlinking = false;
    let caption = 'Meeting your gaze on-device…';
    let lineProgress = 1;
    let activeTag = 'Reading';

    if (cycle < 0.35) {
        const p = cycle / 0.35;
        gazeX = 0.28 + easeInOut(p) * 0.44;
        gazeY = 0.72;
        pupilScale = 1.02;
        emotion = 'focused';
        lineProgress = 0.25 + p * 0.75;
        activeTag = 'Reading';
        caption = 'Waiting patiently while you read…';
    } else if (cycle < 0.6) {
        const p = (cycle - 0.35) / 0.25;
        gazeX = 0.72 - easeInOut(p) * 0.22;
        gazeY = 0.72 - easeInOut(p) * 0.24;
        pupilScale = 1.12 + p * 0.12;
        emotion = 'warm';
        activeTag = 'Eye Contact';
        caption = 'Eye contact sensed — ready for feedback…';
    } else if (cycle < 0.85) {
        const p = (cycle - 0.6) / 0.25;
        gazeX = 0.5 + Math.sin(p * Math.PI * 2) * 0.08;
        gazeY = 0.44;
        pupilScale = 1.25 + Math.sin(p * Math.PI) * 0.22;
        emotion = 'happy';
        activeTag = 'Micro-Smile';
        caption = 'Sensing micro-smile & adapting locally…';
    } else {
        const p = (cycle - 0.85) / 0.15;
        isBlinking = p > 0.32 && p < 0.66;
        gazeX = 0.5;
        gazeY = 0.48;
        pupilScale = 1.05;
        emotion = 'warm';
        activeTag = 'Present';
        caption = 'No typing. No speaking. Just presence.';
    }

    return (
        <div className="sl-stage-card is-hero">
            <div
                className="sl-stage-svg-box"
                style={{ flexDirection: 'column', gap: '1.15rem', padding: '1.75rem 1.4rem 1.25rem' }}
            >
                {/* Authentic Subliminal Eye component */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        filter: `drop-shadow(0 12px 30px ${PERSON_PALETTES[0].glow})`
                    }}
                >
                    <DynamicEyeLogo
                        id="landing-hero-eye"
                        size={140}
                        isFocused={true}
                        isOpen={true}
                        isCameraOn={false}
                        palette={PERSON_PALETTES[0]}
                        mirrorSignals={false}
                        gazeTarget={{ x: gazeX, y: gazeY }}
                        pupilScaleOverride={pupilScale}
                        animationState={{
                            parameters: {
                                isBlinking,
                                emotion,
                                emotionActive: true,
                                emotionConfidence: 0.9
                            }
                        }}
                    />
                </div>

                {/* Abstracted Dialogue / Presence Card below */}
                <svg viewBox="0 0 200 80" style={{ maxWidth: '240px' }} aria-label="Abstracted non-verbal response strip">
                    <rect
                        x="2"
                        y="2"
                        width="196"
                        height="76"
                        rx="16"
                        fill="#18132d"
                        stroke="rgba(192,132,252,0.28)"
                        strokeWidth="1"
                    />
                    <rect x="18" y="18" width="164" height="6" rx="3" fill="#c4b5fd" fillOpacity="0.25" />
                    <rect
                        x="18"
                        y="18"
                        width={164 * clamp01(lineProgress)}
                        height="6"
                        rx="3"
                        fill="#e9d5ff"
                        fillOpacity="0.9"
                    />
                    <rect x="18" y="33" width="124" height="6" rx="3" fill="#c4b5fd" fillOpacity="0.22" />
                    <rect
                        x="18"
                        y="33"
                        width={124 * clamp01((lineProgress - 0.35) / 0.65)}
                        height="6"
                        rx="3"
                        fill="#c4b5fd"
                        fillOpacity="0.72"
                    />
                    <rect
                        x="18"
                        y="50"
                        width="86"
                        height="17"
                        rx="8.5"
                        fill="rgba(168,85,247,0.2)"
                        stroke="rgba(192,132,252,0.4)"
                        strokeWidth="0.75"
                    />
                    <circle cx="29" cy="58.5" r="2.8" fill="#34d399" />
                    <text x="37" y="61.5" fill="#e9d5ff" fontSize="8.2" fontWeight="600">
                        {activeTag}
                    </text>
                    <text x="180" y="61.5" textAnchor="end" fill="#a69ec0" fontSize="7.5" fontFamily="monospace">
                        ON-DEVICE
                    </text>
                </svg>
            </div>
            <div className="sl-stage-caption">{caption}</div>
        </div>
    );
};

/**
 * 2. The Mirror Stage (Core Basics): 3 authentic DynamicEyeLogo instances
 * mimicking user gaze/blinks in zero-overlap spatial slots + 60s Ghost Memory re-ID.
 */
export const MirrorStage = ({ time = 0 }) => {
    const cycle = (time % 10) / 10;
    const ghosting = cycle >= 0.45 && cycle < 0.75;
    const blinkNow = (time % 4.2) > 3.95;
    const gx = 0.5 + Math.sin(time * 1.1) * 0.24;
    const gy = 0.5 + Math.cos(time * 0.8) * 0.14;

    const caption = ghosting
        ? 'Person steps away — 60s Ghost Memory holds their Mint palette…'
        : cycle >= 0.75
            ? 'Returned & re-identified via 18D geometry — exact palette restored.'
            : 'Mirrors your gaze, blinks & expression live — up to 4 people.';

    const people = [
        {
            id: 'landing-mirror-p2',
            palette: PERSON_PALETTES[1], // Magenta
            size: 76,
            label: 'P2',
            opacity: 0.86,
            emotion: 'curious',
            gaze: { x: 1 - gx, y: gy },
            ghost: false
        },
        {
            id: 'landing-mirror-main',
            palette: PERSON_PALETTES[0], // Violet (Main)
            size: 108,
            label: 'Mirror · Main',
            opacity: 1,
            emotion: 'happy',
            gaze: { x: gx, y: gy },
            ghost: false
        },
        {
            id: 'landing-mirror-p3',
            palette: PERSON_PALETTES[2], // Mint
            size: 76,
            label: ghosting ? 'Ghost 60s' : 'P3',
            opacity: ghosting ? 0.22 : 0.9,
            emotion: 'neutral',
            gaze: { x: gx, y: 0.5 },
            ghost: ghosting
        }
    ];

    return (
        <div className="sl-stage-card">
            <div
                className="sl-stage-svg-box"
                style={{
                    minHeight: '210px',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '1.5rem 1rem'
                }}
            >
                {people.map((p) => (
                    <div
                        key={p.id}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.55rem',
                            opacity: p.opacity,
                            transition: 'opacity 0.5s ease'
                        }}
                    >
                        <div
                            style={{
                                padding: '6px',
                                borderRadius: '999px',
                                border: p.ghost ? `1px dashed ${p.palette.iris}` : '1px solid transparent',
                                filter: p.ghost ? 'none' : `drop-shadow(0 8px 20px ${p.palette.glow})`
                            }}
                        >
                            <DynamicEyeLogo
                                id={p.id}
                                size={p.size}
                                isFocused={true}
                                isOpen={!p.ghost}
                                isCameraOn={false}
                                palette={p.palette}
                                mirrorSignals={false}
                                gazeTarget={p.gaze}
                                pupilScaleOverride={1.06}
                                animationState={{
                                    parameters: {
                                        isBlinking: blinkNow && p.id === 'landing-mirror-main',
                                        emotion: p.emotion,
                                        emotionActive: true,
                                        emotionConfidence: 0.85
                                    }
                                }}
                            />
                        </div>
                        <span
                            style={{
                                fontSize: '0.72rem',
                                fontFamily: 'monospace',
                                fontWeight: 650,
                                color: p.palette.stops[0]
                            }}
                        >
                            {p.label}
                        </span>
                    </div>
                ))}
            </div>
            <div className="sl-stage-caption">{caption}</div>
        </div>
    );
};

/**
 * 3. Oracle Showcase Stage: Real DynamicEyeLogo + 3-step zero-input local AI loop.
 */
export const OracleStage = ({ time = 0 }) => {
    const cycle = (time % 9) / 9;
    const activeStep = cycle < 0.33 ? 0 : cycle < 0.66 ? 1 : 2;
    const captions = [
        'Local AI crafts a gentle, short prompt…',
        'Reads your nod, smile, or pause — zero typing…',
        'Updates private IndexedDB memory on-device.'
    ];

    return (
        <div className="sl-stage-card">
            <div
                className="sl-stage-svg-box"
                style={{ flexDirection: 'column', gap: '0.75rem', padding: '1.15rem 1.15rem 0.9rem' }}
            >
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.2rem 0.7rem',
                        borderRadius: '999px',
                        background: 'rgba(168,85,247,0.16)',
                        border: '1px solid rgba(192,132,252,0.3)',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        color: '#e9d5ff'
                    }}
                >
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: '#34d399' }} />
                    WebGPU · Ollama Local
                </div>

                <div style={{ filter: `drop-shadow(0 8px 20px ${PERSON_PALETTES[0].glow})` }}>
                    <DynamicEyeLogo
                        id="landing-oracle-eye"
                        size={82}
                        isFocused={true}
                        isOpen={true}
                        isCameraOn={false}
                        palette={PERSON_PALETTES[0]}
                        mirrorSignals={false}
                        gazeTarget={{
                            x: 0.5 + Math.sin(time * 1.3) * 0.16,
                            y: activeStep === 1 ? 0.62 : 0.46
                        }}
                        pupilScaleOverride={activeStep === 2 ? 1.32 : 1.05}
                        animationState={{
                            parameters: {
                                isBlinking: false,
                                emotion: activeStep === 1 ? 'curious' : activeStep === 2 ? 'happy' : 'warm',
                                emotionActive: true,
                                emotionConfidence: 0.88
                            }
                        }}
                    />
                </div>

                <svg viewBox="0 0 300 62" aria-label="Speak, Sense, Learn local AI loop">
                    {[
                        { x: 6, title: '1. Speak', sub: 'Typewriter', color: '#a855f7' },
                        { x: 108, title: '2. Sense', sub: 'Nod · Smile', color: '#34d399' },
                        { x: 210, title: '3. Learn', sub: '18D Memory', color: '#818cf8' }
                    ].map((node, i) => {
                        const isActive = activeStep === i;
                        return (
                            <g key={node.title} transform={`translate(${node.x}, 4)`}>
                                <rect
                                    width="84"
                                    height="52"
                                    rx="13"
                                    fill={isActive ? 'rgba(168,85,247,0.18)' : '#141026'}
                                    stroke={isActive ? node.color : 'rgba(192,132,252,0.18)'}
                                    strokeWidth={isActive ? '1.4' : '0.9'}
                                />
                                <circle cx="15" cy="18" r="3.5" fill={node.color} fillOpacity={isActive ? 1 : 0.4} />
                                <text x="24" y="21" fill="#f4f2fa" fontSize="9.5" fontWeight="650">{node.title}</text>
                                <text x="12" y="38" fill="#a69ec0" fontSize="8.5">{node.sub}</text>
                            </g>
                        );
                    })}
                    <path d="M 93 30 L 105 30" stroke="#a855f7" strokeWidth="1.5" strokeOpacity="0.6" />
                    <path d="M 195 30 L 207 30" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.6" />
                </svg>
            </div>
            <div className="sl-stage-caption">{captions[activeStep]}</div>
        </div>
    );
};

/**
 * 4. Aware & Unaware Signals Stage (320x190): Dual-channel non-verbal telemetry.
 */
export const SignalsStage = ({ time = 0 }) => {
    const wavePts = Array.from({ length: 24 }, (_, i) => {
        const x = 14 + i * 5;
        const y = 26 + Math.sin(time * 2.4 + i * 0.45) * 7;
        return `${x},${y.toFixed(1)}`;
    }).join(' ');

    const smileFill = 32 + 48 * (0.5 + 0.5 * Math.sin(time * 1.5));
    const pupilScale = 7 + 3.5 * (0.5 + 0.5 * Math.sin(time * 1.1));
    const awareMode = Math.floor((time / 3.5) % 2) === 0;

    return (
        <div className="sl-stage-card">
            <div className="sl-stage-svg-box">
                <svg viewBox="0 0 320 190" aria-label="Aware versus Unaware non-verbal channels">
                    <g transform="translate(14, 16)">
                        <rect
                            width="140"
                            height="158"
                            rx="16"
                            fill="#141026"
                            stroke={awareMode ? '#a855f7' : 'rgba(192,132,252,0.18)'}
                            strokeWidth={awareMode ? '1.3' : '0.9'}
                        />
                        <rect x="12" y="12" width="56" height="16" rx="8" fill="rgba(168,85,247,0.22)" />
                        <text x="40" y="23" textAnchor="middle" fill="#e9d5ff" fontSize="8" fontWeight="700">AWARE</text>

                        <g transform="translate(14, 44)">
                            <rect width="112" height="28" rx="9" fill="rgba(255,255,255,0.03)" />
                            <circle cx="16" cy="14" r="5" fill="none" stroke="#c084fc" strokeWidth="1.4" />
                            <circle cx="16" cy="14" r="2" fill="#e9d5ff" />
                            <text x="28" y="17" fill="#f4f2fa" fontSize="9">Eye Contact</text>
                        </g>

                        <g transform="translate(14, 80)">
                            <rect width="112" height="28" rx="9" fill="rgba(255,255,255,0.03)" />
                            <path
                                d={`M 12 ${14 + Math.sin(time * 4) * 3} L 20 ${14 - Math.sin(time * 4) * 3}`}
                                stroke="#34d399"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                            <text x="28" y="17" fill="#f4f2fa" fontSize="9">Nod · Shake</text>
                        </g>

                        <g transform="translate(14, 116)">
                            <rect width="112" height="28" rx="9" fill="rgba(255,255,255,0.03)" />
                            <circle cx="16" cy="14" r="6" fill="none" stroke="rgba(192,132,252,0.25)" strokeWidth="2" />
                            <circle
                                cx="16"
                                cy="14"
                                r="6"
                                fill="none"
                                stroke="#818cf8"
                                strokeWidth="2"
                                strokeDasharray="38"
                                strokeDashoffset={38 * (1 - ((time * 0.25) % 1))}
                            />
                            <text x="28" y="17" fill="#f4f2fa" fontSize="9">Gaze Dwell</text>
                        </g>
                    </g>

                    <g transform="translate(166, 16)">
                        <rect
                            width="140"
                            height="158"
                            rx="16"
                            fill="#141026"
                            stroke={!awareMode ? '#34d399' : 'rgba(192,132,252,0.18)'}
                            strokeWidth={!awareMode ? '1.3' : '0.9'}
                        />
                        <rect x="12" y="12" width="68" height="16" rx="8" fill="rgba(52,211,153,0.18)" />
                        <text x="46" y="23" textAnchor="middle" fill="#a7f3d0" fontSize="8" fontWeight="700">UNAWARE</text>

                        <g transform="translate(0, 34)">
                            <polyline points={wavePts} fill="none" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round" />
                            <text x="14" y="45" fill="#a69ec0" fontSize="7.8">Breathing &amp; Blink Rhythm</text>
                        </g>

                        <g transform="translate(14, 90)">
                            <circle cx="14" cy="14" r="11" fill="none" stroke="rgba(168,85,247,0.45)" strokeWidth="1" />
                            <circle cx="14" cy="14" r={pupilScale} fill="#a855f7" fillOpacity="0.65" />
                            <text x="32" y="13" fill="#f4f2fa" fontSize="8.8">Pupil Dilation</text>
                            <text x="32" y="23" fill="#a69ec0" fontSize="7.5">Cognitive Load</text>
                        </g>

                        <g transform="translate(14, 128)">
                            <rect width="112" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
                            <rect width={smileFill} height="6" rx="3" fill="#f472b6" />
                            <text x="0" y="18" fill="#a69ec0" fontSize="7.8">Micro-Smile · Chin Rest</text>
                        </g>
                    </g>
                </svg>
            </div>
            <div className="sl-stage-caption">
                {awareMode
                    ? 'Aware: deliberate eye contact, nods, and card choices.'
                    : 'Unaware: pupil dilation, breathing, micro-smiles & reactive hands.'}
            </div>
        </div>
    );
};

/**
 * 5. Card Games Stage (320x190): 3 wide-spread cards with gaze+yaw scan pause & dwell lock-in.
 */
export const CardGamesStage = ({ time = 0 }) => {
    const cycle = (time % 9) / 9;
    let cursorX = 160;
    let focusedIdx = -1;
    let dwell = 0;
    let caption = 'Exploring freely — dwell pauses while scanning…';

    if (cycle < 0.35) {
        const p = cycle / 0.35;
        cursorX = Math.max(54, Math.min(266, 62 + Math.sin(p * Math.PI * 1.6) * 96 + 40));
        focusedIdx = cursorX < 115 ? 0 : cursorX > 205 ? 2 : 1;
        dwell = 0;
        caption = 'Scanning cards — dwell stays paused…';
    } else if (cycle < 0.82) {
        const p = (cycle - 0.35) / 0.47;
        cursorX = 252;
        focusedIdx = 2;
        dwell = p;
        caption = 'Settling on "The Horizon" — locking choice…';
    } else {
        cursorX = 252;
        focusedIdx = 2;
        dwell = 1;
        caption = 'Selected hands-free by gaze + head yaw.';
    }

    const cards = [
        { x: 24, title: 'Window', color: '#818cf8' },
        { x: 118, title: 'Lantern', color: '#f59e0b' },
        { x: 212, title: 'Horizon', color: '#34d399' }
    ];

    return (
        <div className="sl-stage-card">
            <div className="sl-stage-svg-box">
                <svg viewBox="0 0 320 190" aria-label="Three visual tarot and story cards selected by gaze">
                    {cards.map((c, idx) => {
                        const isFocused = focusedIdx === idx;
                        const isLocked = idx === 2 && dwell >= 1;
                        return (
                            <g key={c.title} transform={`translate(${c.x}, ${isFocused ? 20 : 28})`}>
                                <rect
                                    width="84"
                                    height="120"
                                    rx="14"
                                    fill={isLocked ? 'rgba(52,211,153,0.16)' : '#151129'}
                                    stroke={isFocused ? c.color : 'rgba(192,132,252,0.22)'}
                                    strokeWidth={isFocused ? '1.8' : '1'}
                                />
                                <circle cx="42" cy="52" r="18" fill={c.color} fillOpacity="0.16" stroke={c.color} strokeOpacity="0.6" strokeWidth="1" />
                                <circle cx="42" cy="52" r="6" fill={c.color} fillOpacity="0.85" />
                                <text x="42" y="92" textAnchor="middle" fill="#f4f2fa" fontSize="9.5" fontWeight="600">{c.title}</text>
                                <rect x="14" y="103" width="56" height="4" rx="2" fill="rgba(255,255,255,0.1)" />
                                {isFocused && dwell > 0 && (
                                    <rect x="14" y="103" width={56 * dwell} height="4" rx="2" fill={c.color} />
                                )}
                            </g>
                        );
                    })}
                    <line x1="36" y1="168" x2="284" y2="168" stroke="rgba(192,132,252,0.2)" strokeWidth="2" strokeLinecap="round" />
                    <circle cx={cursorX} cy="168" r="6" fill="#a855f7" fillOpacity="0.35" />
                    <circle cx={cursorX} cy="168" r="3" fill="#e9d5ff" />
                </svg>
            </div>
            <div className="sl-stage-caption">{caption}</div>
        </div>
    );
};

/**
 * 6. Adaptive Pacing & Episodes Studio Stage (320x190).
 */
export const AdaptivePacingStage = ({ time = 0 }) => {
    const cycle = (time % 8) / 8;
    const isEyeReturn = cycle >= 0.55;
    const progress = clamp01(cycle / 0.72);
    const sliderPos = 55 + Math.sin(time * 1.2) * 24;

    return (
        <div className="sl-stage-card">
            <div className="sl-stage-svg-box">
                <svg viewBox="0 0 320 190" aria-label="Adaptive pacing timeline and Episodes Finetuning Studio">
                    <rect x="20" y="18" width="166" height="44" rx="12" fill={isEyeReturn ? 'rgba(52,211,153,0.16)' : 'rgba(168,85,247,0.09)'} stroke={isEyeReturn ? '#34d399' : 'rgba(192,132,252,0.22)'} strokeWidth="1" />
                    <text x="32" y="36" fill="#e9d5ff" fontSize="8.5" fontWeight="650">EYE ZONE</text>
                    <text x="32" y="50" fill={isEyeReturn ? '#a7f3d0' : '#a69ec0'} fontSize="8">
                        {isEyeReturn ? 'Eye Contact Return ✓' : 'Waiting for glance up'}
                    </text>

                    <rect x="20" y="72" width="166" height="44" rx="12" fill={!isEyeReturn ? 'rgba(56,189,248,0.12)' : 'rgba(255,255,255,0.03)'} stroke={!isEyeReturn ? '#38bdf8' : 'rgba(192,132,252,0.16)'} strokeWidth="1" />
                    <text x="32" y="90" fill="#e9d5ff" fontSize="8.5" fontWeight="650">TEXT ZONE</text>
                    <text x="32" y="104" fill="#a69ec0" fontSize="8">
                        {!isEyeReturn ? 'Reading — gate holds open' : 'Finished reading'}
                    </text>

                    <circle cx="166" cy={isEyeReturn ? 40 : 94} r="5.5" fill={isEyeReturn ? '#34d399' : '#38bdf8'} />

                    <g transform="translate(202, 18)">
                        <rect width="98" height="98" rx="12" fill="#141026" stroke="rgba(192,132,252,0.2)" strokeWidth="0.9" />
                        <text x="10" y="20" fill="#c4b5fd" fontSize="7.8" fontFamily="monospace">oracleParams</text>
                        {[38, 58, 78].map((y, idx) => (
                            <g key={y}>
                                <line x1="12" y1={y} x2="86" y2={y} stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round" />
                                <circle cx={idx === 0 ? sliderPos : idx === 1 ? 46 : 68} cy={y} r="4.5" fill={idx === 0 ? '#34d399' : '#a855f7'} />
                            </g>
                        ))}
                    </g>

                    <rect x="20" y="136" width="280" height="32" rx="11" fill="#141026" stroke="rgba(192,132,252,0.18)" strokeWidth="0.8" />
                    <rect x="32" y="150" width="256" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
                    <rect x="32" y="150" width={256 * progress} height="5" rx="2.5" fill={isEyeReturn ? '#34d399' : '#a855f7'} />
                    <text x="32" y="146" fill="#a69ec0" fontSize="7.5" fontFamily="monospace">
                        {isEyeReturn ? 'CONFIRMED · eye_contact_return' : 'EXTENDING · actively_reading'}
                    </text>
                </svg>
            </div>
            <div className="sl-stage-caption">
                {isEyeReturn
                    ? 'Looking back at the eye naturally closes the reading gate.'
                    : 'Tune every episode live and save to static oracleParams.json.'}
            </div>
        </div>
    );
};
