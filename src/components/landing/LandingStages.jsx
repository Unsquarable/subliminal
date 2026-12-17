import React from 'react';

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * 1. Hero Stage (240x260): Stylized Subliminal Eye above an abstracted dialogue card.
 * Cycles through: reading -> eye contact -> thinking dilation -> warm response.
 */
export const HeroEyeStage = ({ time = 0 }) => {
    const cycle = (time % 10) / 10; // 0..1 over 10s
    let pupilX = 0;
    let pupilY = 0;
    let pupilR = 13;
    let blinkScaleY = 1;
    let ringOpacity = 0.25;
    let caption = 'Meeting your gaze on-device…';
    let lineProgress = 1;

    if (cycle < 0.35) {
        // Scanning / reading text below
        const p = cycle / 0.35;
        pupilX = -14 + easeInOut(p) * 28;
        pupilY = 10;
        pupilR = 12.5;
        lineProgress = 0.25 + p * 0.75;
        caption = 'Waiting patiently while you read…';
    } else if (cycle < 0.6) {
        // Eye contact return
        const p = (cycle - 0.35) / 0.25;
        pupilX = 14 * (1 - easeInOut(p));
        pupilY = 10 * (1 - easeInOut(p));
        pupilR = 13.5 + p * 2;
        ringOpacity = 0.35 + p * 0.45;
        caption = 'Eye contact sensed — ready for feedback…';
    } else if (cycle < 0.85) {
        // Thinking dilation
        const p = (cycle - 0.6) / 0.25;
        pupilX = Math.sin(p * Math.PI * 2) * 3;
        pupilY = -2;
        pupilR = 15.5 + Math.sin(p * Math.PI) * 3.5;
        ringOpacity = 0.75;
        caption = 'Sensing micro-smile & adapting locally…';
    } else {
        // Gentle blink & settle
        const p = (cycle - 0.85) / 0.15;
        blinkScaleY = p > 0.3 && p < 0.7 ? 0.12 : 1;
        pupilR = 13;
        ringOpacity = 0.4;
        caption = 'No typing. No speaking. Just presence.';
    }

    return (
        <div className="sl-stage-card is-hero">
            <div className="sl-stage-svg-box">
                <svg viewBox="0 0 240 248" aria-label="Animated Subliminal Eye reacting to gaze and reading">
                    <defs>
                        <radialGradient id="sl-hero-glow" cx="50%" cy="42%" r="50%">
                            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.32" />
                            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id="sl-iris-grad" cx="45%" cy="40%" r="60%">
                            <stop offset="0%" stopColor="#c084fc" />
                            <stop offset="65%" stopColor="#7c3aed" />
                            <stop offset="100%" stopColor="#3b0764" />
                        </radialGradient>
                    </defs>

                    {/* Ambient halo */}
                    <circle cx="120" cy="86" r="78" fill="url(#sl-hero-glow)" />
                    <circle
                        cx="120"
                        cy="86"
                        r={54 + ringOpacity * 8}
                        fill="none"
                        stroke="#a855f7"
                        strokeOpacity={ringOpacity * 0.45}
                        strokeWidth="1"
                        strokeDasharray="3 5"
                    />

                    {/* Expressive Eye */}
                    <g transform={`translate(120, 86) scale(1, ${blinkScaleY})`}>
                        <path
                            d="M -56 0 Q 0 -40 56 0 Q 0 40 -56 0 Z"
                            fill="#f4f2fa"
                            fillOpacity="0.96"
                            stroke="#c084fc"
                            strokeOpacity="0.45"
                            strokeWidth="1.5"
                        />
                        <g transform={`translate(${pupilX}, ${pupilY})`}>
                            <circle r="24" fill="url(#sl-iris-grad)" />
                            <circle r={pupilR} fill="#09090b" />
                            <circle cx="-6" cy="-6" r="4.2" fill="#ffffff" fillOpacity="0.9" />
                            <circle cx="5" cy="5" r="1.8" fill="#e9d5ff" fillOpacity="0.65" />
                        </g>
                    </g>

                    {/* Abstracted Dialogue / Presence Card below */}
                    <g transform="translate(26, 152)">
                        <rect
                            width="188"
                            height="76"
                            rx="16"
                            fill="#18132d"
                            stroke="rgba(192,132,252,0.28)"
                            strokeWidth="1"
                        />
                        {/* Prose bars */}
                        <rect x="18" y="18" width="152" height="6" rx="3" fill="#c4b5fd" fillOpacity="0.28" />
                        <rect
                            x="18"
                            y="18"
                            width={152 * clamp01(lineProgress)}
                            height="6"
                            rx="3"
                            fill="#e9d5ff"
                            fillOpacity="0.9"
                        />
                        <rect x="18" y="33" width="118" height="6" rx="3" fill="#c4b5fd" fillOpacity="0.25" />
                        <rect
                            x="18"
                            y="33"
                            width={118 * clamp01((lineProgress - 0.35) / 0.65)}
                            height="6"
                            rx="3"
                            fill="#c4b5fd"
                            fillOpacity="0.7"
                        />

                        {/* Live non-verbal pill */}
                        <rect
                            x="18"
                            y="50"
                            width="82"
                            height="16"
                            rx="8"
                            fill="rgba(168,85,247,0.2)"
                            stroke="rgba(192,132,252,0.4)"
                            strokeWidth="0.75"
                        />
                        <circle cx="28" cy="58" r="2.8" fill="#34d399" />
                        <text x="36" y="61" fill="#e9d5ff" fontSize="8" fontWeight="600">
                            {cycle >= 0.35 && cycle < 0.6 ? 'Eye Contact' : cycle >= 0.6 ? 'Micro-Smile' : 'Reading'}
                        </text>

                        <text x="170" y="61" textAnchor="end" fill="#a69ec0" fontSize="7.5" fontFamily="monospace">
                            LOCAL
                        </text>
                    </g>
                </svg>
            </div>
            <div className="sl-stage-caption">{caption}</div>
        </div>
    );
};

