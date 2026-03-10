import React, { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'subliminal_onboarded';

/**
 * Wizard steps – each defines:
 *   title/body: text content
 *   target: CSS selector of the element to spotlight (null = no spotlight)
 *   cardPosition: where to position the dialog card relative to viewport
 *     'center' | 'bottom-right' | 'left' | 'right'
 */
const STEPS = [
    {
        id: 'welcome',
        title: 'Welcome to Subliminal',
        body: 'A real-time behaviour-awareness system that mirrors your attention using just your webcam — no special hardware.',
        target: null,
        cardPosition: 'center',
        cta: 'Get started →',
    },
    {
        id: 'camera',
        title: 'Enable your camera',
        body: 'Click the camera icon in the bottom-right control bar to start tracking. Your browser will ask for camera permission — click Allow.',
        target: '#control-menu-box',
        cardPosition: 'bottom-right',
        cta: 'Got it →',
    },
    {
        id: 'layer1',
        title: 'Layer 1 – Mirroring',
        body: 'Gaze, pupil size, and breathing rhythm are mirrored continuously in the eye. Always active.',
        target: '#layer-panel-1',
        cardPosition: 'left',
        cta: 'Next →',
    },
    {
        id: 'layer2',
        title: 'Layer 2 – Emotions',
        body: 'Facial expressions (happy, sad, angry, surprised) are detected after ~1 second of sustained expression.',
        target: '#layer-panel-2',
        cardPosition: 'left',
        cta: 'Next →',
    },
    {
        id: 'layer3',
        title: 'Layer 3 – Meaning',
        body: 'Head gestures — nodding (yes), shaking (no), a lateral wobble (maybe) — are recognised and animated.',
        target: '#layer-panel-3',
        cardPosition: 'right',
        cta: 'Next →',
    },
    {
        id: 'layer4',
        title: 'Layer 4 – States',
        body: 'Blink detection and engagement. When you look away for a second the eye goes drowsy and starts to wander.',
        target: '#layer-panel-4',
        cardPosition: 'right',
        cta: 'Done',
    },
];

// Compute spotlight rect from a CSS selector
function useSpotlight(selector) {
    const [rect, setRect] = useState(null);

    useEffect(() => {
        if (!selector) { setRect(null); return; }

        const update = () => {
            const el = document.querySelector(selector);
            if (el) {
                const r = el.getBoundingClientRect();
                setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
            } else {
                setRect(null);
            }
        };

        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, [selector]);

    return rect;
}

// Card position styles
function cardStyle(position) {
    const base = {
        position: 'fixed',
        zIndex: 10001,
        width: 'min(380px, 90vw)',
        pointerEvents: 'auto',
    };

    switch (position) {
        case 'center':
            return { ...base, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
        case 'bottom-right':
            // Sits just above the control menu (bottom-6 right-6 = 24px from edges)
            return { ...base, bottom: '100px', right: '24px' };
        case 'bottom-left':
            return { ...base, bottom: '100px', left: '24px' };
        case 'left':
            return { ...base, top: '50%', left: '110px', transform: 'translateY(-50%)' };
        case 'right':
            return { ...base, top: '50%', right: '110px', transform: 'translateY(-50%)' };
        default:
            return { ...base, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
    }
}

export function OnboardingWizard({ onComplete, forceShow = false }) {
    const [step, setStep] = useState(0);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Show on first visit
        const done = localStorage.getItem(STORAGE_KEY);
        if (!done) setVisible(true);
    }, []);

    // Allow parent to forcibly re-open (e.g. via tutorial button)
    useEffect(() => {
        if (forceShow) {
            setStep(0);
            setVisible(true);
        }
    }, [forceShow]);

    const dismiss = () => {
        localStorage.setItem(STORAGE_KEY, 'true');
        setVisible(false);
        onComplete?.();
    };

    const next = () => {
        if (step < STEPS.length - 1) {
            setStep(s => s + 1);
        } else {
            dismiss();
        }
    };

    const current = STEPS[step];
    const spotlightRect = useSpotlight(visible ? current.target : null);
    const progress = ((step + 1) / STEPS.length) * 100;

    if (!visible) return null;

    // Build the SVG clip path: full screen minus the spotlight rectangle
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 8; // padding around the highlighted element

    let clipPath = null;
    if (spotlightRect) {
        const { top, left, width, height } = spotlightRect;
        const x = left - pad;
        const y = top - pad;
        const w = width + pad * 2;
        const h = height + pad * 2;
        const r = 14; // border radius of cutout
        clipPath = `M0,0 H${vw} V${vh} H0 Z M${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x + r} Q${x},${y + h} ${x},${y + h - r} V${y + r} Q${x},${y} ${x + r},${y} Z`;
    }

    return (
        <>
            {/* Semi-transparent dim overlay — NO blur so UI remains readable underneath */}
            <div
                style={{ position: 'fixed', inset: 0, zIndex: 10000, pointerEvents: 'auto' }}
                onClick={dismiss}
                aria-hidden="true"
            >
                {spotlightRect ? (
                    // Overlay with a cutout hole over the target element
                    <svg
                        width={vw}
                        height={vh}
                        style={{ position: 'absolute', inset: 0, display: 'block' }}
                        aria-hidden="true"
                    >
                        <defs>
                            <clipPath id="spotlight-clip">
                                <path d={clipPath} fillRule="evenodd" />
                            </clipPath>
                        </defs>
                        <rect
                            x="0" y="0" width={vw} height={vh}
                            fill="rgba(0,0,0,0.6)"
                            clipPath="url(#spotlight-clip)"
                        />
                        {/* Glowing ring around the highlighted element */}
                        <rect
                            x={spotlightRect.left - pad}
                            y={spotlightRect.top - pad}
                            width={spotlightRect.width + pad * 2}
                            height={spotlightRect.height + pad * 2}
                            rx={14}
                            fill="none"
                            stroke="#a855f7"
                            strokeWidth="2"
                            opacity="0.9"
                        />
                    </svg>
                ) : (
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} />
                )}
            </div>

            {/* Floating card — click doesn't bubble to backdrop */}
            <div
                style={cardStyle(current.cardPosition)}
                onClick={e => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="wizard-title"
            >
                <div
                    style={{
                        background: 'rgba(15,10,30,0.95)',
                        border: '1px solid rgba(168,85,247,0.25)',
                        borderRadius: '20px',
                        padding: '24px',
                        boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(168,85,247,0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                    }}
                >
                    {/* Progress bar */}
                    <div style={{ width: '100%', height: '3px', borderRadius: '9999px', background: 'rgba(255,255,255,0.08)' }}>
                        <div
                            style={{
                                height: '3px',
                                borderRadius: '9999px',
                                width: `${progress}%`,
                                background: 'linear-gradient(90deg, #7c3aed, #a855f7)',
                                transition: 'width 0.4s ease',
                            }}
                        />
                    </div>

                    {/* Step badge */}
                    <div>
                        <span style={{
                            fontSize: '11px', fontWeight: 700, padding: '2px 10px',
                            borderRadius: '9999px', background: 'rgba(168,85,247,0.15)',
                            color: '#a855f7', border: '1px solid rgba(168,85,247,0.3)',
                        }}>
                            {step + 1} / {STEPS.length}
                        </span>
                    </div>

                    {/* Text */}
                    <div>
                        <h2
                            id="wizard-title"
                            style={{ color: '#fff', fontSize: '17px', fontWeight: 700, marginBottom: '8px' }}
                        >
                            {current.title}
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '13px', lineHeight: 1.6, margin: 0 }}>
                            {current.body}
                        </p>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <button
                            onClick={dismiss}
                            style={{
                                fontSize: '12px', color: 'rgba(255,255,255,0.35)',
                                background: 'none', border: 'none', cursor: 'pointer',
                                textDecoration: 'underline', padding: 0,
                            }}
                        >
                            Skip tour
                        </button>
                        <button
                            onClick={next}
                            style={{
                                padding: '8px 20px', borderRadius: '12px', border: 'none',
                                fontWeight: 600, fontSize: '13px', color: '#fff',
                                background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                                cursor: 'pointer', transition: 'filter 0.15s',
                            }}
                            onMouseEnter={e => e.target.style.filter = 'brightness(1.15)'}
                            onMouseLeave={e => e.target.style.filter = ''}
                        >
                            {current.cta}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
