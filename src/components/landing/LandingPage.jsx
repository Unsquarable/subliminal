import React, { useEffect, useState } from 'react';
import {
    HeroEyeStage,
    OracleStage,
    SignalsStage,
    CardGamesStage,
    MultiPersonStage,
    AdaptivePacingStage
} from './LandingStages.jsx';
import { getBuildVersionInfo } from '../../services/oracle/oracleConfig.js';
import './landing.css';

const SECTIONS = [
    { id: 'intro', label: 'Intro' },
    { id: 'oracle', label: 'Oracle' },
    { id: 'signals', label: 'Signals' },
    { id: 'cards', label: 'Card Games' },
    { id: 'multiperson', label: 'Multi-Person' },
    { id: 'pacing', label: 'Pacing' },
    { id: 'demos', label: 'Demos' },
    { id: 'privacy', label: 'Privacy' }
];

const DEMO_CARDS = [
    {
        title: 'Subliminal Oracle',
        badge: 'Flagship',
        href: '#/oracle',
        desc: 'Adaptive local-AI dialogue & gaze-selected Tarot / Story cards with private memory.'
    },
    {
        title: 'Multi-Person Spatial Eye',
        badge: 'Multi-User',
        href: '#/eye',
        desc: 'Up to 4 simultaneous eyes, depth scaling, 18D re-identification & 60s ghost memory.'
    },
    {
        title: 'Episodes Finetuning Studio',
        badge: 'Studio',
        href: '#/episodes',
        desc: '6 isolated episodes to tune reading gates, card dwell, cognitive state & hand cues.'
    },
    {
        title: 'Annotation Studio',
        badge: 'Data',
        href: '#/studio',
        desc: 'Record, scrub & export 478-landmark sessions and live biometric pose graphs.'
    },
    {
        title: 'Gesture Workbench',
        badge: 'Calibration',
        href: '#/finetuning',
        desc: 'Live head nod, shake & tilt signal calibration with real-time threshold tuning.'
    },
    {
        title: 'Minimal Eye & Camera',
        badge: 'Embed',
        href: '#/simple-eye',
        secondaryHref: '#/simple-camera',
        desc: 'Lightweight React component demos for dropping the eye directly into any app.'
    }
];