/**
 * 2. Oracle Stage (320x200): Zero-input local AI loop (Eye -> Prompt -> Reaction -> Belief).
 */
export const OracleStage = ({ time = 0 }) => {
    const cycle = (time % 9) / 9;
    const pulse = 0.5 + 0.5 * Math.sin(time * 3);
    const activeStep = cycle < 0.33 ? 0 : cycle < 0.66 ? 1 : 2;
    const captions = [
        'Local AI crafts a gentle, short prompt…',
        'Reads your nod, smile, or pause — zero typing…',
        'Updates private IndexedDB memory on-device.'
    ];

    return (
        <div className="sl-stage-card">
            <div className="sl-stage-svg-box">
                <svg viewBox="0 0 320 190" aria-label="Subliminal Oracle zero-input local AI loop">
                    {/* Top runtime badge */}
                    <rect x="92" y="10" width="136" height="20" rx="10" fill="rgba(168,85,247,0.16)" stroke="rgba(192,132,252,0.3)" strokeWidth="0.8" />
                    <circle cx="104" cy="20" r="3" fill="#34d399" />
                    <text x="113" y="23" fill="#e9d5ff" fontSize="8.5" fontWeight="600">WebGPU · Ollama Local</text>

                    {/* Mini Eye */}
                    <g transform="translate(160, 68)">
                        <circle r={24 + pulse * 4} fill="none" stroke="#a855f7" strokeOpacity={activeStep === 0 ? 0.55 : 0.2} strokeWidth="1" />
                        <path d="M -30 0 Q 0 -20 30 0 Q 0 20 -30 0 Z" fill="#f4f2fa" />
                        <circle cx={Math.sin(time * 1.4) * 5} cy={activeStep === 1 ? 3 : 0} r="11" fill="#7c3aed" />
                        <circle cx={Math.sin(time * 1.4) * 5} cy={activeStep === 1 ? 3 : 0} r={activeStep === 2 ? 7 : 5.5} fill="#09090b" />
                        <circle cx={Math.sin(time * 1.4) * 5 - 3} cy="-3" r="2" fill="#ffffff" />
                    </g>

                    {/* 3 Loop Nodes */}
                    {[
                        { x: 22, title: '1. Speak', sub: 'Typewriter', color: '#a855f7' },
                        { x: 118, title: '2. Sense', sub: 'Nod · Smile', color: '#34d399' },
                        { x: 214, title: '3. Learn', sub: '18D Memory', color: '#818cf8' }
                    ].map((node, i) => {
                        const isActive = activeStep === i;
                        return (
                            <g key={node.title} transform={`translate(${node.x}, 116)`}>
                                <rect
                                    width="84"
                                    height="54"
                                    rx="13"
                                    fill={isActive ? 'rgba(168,85,247,0.18)' : '#141026'}
                                    stroke={isActive ? node.color : 'rgba(192,132,252,0.18)'}
                                    strokeWidth={isActive ? '1.4' : '0.9'}
                                />
                                <circle cx="15" cy="18" r="3.5" fill={node.color} fillOpacity={isActive ? 1 : 0.4} />
                                <text x="24" y="21" fill="#f4f2fa" fontSize="9.5" fontWeight="650">{node.title}</text>
                                <text x="12" y="39" fill="#a69ec0" fontSize="8.5">{node.sub}</text>
                            </g>
                        );
                    })}

                    {/* Flow arrows */}
                    <path d="M 108 143 L 116 143" stroke="#a855f7" strokeWidth="1.5" strokeOpacity="0.6" />
                    <path d="M 204 143 L 212 143" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.6" />
                </svg>
            </div>
            <div className="sl-stage-caption">{captions[activeStep]}</div>
        </div>
    );
};

