import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSubliminal } from '../../hooks/useSubliminal.js';
import { DynamicEyeLogo } from '../DynamicEyeLogo.jsx';
import { CardTableStage } from '../oracle/CardTableStage.jsx';
import { signalStore } from '../../orchestration/SignalStore.js';
import { UserStateClassifier } from '../../services/oracle/UserStateClassifier.js';
import { ReadingGate } from '../../services/oracle/ReadingGate.js';
import { ReactionWindowCollector } from '../../services/oracle/ReactionWindowCollector.js';
import { CardGazeSelector, estimateMirroredHeadYaw } from '../../services/oracle/CardGazeSelector.js';
import { computeEyeDirective } from '../../services/oracle/EyeController.js';
import { HandGestureAnalyzer } from '../../analyzers/hand/HandGestureAnalyzer.js';
import {
    createHandGestureRecognizer,
    detectHandGestures
} from '../../services/vision/handGestureRecognizer.js';
import {
    loadOracleConfig,
    saveOracleConfig,
    resetOracleConfig,
    saveOracleParamsToDisk,
    serializeStaticParams,
    bumpParamVersion,
    scaleDuration,
    isDevEnvironment,
    getBuildVersionInfo
} from '../../services/oracle/oracleConfig.js';
import { GAME_DECKS } from '../../services/oracle/gameDecks.js';
import { appRouteUrl } from '../../App.jsx';

const EPISODES = [
    { id: 'reading', label: '1. Reading & Eye Contact', desc: 'Typewriter pace, reading gate & eye-contact return cue' },
    { id: 'reaction', label: '2. Reaction & Feedback', desc: 'Baseline, expression/gesture settle tail & soft extension' },
    { id: 'cards', label: '3. Card Scan & Decision', desc: 'Exploration grace, scan-pause & gaze+yaw lock-in' },
    { id: 'eye', label: '4. Eye Choreography', desc: 'Face follow, thinking pupil & distracted attract blink' },
    { id: 'full_turn', label: '5. Full Turn Dry-Run', desc: 'End-to-end Typing → Reading → Observing → Verdict' },
    { id: 'hands', label: '6. Hand Cues (Aware & Unaware)', desc: 'Throttled hand gestures, chin/face touch, occlusion guard & latency' }
];

const SAMPLE_TEXTS = {
    short: 'Do quiet mornings recharge you more than late nights?',
    medium: 'I noticed a subtle pause there. Sometimes the quietest moments carry the clearest feeling—does that ring true for you?',
    long: 'Hi there! I’m not a person—just a curious AI eye trying to learn what everyday human life feels like. Take your time reading, and whenever you’re ready, just look up at me or react naturally.'
};

const STATE_BADGE_STYLES = {
    away: 'bg-zinc-500/20 border-zinc-400/30 text-zinc-300',
    reading: 'bg-sky-500/20 border-sky-400/40 text-sky-200',
    scanning: 'bg-amber-500/20 border-amber-400/40 text-amber-200',
    deliberating: 'bg-orange-500/20 border-orange-400/40 text-orange-200',
    eye_contact: 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200',
    giving_feedback: 'bg-fuchsia-500/20 border-fuchsia-400/50 text-fuchsia-200',
    settling: 'bg-indigo-500/20 border-indigo-400/40 text-indigo-200'
};

const SliderRow = ({ label, value, min, max, step = 1, unit = '', hint, onChange }) => (
    <div className="space-y-1">
        <div className="flex items-center justify-between text-xs gap-2">
            <span className="text-white/80 font-medium">{label}</span>
            <span className="font-mono text-emerald-300 text-[11px] shrink-0">
                {typeof value === 'number' ? value : ''}{unit}
            </span>
        </div>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
        />
        {hint && <p className="text-[10px] text-white/40 leading-snug">{hint}</p>}
    </div>
);

const ToggleRow = ({ label, checked, hint, onChange }) => (
    <label className="flex items-start justify-between gap-3 py-1 cursor-pointer">
        <div>
            <div className="text-xs text-white/80 font-medium">{label}</div>
            {hint && <div className="text-[10px] text-white/40 leading-snug mt-0.5">{hint}</div>}
        </div>
        <input
            type="checkbox"
            checked={Boolean(checked)}
            onChange={(e) => onChange(e.target.checked)}
            className="mt-0.5 accent-emerald-400 w-4 h-4 shrink-0 cursor-pointer"
        />
    </label>
);

