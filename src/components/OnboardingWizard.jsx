import React, { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'subliminal_onboarded';

const STEPS = [
    {
        id: 'welcome',
        title: 'Welcome to Subliminal',
        body: 'Subliminal is an eye-tracking and behaviour awareness system that mirrors your attention in real-time using just your webcam — no special hardware required.',
        arrow: null,
        cta: 'Get started'
    },
    {
        id: 'camera',
        title: 'Enable Your Camera',
        body: 'Click the camera icon in the bottom-right corner to start tracking. Your browser will ask for camera permission — click "Allow".',
        arrow: 'bottom-right',
        cta: 'Got it'
    },
    {
        id: 'layer1',
        title: 'Layer 1 – Mirroring',
        body: 'The eye mirrors your gaze, pupil size, and breathing rhythm in real-time. This is the continuous, always-active foundation layer.',
        layer: 'left-top',
        cta: 'Next'
    },
    {
        id: 'layer2',
        title: 'Layer 2 – Emotions',
        body: 'Sustained facial expressions — happiness, sadness, surprise, anger — are detected after about one second of hold time.',
        layer: 'left-bottom',
        cta: 'Next'
    },
    {
        id: 'layer3',
        title: 'Layer 3 – Meaning',
        body: 'Head gestures like nodding (yes), shaking (no), or a sideways wobble (maybe) are recognised and reflected in the eye\'s animations.',
        layer: 'right-top',
        cta: 'Next'
    },
    {
        id: 'layer4',
        title: 'Layer 4 – States',
        body: 'Blinking is detected and animated. If you look away for more than a second, the eye enters a "disengaged" state with a drowsy, wandering gaze.',
        layer: 'right-bottom',
        cta: 'Done'
    },
];

// Animated arrow pointing toward a corner of the screen
function CornerArrow({ direction }) {
    const arrowStyle = {
        position: 'fixed',
        zIndex: 10001,
        pointerEvents: 'none',
    };

    if (direction === 'bottom-right') {
        arrowStyle.bottom = '90px';
        arrowStyle.right = '28px';
    }

    return (
        <div style={arrowStyle} className="flex flex-col items-center animate-bounce">
            <svg
                width="32" height="48" viewBox="0 0 32 48" fill="none"
                style={{ transform: direction === 'bottom-right' ? 'rotate(180deg)' : undefined }}
            >
                <path
                    d="M16 0 L16 36 M4 24 L16 40 L28 24"
                    stroke="#a855f7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"
                />
            </svg>
            <div
                className="text-xs font-semibold mt-1 px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(168,85,247,0.2)', color: '#a855f7', border: '1px solid rgba(168,85,247,0.5)' }}
            >
                Click here
            </div>
        </div>
    );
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

    if (!visible) return null;

    const current = STEPS[step];
    const isLast = step === STEPS.length - 1;
    const progress = ((step + 1) / STEPS.length) * 100;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-sm"
                onClick={dismiss}
                aria-hidden="true"
            />

            {/* Arrow indicator */}
            {current.arrow && <CornerArrow direction={current.arrow} />}

            {/* Card */}
            <div
                className="fixed z-[10001] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(480px,90vw)]"
                onClick={e => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="wizard-title"
            >
                <div
                    className="rounded-3xl shadow-2xl border p-8 flex flex-col gap-5"
                    style={{
                        background: 'var(--bg-secondary, #1a1a2e)',
                        borderColor: 'var(--border, rgba(255,255,255,0.08))',
                        backdropFilter: 'blur(24px)',
                    }}
                >
                    {/* Progress bar */}
                    <div className="w-full h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
                        <div
                            className="h-1 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #7c3aed, #a855f7)' }}
                        />
                    </div>

                    {/* Step badge */}
                    <div className="flex items-center gap-2">
                        <span
                            className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                            style={{ background: 'rgba(168,85,247,0.15)', color: '#a855f7', border: '1px solid rgba(168,85,247,0.3)' }}
                        >
                            {step + 1} / {STEPS.length}
                        </span>
                    </div>

                    {/* Content */}
                    <div>
                        <h2
                            id="wizard-title"
                            className="text-xl font-bold mb-2"
                            style={{ color: 'var(--text-primary, #fff)' }}
                        >
                            {current.title}
                        </h2>
                        <p
                            className="text-sm leading-relaxed"
                            style={{ color: 'var(--text-secondary, rgba(255,255,255,0.65))' }}
                        >
                            {current.body}
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-1">
                        <button
                            onClick={dismiss}
                            className="text-xs underline underline-offset-2 opacity-50 hover:opacity-80 transition-opacity"
                            style={{ color: 'var(--text-secondary, rgba(255,255,255,0.5))' }}
                        >
                            Skip tour
                        </button>

                        <button
                            onClick={next}
                            className="px-5 py-2 rounded-xl font-semibold text-sm text-white transition-all active:scale-95 hover:brightness-110"
                            style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}
                        >
                            {current.cta} {!isLast && '→'}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
