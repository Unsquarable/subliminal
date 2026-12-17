import React, { useEffect, useState } from 'react';
import {
    HeroEyeStage,
    MirrorStage,
    OracleStage,
    SignalsStage,
    CardGamesStage,
    AdaptivePacingStage
} from './LandingStages.jsx';
import { appRouteUrl } from '../../App.jsx';
import { getBuildVersionInfo } from '../../services/oracle/oracleConfig.js';
import './landing.css';

const SECTIONS = [
    { id: 'intro', label: 'Intro' },
    { id: 'mirror', label: 'The Mirror' },
    { id: 'signals', label: 'Signals' },
    { id: 'oracle', label: 'Oracle' },
    { id: 'cards', label: 'Card Games' },
    { id: 'pacing', label: 'Pacing' },
    { id: 'demos', label: 'Demos' },
    { id: 'privacy', label: 'Privacy' }
];

const DEMO_CARDS = [
    {
        title: 'The Mirror',
        badge: 'Core · Basics',
        path: 'mirror/',
        desc: 'The original interface: mirrors your gaze, blinks, expressions, and head cues in real time — supporting up to 4 people with 60s ghost memory.'
    },
    {
        title: 'Subliminal Oracle',
        badge: 'Showcase',
        path: 'oracle/',
        desc: 'Adaptive local-AI showcase built on the module: zero-input dialogue, gaze-selected Tarot & Story cards, and private on-device memory.'
    },
    {
        title: 'Episodes Finetuning Studio',
        badge: 'Studio',
        path: 'episodes/',
        desc: '6 isolated, replayable episodes to tune reading gates, card dwell, cognitive-state thresholds, and experimental hand cues.'
    },
    {
        title: 'Annotation Studio',
        badge: 'Dataset',
        path: 'studio/',
        desc: 'Record, scrub, visualize, and export 478-landmark biometric sessions and live pose timelines.'
    }
];