export const EpisodesStudio = () => {
    const isDev = isDevEnvironment();
    const buildInfo = getBuildVersionInfo();

    const [config, setConfig] = useState(() => loadOracleConfig());
    const [activeEpisode, setActiveEpisode] = useState('reading');
    const [sampleLength, setSampleLength] = useState('medium');
    const [spreadType, setSpreadType] = useState('tarot'); // 'tarot' (3) | 'story' (2)
    const [saveStatus, setSaveStatus] = useState(null); // { ok, text }
    const [isSaving, setIsSaving] = useState(false);

    // Episode runtime state
    const [stagePhase, setStagePhase] = useState('idle'); // 'idle' | 'typing' | 'reading' | 'baseline' | 'observing' | 'choosing_card' | 'done'
    const [typedText, setTypedText] = useState('');
    const [typingProgress, setTypingProgress] = useState(0);
    const [gateProgress, setGateProgress] = useState(0);
    const [gateNote, setGateNote] = useState('');
    const [liveSignals, setLiveSignals] = useState([]);
    const [lastSummary, setLastSummary] = useState(null);
    const [eventLog, setEventLog] = useState([]);

    // Card episode state
    const [spreadCards, setSpreadCards] = useState([]);
    const [selectedCard, setSelectedCard] = useState(null);
    const [focusedCardIndex, setFocusedCardIndex] = useState(-1);
    const [cardDwellProgress, setCardDwellProgress] = useState([]);
    const [cardFocusX, setCardFocusX] = useState(0.5);
    const [isExploringCards, setIsExploringCards] = useState(false);
    const [isPausedByScan, setIsPausedByScan] = useState(false);

    // Eye choreography test controls
    const [simEyePhase, setSimEyePhase] = useState('observing');
    const [simEmotion, setSimEmotion] = useState('curious');
    const [simDistracted, setSimDistracted] = useState(false);
    const [eyeAction, setEyeAction] = useState(null);
    const [eyeDirective, setEyeDirective] = useState({
        gazeTarget: { x: 0.5, y: 0.48 },
        emotion: 'curious',
        pupilScale: 1.05
    });

    // Live cognitive state telemetry
    const [cogTelemetry, setCogTelemetry] = useState({
        state: 'away',
        confidence: 0,
        gazeVelocity: 0,
        gazeSpanX: 0,
        eyeContactMs: 0,
        textZoneMs: 0,
        isLookingAtEye: false,
        eyeContactReturn: false,
        expressionDelta: 0
    });

    // Episode 6: Experimental Hand Cues (Aware & Unaware) + Performance Telemetry
    const [handModelStatus, setHandModelStatus] = useState('idle'); // 'idle' | 'loading' | 'ready' | 'error'
    const [handModelError, setHandModelError] = useState(null);
    const [handLoadProgress, setHandLoadProgress] = useState(0);
    const [handLoadText, setHandLoadText] = useState('');
    const [visionReady, setVisionReady] = useState(false);
    const [handTelemetry, setHandTelemetry] = useState({
        hasHand: false,
        isOccludingFace: false,
        velocity: 0,
        channel: 'none',
        cue: null,
        meaning: null,
        confidence: 0,
        rawGesture: null,
        latencyMs: 0,
        visionFps: 0
    });

    const configRef = useRef(config);
    const activeEpisodeRef = useRef(activeEpisode);
    const stagePhaseRef = useRef(stagePhase);
    const facePosRef = useRef(null);
    const hasFaceRef = useRef(false);
    const centerBaselineRef = useRef({ gazeX: 0.5, yaw: 0 });
    const typingTimerRef = useRef(null);
    const phaseTimerRef = useRef(null);
    const actionNonceRef = useRef(0);

    const classifierRef = useRef(new UserStateClassifier(config.cognitiveState));
    const readingGateRef = useRef(new ReadingGate({ ...config.readingGate, speedMultiplier: config.pacing.speedMultiplier }));
    const collectorRef = useRef(new ReactionWindowCollector({ ...config.reactionWindow, speedMultiplier: config.pacing.speedMultiplier }));
    const cardSelectorRef = useRef(new CardGazeSelector({ ...config.cardSelection, speedMultiplier: config.pacing.speedMultiplier }));
    const handAnalyzerRef = useRef(new HandGestureAnalyzer(config.handGestures));
    const lastHandRunAtRef = useRef(0);
    const lastHandCueRef = useRef(null);
    const frameTimestampsRef = useRef([]);
    const videoElRef = useRef(null);

    const pushLog = useCallback((msg) => {
        const ts = new Date().toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' });
        setEventLog((prev) => [`[${ts}] ${msg}`, ...prev].slice(0, 40));
    }, []);

    const clearTimers = useCallback(() => {
        if (typingTimerRef.current) {
            clearTimeout(typingTimerRef.current);
            typingTimerRef.current = null;
        }
        if (phaseTimerRef.current) {
            clearTimeout(phaseTimerRef.current);
            phaseTimerRef.current = null;
        }
    }, []);

    useEffect(() => () => clearTimers(), [clearTimers]);

    useEffect(() => {
        configRef.current = config;
        const speedMultiplier = config.pacing?.speedMultiplier ?? 1;
        classifierRef.current.configure(config.cognitiveState);
        readingGateRef.current.configure({ ...config.readingGate, speedMultiplier });
        collectorRef.current.configure({ ...config.reactionWindow, speedMultiplier });
        cardSelectorRef.current.configure({ ...config.cardSelection, speedMultiplier });
        handAnalyzerRef.current.configure(config.handGestures);
    }, [config]);

    useEffect(() => { activeEpisodeRef.current = activeEpisode; }, [activeEpisode]);
    useEffect(() => { stagePhaseRef.current = stagePhase; }, [stagePhase]);

    const handModelStatusRef = useRef(handModelStatus);
    useEffect(() => { handModelStatusRef.current = handModelStatus; }, [handModelStatus]);

    const loadHandRecognizer = useCallback(() => {
        if (handModelStatusRef.current === 'loading' || handModelStatusRef.current === 'ready') return;
        setHandModelStatus('loading');
        setHandModelError(null);
        setHandLoadProgress(0.05);
        setHandLoadText('Starting MediaPipe GestureRecognizer download...');
        createHandGestureRecognizer({
            numHands: 1,
            onProgress: ({ progress, text }) => {
                if (typeof progress === 'number') setHandLoadProgress(progress);
                if (text) setHandLoadText(text);
            }
        })
            .then(() => {
                setHandLoadProgress(1);
                setHandLoadText('Hand gesture recognizer ready');
                setHandModelStatus('ready');
                pushLog('MediaPipe GestureRecognizer ready');
            })
            .catch((err) => {
                setHandModelStatus('error');
                setHandModelError(err?.message || 'Failed to load gesture_recognizer.task');
                pushLog('Hand model load failed');
            });
    }, [pushLog]);

    const updateSection = (section, patch) => {
        setConfig((prev) => {
            const next = saveOracleConfig({
                ...prev,
                [section]: { ...prev[section], ...patch }
            });
            return next;
        });
        setSaveStatus(null);
    };

    const updateRootMeta = (patch) => {
        setConfig((prev) => saveOracleConfig({ ...prev, ...patch }));
        setSaveStatus(null);
    };

    // Start / Replay the active episode
    const startEpisode = useCallback((epId = activeEpisodeRef.current) => {
        clearTimers();
        classifierRef.current.reset();
        readingGateRef.current.reset();
        collectorRef.current.reset();
        cardSelectorRef.current.reset();

        setLastSummary(null);
        setLiveSignals([]);
        setGateProgress(0);
        setGateNote('');
        setSelectedCard(null);
        setSpreadCards([]);
        setFocusedCardIndex(-1);
        setCardDwellProgress([]);
        setIsPausedByScan(false);

        const cfg = configRef.current;

        if (epId === 'reading' || epId === 'full_turn') {
            const text = SAMPLE_TEXTS[sampleLength] || SAMPLE_TEXTS.medium;
            setTypedText('');
            setTypingProgress(0);
            setStagePhase('typing');
            collectorRef.current.startBaseline();
            pushLog(`Started ${epId === 'full_turn' ? 'Full Turn' : 'Reading'} (${sampleLength} text)`);

            let idx = 0;
            const step = () => {
                idx += 1;
                setTypedText(text.slice(0, idx));
                setTypingProgress(idx / text.length);

                if (idx >= text.length) {
                    readingGateRef.current.start(text, performance.now());
                    setStagePhase('reading');
                    pushLog('Typing complete → ReadingGate open');
                    return;
                }

                const baseDelay = scaleDuration(cfg.pacing?.typingMsPerChar || 56, cfg);
                const ch = text[idx - 1];
                let delay = baseDelay;
                if (ch === ',' || ch === '—' || ch === ';') delay = Math.round(baseDelay * 4.5);
                else if (ch === '.' || ch === '?' || ch === '!') delay = Math.round(baseDelay * 7.5);
                typingTimerRef.current = setTimeout(step, delay);
            };
            typingTimerRef.current = setTimeout(step, 220);
            return;
        }

        if (epId === 'reaction') {
            setTypedText('React naturally — nod, shake, smile, or scan around to test soft-extension.');
            setTypingProgress(1);
            collectorRef.current.startBaseline();
            setStagePhase('baseline');
            pushLog('Capturing 1.2s resting baseline...');
            phaseTimerRef.current = setTimeout(() => {
                collectorRef.current.startObservation(performance.now());
                setStagePhase('observing');
                pushLog('Observation window open');
            }, 1200);
            return;
        }

        if (epId === 'cards') {
            const deckId = spreadType === 'story' ? 'story-scenes' : 'tarot-reading';
            const spread = GAME_DECKS[deckId]?.spreads?.[0];
            if (!spread) return;
            setTypedText(spread.prompt);
            setTypingProgress(1);
            setSpreadCards(spread.cards);
            setCardDwellProgress(spread.cards.map(() => 0));
            setIsExploringCards(true);
            cardSelectorRef.current.start(spread.cards, performance.now(), centerBaselineRef.current);
            setStagePhase('choosing_card');
            pushLog(`Dealt ${spread.cards.length}-card spread (${spreadType})`);
            return;
        }

        if (epId === 'eye') {
            setTypedText('Eye choreography test — move around, look away, or toggle simulated emotions below.');
            setTypingProgress(1);
            setStagePhase('idle');
            pushLog('Eye choreography episode active');
            return;
        }

        if (epId === 'hands') {
            handAnalyzerRef.current.reset();
            lastHandCueRef.current = null;
            setTypedText('Test unaware cues (rest chin on hand, touch cheek, sudden palm raise, expressive hand motion) and aware cues (thumbs up/down, held palm).');
            setTypingProgress(1);
            setStagePhase('observing');
            pushLog('Hand Cues episode active (throttled)');
            loadHandRecognizer();
        }
    }, [clearTimers, pushLog, sampleLength, spreadType, loadHandRecognizer]);

    // Auto-start when switching episode
    useEffect(() => {
        startEpisode(activeEpisode);
    }, [activeEpisode, sampleLength, spreadType, startEpisode]);

    // EyeController tick at 10Hz
    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            const isEyeEp = activeEpisodeRef.current === 'eye';
            const directive = computeEyeDirective({
                phase: isEyeEp ? simEyePhase : (stagePhaseRef.current === 'idle' ? 'observing' : stagePhaseRef.current),
                facePos: facePosRef.current,
                hasFace: hasFaceRef.current,
                isUserDistracted: isEyeEp ? simDistracted : false,
                typingProgress,
                focusedCardIndex,
                cardCount: spreadCards.length,
                llmEyeCommand: isEyeEp ? { emotion: simEmotion, gazeMode: 'follow_user', pupilScale: 1.12 } : null,
                eyeConfig: configRef.current.eye,
                now
            });
            setEyeDirective({
                gazeTarget: directive.gazeTarget,
                emotion: directive.emotion,
                pupilScale: directive.pupilScale
            });
            if (directive.shouldAttractBlink) {
                actionNonceRef.current += 1;
                setEyeAction({ action: 'doubleBlink', nonce: actionNonceRef.current });
            }
        }, 100);
        return () => clearInterval(interval);
    }, [simEyePhase, simEmotion, simDistracted, typingProgress, focusedCardIndex, spreadCards.length]);

    // Real 30Hz vision pipeline callback
    const handleAnalysisFrame = useCallback((result) => {
        setVisionReady((prev) => (prev ? prev : true));
        const landmarks = result?.faceLandmarks?.[0];
        const blendshapes = result?.faceBlendshapes?.[0];
        const hasFaceNow = Boolean(landmarks);
        hasFaceRef.current = hasFaceNow;

        const perfNow = performance.now();
        const signals = signalStore.getAll();
        const yaw = hasFaceNow && landmarks ? estimateMirroredHeadYaw(landmarks) : 0;

        // Track live vision FPS over rolling 1s window
        const fts = frameTimestampsRef.current;
        fts.push(perfNow);
        while (fts.length > 0 && fts[0] < perfNow - 1000) fts.shift();
        const liveFps = fts.length;

        // Episode 6: Throttled Hand Gesture Recognition (Aware + Unaware cues & occlusion guard)
        if (activeEpisodeRef.current === 'hands') {
            const throttleHz = Math.max(2, Math.min(15, configRef.current.handGestures?.throttleHz || 7));
            const minIntervalMs = 1000 / throttleHz;
            if (perfNow - lastHandRunAtRef.current >= minIntervalMs && videoElRef.current) {
                lastHandRunAtRef.current = perfNow;
                const { result: handRes, durationMs } = detectHandGestures(videoElRef.current, perfNow);
                const analysis = handAnalyzerRef.current.analyze({
                    handResult: handRes,
                    faceLandmarks: landmarks || null,
                    timestamp: perfNow
                });
                setHandTelemetry({
                    ...analysis,
                    latencyMs: Number(durationMs.toFixed(1)),
                    visionFps: liveFps
                });
                if (analysis.cue && analysis.cue !== lastHandCueRef.current) {
                    lastHandCueRef.current = analysis.cue;
                    pushLog(`Hand [${analysis.channel}]: ${analysis.cue} (${Math.round(analysis.confidence * 100)}%)`);
                } else if (!analysis.cue) {
                    lastHandCueRef.current = null;
                }
            }
        }

        if (hasFaceNow && landmarks[1]) {
            facePosRef.current = { cx: landmarks[1].x, cy: landmarks[1].y };
            if (stagePhaseRef.current !== 'choosing_card') {
                const gx = Number.isFinite(signals.gazeX) ? signals.gazeX : 0.5;
                centerBaselineRef.current = {
                    gazeX: centerBaselineRef.current.gazeX * 0.92 + gx * 0.08,
                    yaw: centerBaselineRef.current.yaw * 0.92 + yaw * 0.08
                };
            }
        } else {
            facePosRef.current = null;
        }

        const exprDelta = hasFaceNow && blendshapes
            ? collectorRef.current.computeExpressionDelta(blendshapes)
            : 0;

        const cog = classifierRef.current.recordSample({
            hasFace: hasFaceNow,
            gazeX: signals.gazeX ?? 0.5,
            gazeY: signals.gazeY ?? 0.5,
            yaw,
            eyelidOpenness: signals.eyelidOpenness ?? 0.8,
            expressionDelta: exprDelta,
            timestamp: perfNow
        });
        setCogTelemetry(cog);

        const phase = stagePhaseRef.current;

        if ((phase === 'typing' || phase === 'reading' || phase === 'baseline') && hasFaceNow) {
            collectorRef.current.recordFrame({
                blendshapes,
                gazeX: signals.gazeX ?? 0.5,
                gazeY: signals.gazeY ?? 0.5,
                timestamp: perfNow
            });
        }

        if (phase === 'reading') {
            const gate = readingGateRef.current.recordSample({
                hasFace: hasFaceNow,
                gazeX: signals.gazeX ?? 0.5,
                gazeY: signals.gazeY ?? 0.5,
                eyelidOpenness: signals.eyelidOpenness ?? 0.8,
                cognitiveState: cog,
                timestamp: perfNow
            });
            setGateProgress(gate.progress);
            setGateNote(
                gate.confirmed
                    ? `Confirmed via: ${gate.confirmReason}`
                    : gate.isExtended
                        ? 'Holding open — still reading/scanning'
                        : cog.eyeContactReturn
                            ? 'Eye contact detected!'
                            : 'Waiting for reading completion...'
            );

            if (gate.confirmed) {
                pushLog(`ReadingGate confirmed (${gate.confirmReason})`);
                if (activeEpisodeRef.current === 'full_turn') {
                    collectorRef.current.startObservation(perfNow);
                    setStagePhase('observing');
                    pushLog('Transitioned → Observation window');
                } else {
                    setStagePhase('done');
                }
            }
            return;
        }

        if (phase === 'observing') {
            if (activeEpisodeRef.current === 'hands') return;
            if (hasFaceNow) {
                collectorRef.current.recordFrame({
                    blendshapes,
                    gazeX: signals.gazeX ?? 0.5,
                    gazeY: signals.gazeY ?? 0.5,
                    timestamp: perfNow
                });
                setLiveSignals(collectorRef.current.getLiveSignals());
            }

            const evalRes = collectorRef.current.evaluateWindow(perfNow, cog);
            setGateProgress(evalRes.progress);
            setGateNote(
                evalRes.isSettling
                    ? 'Feedback detected — waiting natural settle tail...'
                    : evalRes.isExtended
                        ? 'Soft-extended — person still scanning/reading'
                        : 'Observing reaction...'
            );

            if (evalRes.shouldClose) {
                const summary = collectorRef.current.summarize();
                setLastSummary(summary);
                setStagePhase('done');
                pushLog(`Observation closed (${evalRes.reason}) → ${summary.verdict}`);
            }
            return;
        }

        if (phase === 'choosing_card') {
            const sel = cardSelectorRef.current.recordSample({
                gazeX: signals.gazeX ?? 0.5,
                landmarks,
                hasFace: hasFaceNow,
                cognitiveState: cog,
                timestamp: perfNow
            });
            setFocusedCardIndex(sel.focusedIndex);
            setCardDwellProgress(sel.progress);
            setCardFocusX(sel.focusX);
            setIsExploringCards(sel.isExploring);
            setIsPausedByScan(sel.isPausedByScan);

            if (sel.selectedCard) {
                setSelectedCard(sel.selectedCard);
                setStagePhase('done');
                pushLog(`Card locked: "${sel.selectedCard.title}"`);
            }
        }
    }, [pushLog]);

    const {
        animationState: userAnimationState,
        isCameraOn,
        cameraStatus,
        cameraError,
        isTracked,
        toggleCamera,
        videoRef
    } = useSubliminal({
        initialIsCameraOn: true,
        analysisFrequency: 30,
        enableMultiTrack: false,
        mode: 'classic',
        onAnalysisFrame: handleAnalysisFrame
    });

    // Ensure camera turns on automatically when entering the studio
    const ensuredCameraRef = useRef(false);
    useEffect(() => {
        if (!ensuredCameraRef.current) {
            ensuredCameraRef.current = true;
            if (!isCameraOn) toggleCamera();
        }
    }, [isCameraOn, toggleCamera]);

    // Stable callback ref so React never detaches/stops the camera stream on re-renders
    const handleVideoRef = useCallback((el) => {
        videoElRef.current = el;
        if (typeof videoRef === 'function') videoRef(el);
        else if (videoRef) videoRef.current = el;
    }, [videoRef]);

    // Feed head gestures into classifier & collector
    useEffect(() => {
        const params = userAnimationState?.parameters;
        if (params?.meaningActive && params?.meaningAction) {
            const now = performance.now();
            classifierRef.current.recordGesture(params.meaningAction, now);
            pushLog(`Gesture: ${params.meaningAction}`);
            if (stagePhaseRef.current === 'observing') {
                collectorRef.current.recordGesture({ type: params.meaningAction, confidence: 0.85 }, now);
                setLiveSignals(collectorRef.current.getLiveSignals());
            }
        }
    }, [userAnimationState, pushLog]);

    const handleSaveToStatic = async () => {
        setIsSaving(true);
        setSaveStatus(null);
        try {
            if (isDev) {
                const res = await saveOracleParamsToDisk(config);
                setConfig((prev) => ({ ...prev, updatedAt: res.params?.updatedAt || new Date().toISOString() }));
                setSaveStatus({ ok: true, text: `Saved ${config.paramVersion} → src/config/oracleParams.json` });
                pushLog(`Persisted static config (${config.paramVersion})`);
            } else {
                handleExportJson();
                setSaveStatus({ ok: true, text: 'Downloaded oracleParams.json (replace src/config/oracleParams.json locally)' });
            }
        } catch (err) {
            setSaveStatus({ ok: false, text: err?.message || 'Failed to save static config.' });
        } finally {
            setIsSaving(false);
        }
    };

    const handleExportJson = () => {
        const payload = serializeStaticParams(config);
        const blob = new Blob([`${JSON.stringify(payload, null, 2)}\n`], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `oracleParams-${payload.paramVersion || 'custom'}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleResetToStatic = () => {
        const fresh = resetOracleConfig();
        setConfig(fresh);
        setSaveStatus({ ok: true, text: `Reset to static defaults (${fresh.paramVersion})` });
        pushLog('Reset sliders to static oracleParams.json');
    };

    const expressiveEyeState = {
        parameters: {
            gazeX: eyeDirective.gazeTarget.x,
            gazeY: eyeDirective.gazeTarget.y,
            pupilScale: eyeDirective.pupilScale,
            isBlinking: false,
            eyelidOpenness: 0.9,
            emotion: eyeDirective.emotion,
            emotionConfidence: 0.9,
            emotionActive: eyeDirective.emotion !== 'neutral',
            meaningActive: Boolean(eyeAction),
            meaningAction: eyeAction?.action || null,
            meaning: eyeAction ? `${eyeAction.action}_${eyeAction.nonce}` : null,
            meaningPhase: eyeAction ? 'start' : 'end'
        }
    };

    const stateBadgeClass = STATE_BADGE_STYLES[cogTelemetry.state] || STATE_BADGE_STYLES.away;

    return (
        <div className="h-screen w-screen overflow-hidden bg-[#07070c] text-white flex flex-col">
            <video
                ref={handleVideoRef}
                className="fixed top-0 left-0 w-px h-px opacity-0 pointer-events-none"
                autoPlay
                playsInline
                muted
            />

            {/* Top Studio Header */}
            <header className="shrink-0 z-40 border-b border-white/10 bg-[#0a0a12]/90 backdrop-blur-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                    <a
                        href={appRouteUrl('')}
                        className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-white/80 transition-colors"
                    >
                        ← Overview
                    </a>
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-sm font-semibold text-white">Episodes Finetuning Studio</h1>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 font-mono">
                                {isDev ? 'DEV · LIVE DISK SAVE' : 'READ-ONLY · EXPORT'}
                            </span>
                        </div>
                        <p className="text-[11px] text-white/45 font-mono">
                            app v{buildInfo.appVersion} · params {config.paramVersion} · {buildInfo.gitHash}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={toggleCamera}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors ${
                            !isCameraOn
                                ? 'bg-rose-500/15 border-rose-400/40 text-rose-200 hover:bg-rose-500/25'
                                : cameraError
                                    ? 'bg-rose-500/20 border-rose-400/50 text-rose-200'
                                    : !visionReady
                                        ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                                        : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                        }`}
                    >
                        <span
                            className={`w-2 h-2 rounded-full ${
                                !isCameraOn || cameraError
                                    ? 'bg-rose-400'
                                    : !visionReady
                                        ? 'bg-amber-400 animate-pulse'
                                        : 'bg-emerald-400'
                            }`}
                        />
                        {!isCameraOn
                            ? 'Camera Off (Enable)'
                            : cameraStatus === 'requesting'
                                ? 'Requesting Camera...'
                                : !visionReady
                                    ? 'Booting Vision...'
                                    : isTracked
                                        ? 'Vision Live'
                                        : 'Camera Live'}
                    </button>

                    <div className="flex items-center gap-1 bg-black/40 border border-white/10 rounded-xl px-2 py-1">
                        <span className="text-[10px] text-white/45 uppercase">Tag</span>
                        <input
                            type="text"
                            value={config.paramVersion}
                            onChange={(e) => updateRootMeta({ paramVersion: e.target.value })}
                            className="w-24 bg-transparent text-xs font-mono text-emerald-300 focus:outline-none"
                        />
                        <button
                            type="button"
                            onClick={() => updateRootMeta({ paramVersion: bumpParamVersion(config.paramVersion) })}
                            title="Bump parameter version tag"
                            className="px-1.5 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[10px] text-white/80 cursor-pointer"
                        >
                            +1
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={handleResetToStatic}
                        className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-white/75 cursor-pointer"
                    >
                        Reset
                    </button>

                    <button
                        type="button"
                        onClick={handleExportJson}
                        className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-white/80 cursor-pointer"
                    >
                        Export JSON
                    </button>

                    <button
                        type="button"
                        disabled={isSaving}
                        onClick={handleSaveToStatic}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-xs font-semibold text-white shadow-lg shadow-emerald-600/25 cursor-pointer"
                    >
                        {isSaving ? 'Saving...' : isDev ? 'Save to oracleParams.json' : 'Download oracleParams.json'}
                    </button>
                </div>
            </header>

            {saveStatus && (
                <div
                    className={`shrink-0 px-4 py-1.5 text-xs border-b ${
                        saveStatus.ok
                            ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-200'
                            : 'bg-rose-950/60 border-rose-500/40 text-rose-200'
                    }`}
                >
                    {saveStatus.text}
                </div>
            )}

            {/* Main 3-Column Fixed-Viewport Studio Grid (no page scroll so the eye never shifts) */}
            <div className="flex-1 min-h-0 grid grid-cols-12 gap-3 p-3 max-w-[1600px] w-full mx-auto overflow-hidden">
                {/* Left Column: Cognitive State + Full-Height Transition Log */}
                <aside className="col-span-3 min-h-0 flex flex-col gap-3 overflow-hidden">
                    {/* Live Cognitive State Readout */}
                    <div className="shrink-0 rounded-2xl bg-white/[0.03] border border-white/10 p-3 space-y-2">
                        <div className="flex items-center justify-between gap-1 h-6">
                            <span className="text-[11px] uppercase tracking-wider text-white/45 font-semibold truncate">
                                Cognitive State
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border whitespace-nowrap shrink-0 ${stateBadgeClass}`}>
                                {cogTelemetry.state} ({Math.round(cogTelemetry.confidence * 100)}%)
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono">
                            <div className="p-2 rounded-lg bg-black/35 border border-white/5">
                                <div className="text-white/40 text-[10px]">Gaze Vel</div>
                                <div className="text-white/90">{cogTelemetry.gazeVelocity.toFixed(2)} /s</div>
                            </div>
                            <div className="p-2 rounded-lg bg-black/35 border border-white/5">
                                <div className="text-white/40 text-[10px]">Eye Contact</div>
                                <div className={cogTelemetry.isLookingAtEye ? 'text-emerald-300' : 'text-white/70'}>
                                    {cogTelemetry.eyeContactMs} ms
                                </div>
                            </div>
                            <div className="p-2 rounded-lg bg-black/35 border border-white/5">
                                <div className="text-white/40 text-[10px]">Text Zone</div>
                                <div className="text-white/90">{cogTelemetry.textZoneMs} ms</div>
                            </div>
                            <div className="p-2 rounded-lg bg-black/35 border border-white/5">
                                <div className="text-white/40 text-[10px]">Expr Delta</div>
                                <div className="text-white/90">{cogTelemetry.expressionDelta.toFixed(2)}</div>
                            </div>
                        </div>

                        <div
                            className={`h-7 px-2.5 rounded-lg border text-[10px] flex items-center transition-colors ${
                                cogTelemetry.eyeContactReturn
                                    ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                                    : 'bg-black/25 border-white/5 text-white/35'
                            }`}
                        >
                            {cogTelemetry.eyeContactReturn
                                ? 'Eye-contact return active (end-of-reading cue)'
                                : 'Eye-contact return: standby'}
                        </div>
                    </div>

                    {/* Full-Height Event Timeline */}
                    <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3 flex-1 min-h-0 flex flex-col overflow-hidden">
                        <div className="shrink-0 flex items-center justify-between mb-2">
                            <span className="text-[11px] uppercase tracking-wider text-white/45 font-semibold">
                                Transition Log
                            </span>
                            {eventLog.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => setEventLog([])}
                                    className="text-[10px] text-white/40 hover:text-white/75 cursor-pointer"
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                        <div className="flex-1 min-h-0 overflow-y-auto space-y-1 font-mono text-[10px] text-white/65 pr-1">
                            {eventLog.length === 0 ? (
                                <div className="text-white/30">Waiting for events...</div>
                            ) : (
                                eventLog.map((line, i) => <div key={i} className="leading-relaxed">{line}</div>)
                            )}
                        </div>
                    </div>
                </aside>

                {/* Center Column: Live Isolated Stage (fixed viewport position) */}
                <main className="col-span-5 min-h-0 rounded-3xl bg-white/[0.02] border border-white/10 p-4 flex flex-col items-center justify-between overflow-hidden">
                    {/* Stage Controls */}
                    <div className="w-full flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-mono text-white/80">
                                phase: {stagePhase}
                            </span>
                            {(activeEpisode === 'reading' || activeEpisode === 'full_turn') && (
                                <div className="flex items-center gap-1">
                                    {['short', 'medium', 'long'].map((len) => (
                                        <button
                                            key={len}
                                            type="button"
                                            onClick={() => setSampleLength(len)}
                                            className={`px-2 py-0.5 rounded-md text-[10px] capitalize cursor-pointer border ${
                                                sampleLength === len
                                                    ? 'bg-purple-500/25 border-purple-400/50 text-purple-200'
                                                    : 'bg-white/[0.04] border-white/10 text-white/55'
                                            }`}
                                        >
                                            {len}
                                        </button>
                                    ))}
                                </div>
                            )}
                            {activeEpisode === 'cards' && (
                                <div className="flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() => setSpreadType('tarot')}
                                        className={`px-2 py-0.5 rounded-md text-[10px] cursor-pointer border ${
                                            spreadType === 'tarot'
                                                ? 'bg-purple-500/25 border-purple-400/50 text-purple-200'
                                                : 'bg-white/[0.04] border-white/10 text-white/55'
                                        }`}
                                    >
                                        3-Card Tarot
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSpreadType('story')}
                                        className={`px-2 py-0.5 rounded-md text-[10px] cursor-pointer border ${
                                            spreadType === 'story'
                                                ? 'bg-purple-500/25 border-purple-400/50 text-purple-200'
                                                : 'bg-white/[0.04] border-white/10 text-white/55'
                                        }`}
                                    >
                                        2-Card Story
                                    </button>
                                </div>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={() => startEpisode(activeEpisode)}
                            className="px-3 py-1 rounded-full bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/40 text-xs text-purple-200 font-medium cursor-pointer"
                        >
                            ▶ Replay Episode
                        </button>
                    </div>

                    {/* Camera / Vision Booting Banner */}
                    {(cameraError || !isCameraOn || !visionReady) && (
                        <div className="w-full mt-3 px-3.5 py-2.5 rounded-xl bg-amber-950/40 border border-amber-400/30 text-xs text-amber-200 flex items-center justify-between gap-3">
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
                                {cameraError
                                    ? cameraError
                                    : !isCameraOn
                                        ? 'Camera is turned off. Turn it on to test live vision episodes.'
                                        : cameraStatus === 'requesting'
                                            ? 'Requesting webcam permission...'
                                            : 'Booting camera & MediaPipe FaceLandmarker (~2s)...'}
                            </span>
                            {!isCameraOn && (
                                <button
                                    type="button"
                                    onClick={toggleCamera}
                                    className="shrink-0 px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-100 font-medium cursor-pointer"
                                >
                                    Turn On
                                </button>
                            )}
                        </div>
                    )}

                    {/* Eye + Prompt + Cards */}
                    <div className="flex flex-col items-center justify-center w-full my-4">
                        <DynamicEyeLogo
                            id="episodes-studio-eye"
                            size={150}
                            isFocused={isCameraOn}
                            isOpen={isCameraOn}
                            isCameraOn={isCameraOn}
                            animationState={expressiveEyeState}
                            mirrorSignals={false}
                        />

                        <p className="mt-4 text-center text-base md:text-lg text-white/90 font-light leading-relaxed max-w-md min-h-[3.5rem]">
                            {typedText}
                        </p>

                        {spreadCards.length > 0 && (
                            <div className="w-full mt-2">
                                <CardTableStage
                                    cards={spreadCards}
                                    focusedIndex={focusedCardIndex}
                                    dwellProgress={cardDwellProgress}
                                    focusX={cardFocusX}
                                    isExploring={isExploringCards || isPausedByScan}
                                    selectedCard={selectedCard}
                                    isChoosing={stagePhase === 'choosing_card'}
                                    onManualSelect={(card) => {
                                        setSelectedCard(card);
                                        setStagePhase('done');
                                        pushLog(`Manual card select: "${card.title}"`);
                                    }}
                                />
                                {isPausedByScan && stagePhase === 'choosing_card' && (
                                    <p className="text-center text-xs text-amber-300 mt-2">
                                        Dwell paused while scanning cards...
                                    </p>
                                )}
                            </div>
                        )}

                        {activeEpisode === 'hands' && (
                            <div className="w-full mt-3 space-y-2.5">
                                {handModelStatus === 'loading' && (
                                    <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-400/30 space-y-2">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-purple-200 truncate pr-3">
                                                {handLoadText || 'Loading MediaPipe GestureRecognizer...'}
                                            </span>
                                            <span className="text-purple-300 font-mono shrink-0">
                                                {Math.round(handLoadProgress * 100)}%
                                            </span>
                                        </div>
                                        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-purple-500 to-emerald-400 transition-all duration-200"
                                                style={{ width: `${Math.max(6, Math.round(handLoadProgress * 100))}%` }}
                                            />
                                        </div>
                                    </div>
                                )}
                                {handModelStatus === 'error' && (
                                    <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-400/40 text-xs text-rose-200 flex items-center justify-between gap-3">
                                        <span>{handModelError || 'Could not load hand gesture recognizer.'}</span>
                                        <button
                                            type="button"
                                            onClick={loadHandRecognizer}
                                            className="shrink-0 px-2.5 py-1 rounded-lg bg-rose-500/25 hover:bg-rose-500/35 text-rose-100 font-medium cursor-pointer"
                                        >
                                            Retry
                                        </button>
                                    </div>
                                )}

                                <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                                    <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
                                        <div className="text-[10px] text-white/40">Vision FPS</div>
                                        <div className="text-white/90 text-sm">{handTelemetry.visionFps}</div>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
                                        <div className="text-[10px] text-white/40">Hand Latency</div>
                                        <div className={handTelemetry.latencyMs > 20 ? 'text-amber-300 text-sm' : 'text-emerald-300 text-sm'}>
                                            {handTelemetry.latencyMs} ms
                                        </div>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
                                        <div className="text-[10px] text-white/40">Occlusion Guard</div>
                                        <div className={handTelemetry.isOccludingFace ? 'text-amber-300 text-xs font-semibold' : 'text-emerald-300 text-xs'}>
                                            {handTelemetry.isOccludingFace ? 'ACTIVE' : 'CLEAR'}
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className={`p-3.5 rounded-xl border text-center transition-colors ${
                                        handTelemetry.channel === 'unaware'
                                            ? 'bg-amber-500/15 border-amber-400/45 text-amber-100'
                                            : handTelemetry.channel === 'aware'
                                                ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-100'
                                                : 'bg-white/[0.03] border-white/10 text-white/55'
                                    }`}
                                >
                                    {handTelemetry.cue ? (
                                        <>
                                            <div className="text-[10px] uppercase tracking-wider font-mono opacity-80">
                                                {handTelemetry.channel} non-verbal cue · {Math.round(handTelemetry.confidence * 100)}%
                                            </div>
                                            <div className="text-sm font-semibold mt-0.5 font-mono">
                                                {handTelemetry.cue}
                                            </div>
                                            <div className="text-xs opacity-85 mt-0.5">{handTelemetry.meaning}</div>
                                        </>
                                    ) : (
                                        <div className="text-xs">
                                            {handTelemetry.hasHand
                                                ? `Hand visible · vel ${handTelemetry.velocity}/s · raw: ${handTelemetry.rawGesture || 'None'}`
                                                : 'No hand in frame — raise a hand, rest your chin, or gesture naturally'}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeEpisode === 'eye' && (
                            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                                {['observing', 'thinking', 'typing', 'reading'].map((p) => (
                                    <button
                                        key={p}
                                        type="button"
                                        onClick={() => setSimEyePhase(p)}
                                        className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                                            simEyePhase === p
                                                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                                                : 'bg-white/[0.04] border-white/10 text-white/65'
                                        }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                                <select
                                    value={simEmotion}
                                    onChange={(e) => setSimEmotion(e.target.value)}
                                    className="px-2.5 py-1 rounded-lg bg-black/50 border border-white/15 text-xs text-white"
                                >
                                    {['warm', 'curious', 'happy', 'thinking', 'surprised', 'focused', 'neutral'].map((em) => (
                                        <option key={em} value={em}>{em}</option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    onClick={() => setSimDistracted((d) => !d)}
                                    className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                                        simDistracted
                                            ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                                            : 'bg-white/[0.04] border-white/10 text-white/65'
                                    }`}
                                >
                                    {simDistracted ? 'Distracted: ON' : 'Distracted: OFF'}
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Gate Progress & Summary Footer */}
                    <div className="w-full space-y-2">
                        {(stagePhase === 'reading' || stagePhase === 'observing') && (
                            <div className="space-y-1">
                                <div className="flex items-center justify-between text-[11px] text-white/60">
                                    <span>{gateNote}</span>
                                    <span className="font-mono">{Math.round(gateProgress * 100)}%</span>
                                </div>
                                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-purple-500 to-emerald-400 transition-all duration-150"
                                        style={{ width: `${Math.round(gateProgress * 100)}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        {liveSignals.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                                {liveSignals.map((sig) => (
                                    <span key={sig} className="px-2 py-0.5 rounded-full text-[10px] bg-white/[0.06] border border-white/10 text-white/75">
                                        {sig}
                                    </span>
                                ))}
                            </div>
                        )}

                        {lastSummary && (
                            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-xs">
                                <div className="font-semibold text-emerald-200">
                                    Verdict: <span className="font-mono">{lastSummary.verdict}</span>
                                </div>
                                <div className="text-white/70 text-[11px] mt-0.5">{lastSummary.interpretationHint}</div>
                            </div>
                        )}
                    </div>
                </main>

                {/* Right Column: Independently Scrollable Scoped Parameter Sliders */}
                <section className="col-span-4 min-h-0 rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-4 overflow-y-auto">
                    <div className="pb-3 border-b border-white/10 space-y-3">
                        <div className="text-[11px] uppercase tracking-wider text-white/45 font-semibold">
                            Global Pacing Multiplier
                        </div>
                        <SliderRow
                            label="Speed Multiplier (higher = calmer)"
                            value={config.pacing.speedMultiplier}
                            min={0.5}
                            max={2.0}
                            step={0.05}
                            unit="×"
                            hint="1.0× = 2× calmer v1.4 baseline. Increase for even slower rhythm."
                            onChange={(v) => updateSection('pacing', { speedMultiplier: v })}
                        />
                    </div>

                    {(activeEpisode === 'reading' || activeEpisode === 'full_turn') && (
                        <div className="space-y-3">
                            <div className="text-[11px] uppercase tracking-wider text-sky-300/80 font-semibold">
                                Reading & Eye-Contact Gate
                            </div>
                            <SliderRow
                                label="Typing Speed"
                                value={config.pacing.typingMsPerChar}
                                min={20}
                                max={100}
                                step={2}
                                unit=" ms/char"
                                onChange={(v) => updateSection('pacing', { typingMsPerChar: v })}
                            />
                            <SliderRow
                                label="Min Post-Type Reading"
                                value={config.readingGate.minPostTypeMs}
                                min={800}
                                max={5000}
                                step={100}
                                unit=" ms"
                                onChange={(v) => updateSection('readingGate', { minPostTypeMs: v })}
                            />
                            <SliderRow
                                label="Required Attentive Time"
                                value={config.readingGate.requiredAttentiveMs}
                                min={600}
                                max={4000}
                                step={100}
                                unit=" ms"
                                onChange={(v) => updateSection('readingGate', { requiredAttentiveMs: v })}
                            />
                            <SliderRow
                                label="Reading Time / Word"
                                value={config.readingGate.msPerWord}
                                min={60}
                                max={300}
                                step={10}
                                unit=" ms"
                                onChange={(v) => updateSection('readingGate', { msPerWord: v })}
                            />
                            <SliderRow
                                label="Extend While Still Reading"
                                value={config.readingGate.extendWhileReadingMs}
                                min={0}
                                max={6000}
                                step={250}
                                unit=" ms"
                                onChange={(v) => updateSection('readingGate', { extendWhileReadingMs: v })}
                            />
                            <SliderRow
                                label="Eye-Contact Zone Max Y"
                                value={config.cognitiveState.eyeZoneMaxY}
                                min={0.3}
                                max={0.65}
                                step={0.02}
                                hint="Gaze Y above this threshold counts as looking into the Oracle eye."
                                onChange={(v) => updateSection('cognitiveState', { eyeZoneMaxY: v })}
                            />
                            <SliderRow
                                label="Eye-Contact End-Read Hold"
                                value={config.cognitiveState.eyeContactEndReadMs}
                                min={150}
                                max={1200}
                                step={50}
                                unit=" ms"
                                onChange={(v) => updateSection('cognitiveState', { eyeContactEndReadMs: v })}
                            />
                            <ToggleRow
                                label="End Reading on Eye-Contact Return"
                                checked={config.readingGate.endOnEyeContact}
                                hint="Looking up into the eye after reading text advances naturally."
                                onChange={(v) => updateSection('readingGate', { endOnEyeContact: v })}
                            />
                            <ToggleRow
                                label="End Reading on Eye Contact + Feedback"
                                checked={config.readingGate.endOnEyeContactWithFeedback}
                                hint="Nodding/smiling while looking at the eye advances even sooner."
                                onChange={(v) => updateSection('readingGate', { endOnEyeContactWithFeedback: v })}
                            />
                        </div>
                    )}

                    {(activeEpisode === 'reaction' || activeEpisode === 'full_turn') && (
                        <div className="space-y-3 pt-2 border-t border-white/10">
                            <div className="text-[11px] uppercase tracking-wider text-fuchsia-300/80 font-semibold">
                                Reaction & Feedback Window
                            </div>
                            <SliderRow
                                label="Observation Window"
                                value={config.reactionWindow.windowDurationMs}
                                min={3000}
                                max={16000}
                                step={250}
                                unit=" ms"
                                onChange={(v) => updateSection('reactionWindow', { windowDurationMs: v })}
                            />
                            <SliderRow
                                label="Max Soft Extension"
                                value={config.reactionWindow.maxExtensionMs}
                                min={0}
                                max={8000}
                                step={250}
                                unit=" ms"
                                onChange={(v) => updateSection('reactionWindow', { maxExtensionMs: v })}
                            />
                            <SliderRow
                                label="Early-Exit Grace Floor"
                                value={config.reactionWindow.earlyExitMinMs}
                                min={800}
                                max={5000}
                                step={100}
                                unit=" ms"
                                onChange={(v) => updateSection('reactionWindow', { earlyExitMinMs: v })}
                            />
                            <SliderRow
                                label="Feedback Settle Tail"
                                value={config.reactionWindow.feedbackSettleMs}
                                min={200}
                                max={2500}
                                step={100}
                                unit=" ms"
                                hint="Wait after a nod/smile so the person finishes expressing naturally."
                                onChange={(v) => updateSection('reactionWindow', { feedbackSettleMs: v })}
                            />
                            <SliderRow
                                label="Smile Sensitivity"
                                value={config.reactionWindow.smileThreshold}
                                min={0.08}
                                max={0.35}
                                step={0.01}
                                onChange={(v) => updateSection('reactionWindow', { smileThreshold: v })}
                            />
                            <ToggleRow
                                label="Extend While Scanning / Reading"
                                checked={config.reactionWindow.extendWhileScanning}
                                onChange={(v) => updateSection('reactionWindow', { extendWhileScanning: v })}
                            />
                            <ToggleRow
                                label="Require Eye Contact for Early Exit"
                                checked={config.reactionWindow.requireEyeContactForEarlyExit}
                                hint="Only exit early on feedback when looking at the eye."
                                onChange={(v) => updateSection('reactionWindow', { requireEyeContactForEarlyExit: v })}
                            />
                        </div>
                    )}

                    {activeEpisode === 'cards' && (
                        <div className="space-y-3">
                            <div className="text-[11px] uppercase tracking-wider text-amber-300/80 font-semibold">
                                Card Scan & Decision
                            </div>
                            <SliderRow
                                label="Exploration Grace"
                                value={config.cardSelection.exploreGraceMs}
                                min={0}
                                max={8000}
                                step={250}
                                unit=" ms"
                                onChange={(v) => updateSection('cardSelection', { exploreGraceMs: v })}
                            />
                            <SliderRow
                                label="Dwell Lock-In Time"
                                value={config.cardSelection.dwellThresholdMs}
                                min={1500}
                                max={9000}
                                step={250}
                                unit=" ms"
                                onChange={(v) => updateSection('cardSelection', { dwellThresholdMs: v })}
                            />
                            <SliderRow
                                label="Scanning Velocity Freeze"
                                value={config.cardSelection.scanningVelocityThreshold}
                                min={0.15}
                                max={1.0}
                                step={0.05}
                                unit=" /s"
                                onChange={(v) => updateSection('cardSelection', { scanningVelocityThreshold: v })}
                            />
                            <SliderRow
                                label="Iris Gaze Weight"
                                value={config.cardSelection.gazeWeight}
                                min={0.1}
                                max={0.9}
                                step={0.05}
                                onChange={(v) => updateSection('cardSelection', { gazeWeight: v })}
                            />
                            <SliderRow
                                label="Head Yaw Weight"
                                value={config.cardSelection.yawWeight}
                                min={0.1}
                                max={0.9}
                                step={0.05}
                                onChange={(v) => updateSection('cardSelection', { yawWeight: v })}
                            />
                            <SliderRow
                                label="Zone Hysteresis"
                                value={config.cardSelection.hysteresis}
                                min={0.01}
                                max={0.1}
                                step={0.005}
                                onChange={(v) => updateSection('cardSelection', { hysteresis: v })}
                            />
                            <ToggleRow
                                label="Pause Dwell While Scanning"
                                checked={config.cardSelection.pauseDwellWhileScanning}
                                hint="Freezes card lock-in while eyes are still moving across cards."
                                onChange={(v) => updateSection('cardSelection', { pauseDwellWhileScanning: v })}
                            />
                        </div>
                    )}

                    {activeEpisode === 'eye' && (
                        <div className="space-y-3">
                            <div className="text-[11px] uppercase tracking-wider text-emerald-300/80 font-semibold">
                                Eye Choreography
                            </div>
                            <SliderRow
                                label="Follow Face Strength"
                                value={config.eye.followFaceStrength}
                                min={0.2}
                                max={1.2}
                                step={0.05}
                                onChange={(v) => updateSection('eye', { followFaceStrength: v })}
                            />
                            <SliderRow
                                label="Thinking Pupil Scale"
                                value={config.eye.thinkingPupilScale}
                                min={1.0}
                                max={1.8}
                                step={0.04}
                                onChange={(v) => updateSection('eye', { thinkingPupilScale: v })}
                            />
                            <SliderRow
                                label="Distracted Threshold"
                                value={config.pacing.distractedThresholdMs}
                                min={2000}
                                max={10000}
                                step={250}
                                unit=" ms"
                                onChange={(v) => updateSection('pacing', { distractedThresholdMs: v })}
                            />
                            <ToggleRow
                                label="Enable LLM Eye Control"
                                checked={config.eye.enableLLMEyeControl}
                                onChange={(v) => updateSection('eye', { enableLLMEyeControl: v })}
                            />
                            <ToggleRow
                                label="Attract Attention Double-Blink"
                                checked={config.eye.attractAttentionEnabled}
                                onChange={(v) => updateSection('eye', { attractAttentionEnabled: v })}
                            />
                        </div>
                    )}

                    {activeEpisode === 'hands' && (
                        <div className="space-y-3">
                            <div className="text-[11px] uppercase tracking-wider text-amber-300/80 font-semibold">
                                Hand Cues (Aware & Unaware)
                            </div>
                            <SliderRow
                                label="Recognizer Throttle"
                                value={config.handGestures.throttleHz}
                                min={2}
                                max={15}
                                step={1}
                                unit=" Hz"
                                hint="Lower Hz keeps GPU/CPU headroom high alongside FaceLandmarker + WebLLM."
                                onChange={(v) => updateSection('handGestures', { throttleHz: v })}
                            />
                            <SliderRow
                                label="Aware Gesture Hold"
                                value={config.handGestures.holdMs}
                                min={150}
                                max={1200}
                                step={50}
                                unit=" ms"
                                onChange={(v) => updateSection('handGestures', { holdMs: v })}
                            />
                            <SliderRow
                                label="Chin / Face Touch Hold"
                                value={config.handGestures.chinTouchHoldMs}
                                min={200}
                                max={1500}
                                step={50}
                                unit=" ms"
                                hint="Time hand must rest near chin/face to trigger unaware pensive cue."
                                onChange={(v) => updateSection('handGestures', { chinTouchHoldMs: v })}
                            />
                            <SliderRow
                                label="Face Proximity Radius"
                                value={config.handGestures.faceProximityThreshold}
                                min={0.06}
                                max={0.28}
                                step={0.01}
                                onChange={(v) => updateSection('handGestures', { faceProximityThreshold: v })}
                            />
                            <SliderRow
                                label="Reactive Hold Velocity"
                                value={config.handGestures.reactiveHoldVelocityMin}
                                min={0.2}
                                max={1.2}
                                step={0.05}
                                unit=" /s"
                                hint="Minimum raise speed for instinctive 'wait / slow down' palm cue."
                                onChange={(v) => updateSection('handGestures', { reactiveHoldVelocityMin: v })}
                            />
                            <SliderRow
                                label="Enthusiasm Motion Velocity"
                                value={config.handGestures.enthusiasmVelocityThreshold}
                                min={0.4}
                                max={1.6}
                                step={0.05}
                                unit=" /s"
                                onChange={(v) => updateSection('handGestures', { enthusiasmVelocityThreshold: v })}
                            />
                            <SliderRow
                                label="Min Classifier Confidence"
                                value={config.handGestures.minConfidence}
                                min={0.5}
                                max={0.95}
                                step={0.05}
                                onChange={(v) => updateSection('handGestures', { minConfidence: v })}
                            />
                            <ToggleRow
                                label="Face Occlusion Guard"
                                checked={config.handGestures.occlusionGuard}
                                hint="Flags when a hand covers the face so facial expression deltas can be frozen."
                                onChange={(v) => updateSection('handGestures', { occlusionGuard: v })}
                            />
                            <ToggleRow
                                label="Enable Hand Cues in Main Oracle (Experimental)"
                                checked={config.handGestures.enabled}
                                hint="Flag stored in oracleParams.json when ready to graduate from Studio."
                                onChange={(v) => updateSection('handGestures', { enabled: v })}
                            />
                        </div>
                    )}

                    {/* Notes for this param version */}
                    <div className="pt-3 border-t border-white/10">
                        <label className="block text-[11px] text-white/50 mb-1">Version Notes (saved in oracleParams.json)</label>
                        <input
                            type="text"
                            value={config.notes || ''}
                            onChange={(e) => updateRootMeta({ notes: e.target.value })}
                            placeholder="e.g. slower reading gate, firmer eye-contact return"
                            className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-white/15 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-400/60"
                        />
                    </div>
                </section>
            </div>

            {/* Bottom Footer: Episodes Switcher Bar */}
            <footer className="shrink-0 border-t border-white/10 bg-[#0a0a12]/95 backdrop-blur-xl px-3 py-2">
                <div className="max-w-[1600px] mx-auto grid grid-cols-6 gap-2 overflow-x-auto">
                    {EPISODES.map((ep) => {
                        const active = ep.id === activeEpisode;
                        return (
                            <button
                                key={ep.id}
                                type="button"
                                onClick={() => setActiveEpisode(ep.id)}
                                title={ep.desc}
                                className={`text-left px-3 py-2 rounded-xl border transition-all cursor-pointer min-w-[140px] ${
                                    active
                                        ? 'bg-emerald-500/18 border-emerald-400/60 text-white shadow-sm'
                                        : 'bg-white/[0.02] border-white/8 hover:bg-white/[0.06] text-white/70'
                                }`}
                            >
                                <div className="text-[11px] font-semibold truncate">{ep.label}</div>
                                <div className="text-[10px] text-white/45 truncate mt-0.5">{ep.desc}</div>
                            </button>
                        );
                    })}
                </div>
            </footer>
        </div>
    );
};