/**
 * 3. Aware & Unaware Signals Stage (320x200): Dual-channel non-verbal telemetry.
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
                    {/* Left panel: AWARE */}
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

                        {/* Eye contact icon */}
                        <g transform="translate(14, 44)">
                            <rect width="112" height="28" rx="9" fill="rgba(255,255,255,0.03)" />
                            <circle cx="16" cy="14" r="5" fill="none" stroke="#c084fc" strokeWidth="1.4" />
                            <circle cx="16" cy="14" r="2" fill="#e9d5ff" />
                            <text x="28" y="17" fill="#f4f2fa" fontSize="9">Eye Contact</text>
                        </g>

                        {/* Nod / Shake */}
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

                        {/* Gaze Dwell */}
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

                    {/* Right panel: UNAWARE */}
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

                        {/* Breathing / Heart wave */}
                        <g transform="translate(0, 34)">
                            <polyline points={wavePts} fill="none" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round" />
                            <text x="14" y="45" fill="#a69ec0" fontSize="7.8">Breathing &amp; Blink Rhythm</text>
                        </g>

                        {/* Pupil dilation */}
                        <g transform="translate(14, 90)">
                            <circle cx="14" cy="14" r="11" fill="none" stroke="rgba(168,85,247,0.45)" strokeWidth="1" />
                            <circle cx="14" cy="14" r={pupilScale} fill="#a855f7" fillOpacity="0.65" />
                            <text x="32" y="13" fill="#f4f2fa" fontSize="8.8">Pupil Dilation</text>
                            <text x="32" y="23" fill="#a69ec0" fontSize="7.5">Cognitive Load</text>
                        </g>

                        {/* Micro-expression & reactive hand */}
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
 * 4. Card Games Stage (320x200): 3 wide-spread cards with gaze+yaw scan pause & dwell lock-in.
 */
export const CardGamesStage = ({ time = 0 }) => {
    const cycle = (time % 9) / 9;
    let cursorX = 160;
    let focusedIdx = -1;
    let dwell = 0;
    let caption = 'Exploring freely — dwell pauses while scanning…';

    if (cycle < 0.35) {
        const p = cycle / 0.35;
        cursorX = 62 + Math.sin(p * Math.PI * 1.6) * 96 + 40;
        cursorX = Math.max(54, Math.min(266, cursorX));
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
                                {/* Minimal card emblem */}
                                <circle cx="42" cy="52" r="18" fill={c.color} fillOpacity="0.16" stroke={c.color} strokeOpacity="0.6" strokeWidth="1" />
                                <circle cx="42" cy="52" r="6" fill={c.color} fillOpacity="0.85" />
                                <text x="42" y="92" textAnchor="middle" fill="#f4f2fa" fontSize="9.5" fontWeight="600">{c.title}</text>

                                {/* Dwell bar */}
                                <rect x="14" y="103" width="56" height="4" rx="2" fill="rgba(255,255,255,0.1)" />
                                {isFocused && dwell > 0 && (
                                    <rect x="14" y="103" width={56 * dwell} height="4" rx="2" fill={c.color} />
                                )}
                            </g>
                        );
                    })}

                    {/* Gaze + Yaw focus cursor track */}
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
 * 5. Multi-Person Spatial Stage (320x200): 3 chromatic eyes, depth scaling & Ghost Memory re-ID.
 */