export const LandingPage = () => {
    const buildInfo = getBuildVersionInfo();
    const [activeSection, setActiveSection] = useState('intro');
    const [isPaused, setIsPaused] = useState(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return false;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });
    const [time, setTime] = useState(2.2);

    // Single shared animation clock for all 6 live stages
    useEffect(() => {
        if (isPaused) return undefined;
        let rafId = 0;
        let last = performance.now();

        const tick = (now) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            setTime((prev) => prev + dt);
            rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [isPaused]);

    // Scroll-spy for fixed right-edge Side Index
    useEffect(() => {
        if (typeof IntersectionObserver === 'undefined') return undefined;
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible[0]?.target?.id) {
                    setActiveSection(visible[0].target.id);
                }
            },
            { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
        );

        SECTIONS.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: isPaused ? 'auto' : 'smooth', block: 'start' });
        }
    };

    return (
        <div className="subliminal-landing">
            {/* Fixed Right-Edge Vertical Side Index */}
            <nav className="sl-side-index" aria-label="Page sections">
                {SECTIONS.map((sec) => {
                    const active = activeSection === sec.id;
                    return (
                        <button
                            key={sec.id}
                            type="button"
                            onClick={() => scrollToSection(sec.id)}
                            className={`sl-side-item ${active ? 'is-active' : ''}`}
                            aria-current={active ? 'location' : undefined}
                        >
                            <span className="sl-side-label">{sec.label}</span>
                            <span className="sl-side-dot" />
                        </button>
                    );
                })}
                <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    className="sl-motion-btn"
                >
                    {isPaused ? 'Play motion' : 'Pause motion'}
                </button>
            </nav>

            <div className="sl-container">
                {/* 1. Hero */}
                <section id="intro" className="sl-hero">
                    <div>
                        <a href={appRouteUrl('')} className="sl-brand">
                            <span className="sl-brand-icon" aria-hidden="true">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M2 12C5 7.5 8.5 6 12 6C15.5 6 19 7.5 22 12C19 16.5 15.5 18 12 18C8.5 18 5 16.5 2 12Z" stroke="#e9d5ff" strokeWidth="1.6" />
                                    <circle cx="12" cy="12" r="3.5" fill="#a855f7" />
                                    <circle cx="11" cy="11" r="1.2" fill="#ffffff" />
                                </svg>
                            </span>
                            <span className="sl-brand-name">Subliminal</span>
                        </a>

                        <div>
                            <span className="sl-kicker">Webapp Module · Experimental</span>
                        </div>

                        <h1 className="sl-h1">
                            Read between<br />the glances.
                        </h1>

                        <p className="sl-hero-lead">
                            A lightweight React module that gives webapps foundational non-verbal
                            understanding — gaze, eye contact, micro-expressions, and reactive motion —
                            100% on-device. Experimental and loosely tested, yet good enough to play with.
                        </p>

                        <div className="sl-actions">
                            <a href={appRouteUrl('mirror/')} className="sl-btn-primary">
                                Try The Mirror →
                            </a>
                            <a href={appRouteUrl('oracle/')} className="sl-btn-secondary">
                                Launch Oracle Showcase
                            </a>
                        </div>

                        <div className="sl-meta">
                            React Library · On-Device MediaPipe · WebGPU &amp; Ollama · CC BY-NC 4.0 · Experimental
                        </div>
                    </div>

                    <div className="sl-hero-stage-wrap">
                        <HeroEyeStage time={time} />
                    </div>
                </section>

                {/* Manifesto Divider */}
                <section className="sl-manifesto">
                    <h2>A non-verbal layer for webapps.<br />Built to play and experiment with.</h2>
                    <p>
                        Drop the module into your own app, or explore the live demos below — starting
                        from The Mirror (the core basics) up to the Oracle AI showcase.
                    </p>
                </section>

                {/* Row 1: The Mirror (Core Basics) */}
                <section id="mirror" className="sl-feature-row">
                    <div className="sl-feature-visual">
                        <MirrorStage time={time} />
                    </div>
                    <div className="sl-feature-copy">
                        <span className="sl-kicker">Original Interface · Core Basics</span>
                        <h3>The Mirror</h3>
                        <p className="sl-feature-lead">
                            The foundational demo of the module: an organic eye that mirrors your
                            gaze, blinks, expressions, and head cues live — scaling up to four
                            people with persistent palettes.
                        </p>
                        <div className="sl-signal-box">
                            <div className="sl-signal-label">Core Capabilities</div>
                            <div className="sl-signal-pills">
                                <span className="sl-signal-pill">Live Response Mirroring</span>
                                <span className="sl-signal-pill">18D Re-Identification</span>
                                <span className="sl-signal-pill">60s Ghost Memory</span>
                            </div>
                        </div>
                        <a href={appRouteUrl('mirror/')} className="sl-demo-link">
                            Open The Mirror →
                        </a>
                    </div>
                </section>

                {/* Row 2: Aware & Unaware Signals */}
                <section id="signals" className="sl-feature-row is-reverse">
                    <div className="sl-feature-visual">
                        <SignalsStage time={time} />
                    </div>
                    <div className="sl-feature-copy">
                        <span className="sl-kicker">Dual-Channel Perception</span>
                        <h3>Aware &amp; unaware signals.</h3>
                        <p className="sl-feature-lead">
                            Separates deliberate gestures from subconscious body cues —
                            from eye contact and nods to pupil dilation, breathing, and chin rests.
                        </p>
                        <div className="sl-signal-box">
                            <div className="sl-signal-label">Exposed by the Module</div>
                            <div className="sl-signal-pills">
                                <span className="sl-signal-pill">Eye Contact</span>
                                <span className="sl-signal-pill">Nod · Shake · Tilt</span>
                                <span className="sl-signal-pill">Pupil &amp; Breathing</span>
                                <span className="sl-signal-pill">Micro-Expressions</span>
                                <span className="sl-signal-pill">Reactive Hand Cues</span>
                            </div>
                        </div>
                        <a href={appRouteUrl('mirror/')} className="sl-demo-link">
                            Test Live Signals in The Mirror →
                        </a>
                    </div>
                </section>

                {/* Row 3: Subliminal Oracle (Showcase) */}
                <section id="oracle" className="sl-feature-row">
                    <div className="sl-feature-visual">
                        <OracleStage time={time} />
                    </div>
                    <div className="sl-feature-copy">
                        <span className="sl-kicker">Showcase · Zero-Input Local AI</span>
                        <h3>The Subliminal Oracle</h3>
                        <p className="sl-feature-lead">
                            An interactive showcase built on top of the module: a curious local-AI
                            eye that reads your natural reactions and remembers you on-device.
                        </p>
                        <div className="sl-signal-box">
                            <div className="sl-signal-label">Runs Locally Via</div>
                            <div className="sl-signal-pills">
                                <span className="sl-signal-pill">Gemma / Qwen WebGPU</span>
                                <span className="sl-signal-pill">Ollama &amp; LM Studio</span>
                                <span className="sl-signal-pill">Instant Heuristic Mode</span>
                            </div>
                        </div>
                        <a href={appRouteUrl('oracle/')} className="sl-demo-link">
                            Launch Oracle Showcase →
                        </a>
                    </div>
                </section>

                {/* Row 4: Visual Card Games */}
                <section id="cards" className="sl-feature-row is-reverse">
                    <div className="sl-feature-visual">
                        <CardGamesStage time={time} />
                    </div>
                    <div className="sl-feature-copy">
                        <span className="sl-kicker">Gaze + Head-Yaw Fusion</span>
                        <h3>Visual Tarot &amp; Story spreads.</h3>
                        <p className="sl-feature-lead">
                            Sometimes a scene says more than text. Look freely across cards —
                            dwell pauses while you scan and locks only when you settle.
                        </p>
                        <div className="sl-signal-box">
                            <div className="sl-signal-label">Hands-Free Selection</div>
                            <div className="sl-signal-pills">
                                <span className="sl-signal-pill">3-Card Symbolic Tarot</span>
                                <span className="sl-signal-pill">2-Card Story Scenes</span>
                                <span className="sl-signal-pill">Scan-Pause Guard</span>
                            </div>
                        </div>
                        <a href={appRouteUrl('oracle/')} className="sl-demo-link">
                            Play in Oracle →
                        </a>
                    </div>
                </section>

                {/* Row 5: Adaptive Pacing & Episodes Studio */}
                <section id="pacing" className="sl-feature-row">
                    <div className="sl-feature-visual">
                        <AdaptivePacingStage time={time} />
                    </div>
                    <div className="sl-feature-copy">
                        <span className="sl-kicker">Human Rhythm · Finetuning</span>
                        <h3>Paced like a listener.</h3>
                        <p className="sl-feature-lead">
                            Holds open while you read, advances when you meet its eye, and
                            ships a 6-episode studio to tune every threshold live.
                        </p>
                        <div className="sl-signal-box">
                            <div className="sl-signal-label">Versioned Parameters</div>
                            <div className="sl-signal-pills">
                                <span className="sl-signal-pill">Eye-Contact Return</span>
                                <span className="sl-signal-pill">Feedback Settle Tail</span>
                                <span className="sl-signal-pill">Static oracleParams.json</span>
                            </div>
                        </div>
                        <a href={appRouteUrl('episodes/')} className="sl-demo-link">
                            Open Episodes Studio →
                        </a>
                    </div>
                </section>

                {/* 4 Working Demos Grid */}
                <section id="demos" className="sl-demos-section">
                    <div className="sl-demos-header">
                        <span className="sl-kicker">Interactive Demos</span>
                        <h2>Try the demos live.</h2>
                        <p>Experimental &amp; loosely tested — good enough to play with directly in your browser.</p>
                    </div>

                    <div className="sl-demos-grid">
                        {DEMO_CARDS.map((demo) => (
                            <a key={demo.title} href={appRouteUrl(demo.path)} className="sl-demo-card">
                                <div>
                                    <div className="sl-demo-card-top">
                                        <span className="sl-demo-badge">{demo.badge}</span>
                                    </div>
                                    <h3>{demo.title}</h3>
                                    <p>{demo.desc}</p>
                                </div>
                                <span className="sl-demo-card-cta">Open →</span>
                            </a>
                        ))}
                    </div>
                </section>

                {/* Privacy Band */}
                <section id="privacy" className="sl-privacy-band">
                    <div>
                        <span className="sl-kicker">Privacy First</span>
                        <h2>Everything stays on your machine.</h2>
                        <p>
                            Video frames are processed in memory via MediaPipe WASM and discarded
                            immediately. No servers, no cloud telemetry, no hidden tracking.
                        </p>
                    </div>
                    <ul className="sl-check-list">
                        <li>
                            <span className="sl-check-icon" aria-hidden="true">✓</span>
                            <span>Webcam never leaves your browser</span>
                        </li>
                        <li>
                            <span className="sl-check-icon" aria-hidden="true">✓</span>
                            <span>Reusable React module for your own webapps</span>
                        </li>
                        <li>
                            <span className="sl-check-icon" aria-hidden="true">✓</span>
                            <span>On-device WebGPU or local Ollama server</span>
                        </li>
                        <li>
                            <span className="sl-check-icon" aria-hidden="true">✓</span>
                            <span>CC BY-NC 4.0 · experimental &amp; ready to tinker</span>
                        </li>
                    </ul>
                </section>

                {/* Footer & Author Credit */}
                <footer className="sl-footer">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        <div>
                            Created by{' '}
                            <a
                                href="https://www.eyejoy.com/"
                                target="_blank"
                                rel="noreferrer"
                                style={{ color: 'var(--fg)', fontWeight: 600, textDecoration: 'none' }}
                            >
                                Alessio Antonini
                            </a>{' '}
                            · <a href="https://www.eyejoy.com/" target="_blank" rel="noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none' }}>eyejoy!</a>
                        </div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                            Research Fellow at KMi, The Open University · Subliminal v{buildInfo.appVersion} · params {buildInfo.paramVersion}
                        </div>
                    </div>
                    <div className="sl-footer-links">
                        <a href="https://www.linkedin.com/in/alessio-antonini-2270142a/" target="_blank" rel="noreferrer">
                            LinkedIn ↗
                        </a>
                        <a href="https://kmi.open.ac.uk/people/member/alessio-antonini" target="_blank" rel="noreferrer">
                            KMi · OU ↗
                        </a>
                        <a href="https://orcid.org/0000-0002-3639-3622" target="_blank" rel="noreferrer">
                            ORCID ↗
                        </a>
                        <a href="https://scholar.google.com/citations?hl=it&user=71wc8aQAAAAJ" target="_blank" rel="noreferrer">
                            Scholar ↗
                        </a>
                        <a href="https://github.com/Unsquarable/subliminal" target="_blank" rel="noreferrer">
                            GitHub ↗
                        </a>
                    </div>
                </footer>
            </div>
        </div>
    );
};