export const LandingPage = () => {
    const buildInfo = getBuildVersionInfo();
    const [activeSection, setActiveSection] = useState('intro');
    const [isPaused, setIsPaused] = useState(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return false;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });
    const [time, setTime] = useState(2.2); // Start at a visually rich frame if paused

    // Single shared animation clock for all 6 live SVG stages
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
                        <a href="#/" className="sl-brand">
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
                            <span className="sl-kicker">Non-Verbal AI · On-Device</span>
                        </div>

                        <h1 className="sl-h1">
                            Read between<br />the glances.
                        </h1>

                        <p className="sl-hero-lead">
                            Zero-input human–AI communication driven by gaze, eye contact,
                            micro-expressions, and reactive motion — running locally in your browser.
                        </p>

                        <div className="sl-actions">
                            <a href="#/oracle" className="sl-btn-primary">
                                Launch Oracle →
                            </a>
                            <button
                                type="button"
                                onClick={() => scrollToSection('demos')}
                                className="sl-btn-secondary"
                                style={{ cursor: 'pointer' }}
                            >
                                Explore Demos
                            </button>
                        </div>

                        <div className="sl-meta">
                            100% On-Device · WebGPU &amp; Ollama · React Library · MIT
                        </div>
                    </div>

                    <div className="sl-hero-stage-wrap">
                        <HeroEyeStage time={time} />
                    </div>
                </section>

                {/* Manifesto Divider */}
                <section className="sl-manifesto">
                    <h2>No typing. No speaking.<br />Just natural presence.</h2>
                    <p>
                        An expressive eye on the surface. Real-time non-verbal perception underneath.
                    </p>
                </section>

                {/* Row 1: Subliminal Oracle */}
                <section id="oracle" className="sl-feature-row">
                    <div className="sl-feature-visual">
                        <OracleStage time={time} />
                    </div>
                    <div className="sl-feature-copy">
                        <span className="sl-kicker">Zero-Input · Local AI</span>
                        <h3>The Subliminal Oracle</h3>
                        <p className="sl-feature-lead">
                            An attentive AI eye that speaks in brief lines, reads your natural
                            reaction, and remembers you locally across visits.
                        </p>
                        <div className="sl-signal-box">
                            <div className="sl-signal-label">Runs Locally Via</div>
                            <div className="sl-signal-pills">
                                <span className="sl-signal-pill">Gemma / Qwen WebGPU</span>
                                <span className="sl-signal-pill">Ollama &amp; LM Studio</span>
                                <span className="sl-signal-pill">Instant Heuristic Mode</span>
                            </div>
                        </div>
                        <a href="#/oracle" className="sl-demo-link">
                            Launch Oracle Demo →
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
                            <div className="sl-signal-label">Captured in Real Time</div>
                            <div className="sl-signal-pills">
                                <span className="sl-signal-pill">Eye Contact</span>
                                <span className="sl-signal-pill">Nod · Shake · Tilt</span>
                                <span className="sl-signal-pill">Pupil &amp; Breathing</span>
                                <span className="sl-signal-pill">Micro-Expressions</span>
                                <span className="sl-signal-pill">Reactive Hand Cues</span>
                            </div>
                        </div>
                        <a href="#/eye" className="sl-demo-link">
                            Open Live Eye Sensor →
                        </a>
                    </div>
                </section>

                {/* Row 3: Visual Card Games */}
                <section id="cards" className="sl-feature-row">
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
                            <div className="sl-signal-label">Autonomous Adaptation</div>
                            <div className="sl-signal-pills">
                                <span className="sl-signal-pill">3-Card Symbolic Tarot</span>
                                <span className="sl-signal-pill">2-Card Story Scenes</span>
                                <span className="sl-signal-pill">Scan-Pause Guard</span>
                            </div>
                        </div>
                        <a href="#/oracle" className="sl-demo-link">
                            Play in Oracle →
                        </a>
                    </div>
                </section>

                {/* Row 4: Multi-Person Spatial Tracking */}
                <section id="multiperson" className="sl-feature-row is-reverse">
                    <div className="sl-feature-visual">
                        <MultiPersonStage time={time} />
                    </div>
                    <div className="sl-feature-copy">
                        <span className="sl-kicker">Spatial Re-Identification</span>
                        <h3>Up to four people, zero overlap.</h3>
                        <p className="sl-feature-lead">
                            Distinct chromatic eyes glide into balanced spatial slots with depth
                            scaling and 60-second ghost memory when someone steps away.
                        </p>
                        <div className="sl-signal-box">
                            <div className="sl-signal-label">Spatial Engine</div>
                            <div className="sl-signal-pills">
                                <span className="sl-signal-pill">18D Geometric Re-ID</span>
                                <span className="sl-signal-pill">Palette Lease Pool</span>
                                <span className="sl-signal-pill">Passerby Hysteresis</span>
                            </div>
                        </div>
                        <a href="#/eye" className="sl-demo-link">
                            Try Multi-Person Eye →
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
                        <a href="#/episodes" className="sl-demo-link">
                            Open Episodes Studio →
                        </a>
                    </div>
                </section>

                {/* All Included Demos Grid */}
                <section id="demos" className="sl-demos-section">
                    <div className="sl-demos-header">
                        <span className="sl-kicker">Interactive Demos</span>
                        <h2>Try every module live.</h2>
                        <p>Each view runs directly in your browser with your webcam.</p>
                    </div>

                    <div className="sl-demos-grid">
                        {DEMO_CARDS.map((demo) => (
                            <div key={demo.title} className="sl-demo-card">
                                <div>
                                    <div className="sl-demo-card-top">
                                        <span className="sl-demo-badge">{demo.badge}</span>
                                    </div>
                                    <h3>{demo.title}</h3>
                                    <p>{demo.desc}</p>
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <a href={demo.href} className="sl-demo-card-cta" style={{ textDecoration: 'none' }}>
                                        Open →
                                    </a>
                                    {demo.secondaryHref && (
                                        <a href={demo.secondaryHref} className="sl-demo-card-cta" style={{ textDecoration: 'none', opacity: 0.75 }}>
                                            Camera →
                                        </a>
                                    )}
                                </div>
                            </div>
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
                            <span>On-device WebGPU or local Ollama server</span>
                        </li>
                        <li>
                            <span className="sl-check-icon" aria-hidden="true">✓</span>
                            <span>One-click &ldquo;Forget About Me&rdquo; memory wipe</span>
                        </li>
                        <li>
                            <span className="sl-check-icon" aria-hidden="true">✓</span>
                            <span>Open-source React library (MIT)</span>
                        </li>
                    </ul>
                </section>

                {/* Footer */}
                <footer className="sl-footer">
                    <div>
                        © 2026 Subliminal Eye · v{buildInfo.appVersion} · params {buildInfo.paramVersion}
                    </div>
                    <div className="sl-footer-links">
                        <a href="#/oracle">Oracle</a>
                        <a href="#/eye">Multi-Eye</a>
                        <a href="#/episodes">Episodes Studio</a>
                        <a href="https://github.com/modellingDH/subliminal" target="_blank" rel="noreferrer">
                            GitHub
                        </a>
                    </div>
                </footer>
            </div>
        </div>
    );
};