export const MultiPersonStage = ({ time = 0 }) => {
    const cycle = (time % 10) / 10;
    const ghosting = cycle >= 0.42 && cycle < 0.72;
    const mintOpacity = ghosting ? 0.22 : 1;
    const caption = ghosting
        ? 'Person departs — 60s Ghost Memory holds their Mint palette…'
        : cycle >= 0.72
            ? 'Returned & re-identified via 18D geometry — exact palette restored.'
            : 'Zero-overlap spatial slots with foreground depth scaling.';

    const eyes = [
        { x: 66, y: 92, scale: 0.82, color: '#ec4899', label: 'P2', opacity: 0.9 },
        { x: 160, y: 84, scale: 1.08, color: '#a855f7', label: 'Main', opacity: 1 },
        { x: 254, y: 92, scale: 0.82, color: '#34d399', label: ghosting ? 'Ghost 60s' : 'P3', opacity: mintOpacity }
    ];

    return (
        <div className="sl-stage-card">
            <div className="sl-stage-svg-box">
                <svg viewBox="0 0 320 190" aria-label="Multi-person spatial eye tracking with persistent color palettes">
                    {/* Discrete slot guides */}
                    {[66, 160, 254].map((x) => (
                        <line key={x} x1={x} y1="24" x2={x} y2="152" stroke="rgba(192,132,252,0.1)" strokeDasharray="3 4" />
                    ))}

                    {eyes.map((e, idx) => (
                        <g key={e.color} transform={`translate(${e.x}, ${e.y})`} opacity={e.opacity}>
                            <circle
                                r={34 * e.scale}
                                fill="none"
                                stroke={e.color}
                                strokeOpacity={idx === 2 && ghosting ? 0.8 : 0.35}
                                strokeDasharray={idx === 2 && ghosting ? '4 4' : 'none'}
                                strokeWidth="1.2"
                            />
                            <g transform={`scale(${e.scale})`}>
                                <path d="M -28 0 Q 0 -19 28 0 Q 0 19 -28 0 Z" fill="#f4f2fa" />
                                <circle cx={Math.sin(time * 1.3 + idx) * 4} cy="0" r="10.5" fill={e.color} />
                                <circle cx={Math.sin(time * 1.3 + idx) * 4} cy="0" r="5" fill="#09090b" />
                                <circle cx={Math.sin(time * 1.3 + idx) * 4 - 2.5} cy="-2.5" r="1.8" fill="#ffffff" />
                            </g>
                            <text y="54" textAnchor="middle" fill={e.color} fontSize="8.5" fontWeight="650" fontFamily="monospace">
                                {e.label}
                            </text>
                        </g>
                    ))}
                </svg>
            </div>
            <div className="sl-stage-caption">{caption}</div>
        </div>
    );
};

/**
 * 6. Adaptive Pacing & Episodes Studio Stage (320x200):
 * Shows eye-contact return closing the reading gate + static oracleParams.json tuning.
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
                    {/* Upper Eye Zone vs Lower Text Zone */}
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

                    {/* Gaze elevation dot moving from text -> eye */}
                    <circle
                        cx="166"
                        cy={isEyeReturn ? 40 : 94}
                        r="5.5"
                        fill={isEyeReturn ? '#34d399' : '#38bdf8'}
                    />

                    {/* Right side: Static Config Sliders */}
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

                    {/* Bottom timeline progress */}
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
