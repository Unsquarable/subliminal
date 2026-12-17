import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSubliminal } from '../../hooks/useSubliminal.js';
import { DynamicEyeLogo } from '../DynamicEyeLogo.jsx';
import { signalStore } from '../../orchestration/SignalStore.js';
import {
    computeExtendedFaceSignature,
    isFrontalFace,
    updateAverageSignature
} from '../../services/vision/faceSignature.js';
import { UserIdentityStore } from '../../services/oracle/UserIdentityStore.js';
import { ReactionWindowCollector } from '../../services/oracle/ReactionWindowCollector.js';
import { ReadingGate } from '../../services/oracle/ReadingGate.js';
import { CardGazeSelector, estimateMirroredHeadYaw } from '../../services/oracle/CardGazeSelector.js';
import { UserStateClassifier } from '../../services/oracle/UserStateClassifier.js';
import { computeEyeDirective } from '../../services/oracle/EyeController.js';
import {
    loadOracleConfig,
    saveOracleConfig,
    resetOracleConfig,
    scaleDuration
} from '../../services/oracle/oracleConfig.js';
import {
    LocalLLMEngine,
    ORACLE_MODELS,
    DEFAULT_ORACLE_MODEL_ID,
    LOCAL_SERVER_PRESETS
} from '../../services/oracle/LocalLLMEngine.js';
import { OracleGameManager } from '../../services/oracle/OracleGameManager.js';
import { ModelLoaderOverlay } from './ModelLoaderOverlay.jsx';
import { BeliefRecapPanel } from './BeliefRecapPanel.jsx';
import { OracleFinetunePanel } from './OracleFinetunePanel.jsx';
import { CardTableStage } from './CardTableStage.jsx';
import { appRouteUrl } from '../../App.jsx';

const ENROLLMENT_SAMPLES_NEEDED = 10;
const MODEL_STORAGE_KEY = 'subliminal_oracle_model_id';
const PROVIDER_STORAGE_KEY = 'subliminal_oracle_provider';
const SERVER_URL_STORAGE_KEY = 'subliminal_oracle_server_url';
const SERVER_MODEL_STORAGE_KEY = 'subliminal_oracle_server_model';

/**
 * OracleSession
 *
 * Mounted ONLY after setup & model loading.
 * - Eye follows the user's face position (looks AT you, never mirrors your gaze).
 * - Dilates pupil while thinking; wanders when nobody is present; looks mildly
 *   distracted then glances back at you with a blink when you look away.
 * - LLM directly controls the eye via structured `eyeCommand` tool directives.
 * - Live UX & Prompt Finetuning drawer lets you tune persona, pacing, and eye behavior.
 */
const OracleSession = ({
    identityStore,
    llmEngine,
    selectedModelId,
    engineMode,
    oracleConfig,
    onChangeConfig,
    onResetConfig,
    onBackToSetup
}) => {
    const [phase, setPhase] = useState('identifying'); // 'identifying' | 'choosing_card' | 'typing' | 'reading' | 'observing' | 'thinking' | 'paused'
    const [activeProfile, setActiveProfile] = useState(null);
    const [activeApproachName, setActiveApproachName] = useState('Learning Humans');
    const [beliefs, setBeliefs] = useState([]);
    const [fullUtterance, setFullUtterance] = useState('');
    const [typedText, setTypedText] = useState('');
    const [typingProgress, setTypingProgress] = useState(0);
    const [reactionRead, setReactionRead] = useState('');
    const [turnMode, setTurnMode] = useState('icebreaker');
    const [liveSignals, setLiveSignals] = useState([]);
    const [isUserReadingScreen, setIsUserReadingScreen] = useState(true);
    const [isUserDistracted, setIsUserDistracted] = useState(false);
    const [isRecapOpen, setIsRecapOpen] = useState(false);
    const [isFinetuneOpen, setIsFinetuneOpen] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    // Visual Card Spread State (for Symbolic Tarot & Storytelling Scenes)
    const [spreadCards, setSpreadCards] = useState([]);
    const [selectedCard, setSelectedCard] = useState(null);
    const [focusedCardIndex, setFocusedCardIndex] = useState(-1);
    const [cardDwellProgress, setCardDwellProgress] = useState([]);
    const [cardFocusX, setCardFocusX] = useState(0.5);
    const [isExploringCards, setIsExploringCards] = useState(false);

    // Expressive Eye Tool State (driven by EyeController + LLM eyeCommand)
    const [lastEyeCommand, setLastEyeCommand] = useState(null);
    const [eyeAction, setEyeAction] = useState(null);
    const [autonomousBlink, setAutonomousBlink] = useState(false);
    const [eyeDirective, setEyeDirective] = useState({
        gazeTarget: { x: 0.5, y: 0.48 },
        emotion: 'curious',
        pupilScale: 1.05
    });

    const collectorRef = useRef(null);
    const readingGateRef = useRef(null);
    const cardSelectorRef = useRef(null);
    const stateClassifierRef = useRef(null);
    const gameManagerRef = useRef(null);

    if (!collectorRef.current) {
        collectorRef.current = new ReactionWindowCollector({
            ...oracleConfig.reactionWindow,
            speedMultiplier: oracleConfig.pacing?.speedMultiplier
        });
    }
    if (!readingGateRef.current) {
        readingGateRef.current = new ReadingGate({
            ...oracleConfig.readingGate,
            speedMultiplier: oracleConfig.pacing?.speedMultiplier
        });
    }
    if (!cardSelectorRef.current) {
        cardSelectorRef.current = new CardGazeSelector({
            ...oracleConfig.cardSelection,
            speedMultiplier: oracleConfig.pacing?.speedMultiplier
        });
    }
    if (!stateClassifierRef.current) {
        stateClassifierRef.current = new UserStateClassifier(oracleConfig.cognitiveState);
    }
    if (!gameManagerRef.current) {
        gameManagerRef.current = new OracleGameManager({
            llmEngine,
            identityStore,
            config: oracleConfig
        });
    }

    const configRef = useRef(oracleConfig);
    const facePosRef = useRef(null); // { cx, cy }
    const centerBaselineRef = useRef({ gazeX: 0.5, yaw: 0 });
    const hasFaceRef = useRef(false);
    const lastAttentiveAtRef = useRef(Date.now());
    const lastEyeCommandRef = useRef(null);
    const typingProgressRef = useRef(0);
    const enrollmentAvgRef = useRef(null);
    const enrollmentCountRef = useRef(0);
    const phaseRef = useRef(phase);
    const isPausedRef = useRef(isPaused);
    const isUserDistractedRef = useRef(isUserDistracted);
    const focusedCardIndexRef = useRef(-1);
    const spreadCardCountRef = useRef(0);
    const selectingCardRef = useRef(false);
    const observationTimerRef = useRef(null);
    const typingTimerRef = useRef(null);
    const forceRecapNextRef = useRef(false);
    const closingWindowRef = useRef(false);
    const deliverTurnRef = useRef(null);
    const actionNonceRef = useRef(0);
    const lastAttractBlinkAtRef = useRef(0);

    useEffect(() => {
        configRef.current = oracleConfig;
        gameManagerRef.current?.setConfig(oracleConfig);
        const speedMultiplier = oracleConfig.pacing?.speedMultiplier ?? 1;
        collectorRef.current?.configure({
            ...oracleConfig.reactionWindow,
            speedMultiplier
        });
        readingGateRef.current?.configure({
            ...oracleConfig.readingGate,
            speedMultiplier
        });
        cardSelectorRef.current?.configure({
            ...oracleConfig.cardSelection,
            speedMultiplier
        });
        stateClassifierRef.current?.configure(oracleConfig.cognitiveState);
    }, [oracleConfig]);

    useEffect(() => { phaseRef.current = phase; }, [phase]);
    useEffect(() => { isPausedRef.current = isPaused; }, [isPaused]);
    useEffect(() => { isUserDistractedRef.current = isUserDistracted; }, [isUserDistracted]);
    useEffect(() => { typingProgressRef.current = typingProgress; }, [typingProgress]);
    useEffect(() => { lastEyeCommandRef.current = lastEyeCommand; }, [lastEyeCommand]);
    useEffect(() => { focusedCardIndexRef.current = focusedCardIndex; }, [focusedCardIndex]);
    useEffect(() => { spreadCardCountRef.current = spreadCards.length; }, [spreadCards.length]);

    const clearAllTimers = useCallback(() => {
        if (observationTimerRef.current) {
            clearTimeout(observationTimerRef.current);
            observationTimerRef.current = null;
        }
        if (typingTimerRef.current) {
            clearTimeout(typingTimerRef.current);
            typingTimerRef.current = null;
        }
    }, []);

    useEffect(() => () => clearAllTimers(), [clearAllTimers]);

    // Periodic EyeController tick (~10Hz) so eye smoothly follows face, wanders when alone,
    // dilates pupil while thinking, and glances back to attract attention when distracted.
    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            const directive = computeEyeDirective({
                phase: phaseRef.current,
                facePos: facePosRef.current,
                hasFace: hasFaceRef.current,
                isUserDistracted: isUserDistractedRef.current,
                typingProgress: typingProgressRef.current,
                focusedCardIndex: focusedCardIndexRef.current,
                cardCount: spreadCardCountRef.current,
                llmEyeCommand: lastEyeCommandRef.current,
                eyeConfig: configRef.current.eye,
                now
            });

            setEyeDirective({
                gazeTarget: directive.gazeTarget,
                emotion: directive.emotion,
                pupilScale: directive.pupilScale
            });

            // Friendly double-blink when trying to attract a distracted user's attention
            if (directive.shouldAttractBlink && now - lastAttractBlinkAtRef.current > 4000) {
                lastAttractBlinkAtRef.current = now;
                actionNonceRef.current += 1;
                setEyeAction({ action: 'doubleBlink', nonce: actionNonceRef.current });
            }
        }, 100);

        return () => clearInterval(interval);
    }, []);

    // Gentle autonomous blinking so the eye feels naturally alive
    useEffect(() => {
        let blinkTimer = null;
        let openTimer = null;
        const scheduleBlink = () => {
            const delay = 4200 + Math.random() * 3200;
            blinkTimer = setTimeout(() => {
                setAutonomousBlink(true);
                openTimer = setTimeout(() => {
                    setAutonomousBlink(false);
                    scheduleBlink();
                }, 160);
            }, delay);
        };
        scheduleBlink();
        return () => {
            if (blinkTimer) clearTimeout(blinkTimer);
            if (openTimer) clearTimeout(openTimer);
        };
    }, []);

    const finishObservationAndAdvance = useCallback(async () => {
        if (closingWindowRef.current || phaseRef.current !== 'observing') return;
        closingWindowRef.current = true;
        if (observationTimerRef.current) {
            clearTimeout(observationTimerRef.current);
            observationTimerRef.current = null;
        }

        const summary = collectorRef.current.summarize();
        setLiveSignals([]);
        setPhase('thinking');

        try {
            const forceRecap = forceRecapNextRef.current;
            forceRecapNextRef.current = false;

            const turn = await gameManagerRef.current.processReaction(summary, { forceRecap });
            if (turn && !isPausedRef.current) {
                deliverTurnRef.current?.(turn);
            }
        } catch (err) {
            console.error('[OracleSession] Turn error:', err);
            setPhase('paused');
        } finally {
            closingWindowRef.current = false;
        }
    }, []);

    const handleCardSelected = useCallback(async (card) => {
        if (selectingCardRef.current || !card) return;
        selectingCardRef.current = true;
        clearAllTimers();
        cardSelectorRef.current.reset();

        setSelectedCard(card);
        setFocusedCardIndex(-1);
        setCardDwellProgress([]);
        setPhase('thinking');

        try {
            const turn = await gameManagerRef.current.processCardSelection(card);
            if (turn && !isPausedRef.current) {
                deliverTurnRef.current?.(turn);
            }
        } catch (err) {
            console.error('[OracleSession] Card selection turn error:', err);
            setPhase('paused');
        } finally {
            selectingCardRef.current = false;
        }
    }, [clearAllTimers]);

    const beginObservationWindow = useCallback(() => {
        if (isPausedRef.current) return;
        closingWindowRef.current = false;
        const cfg = configRef.current;
        const speedMultiplier = cfg.pacing?.speedMultiplier ?? 1;
        collectorRef.current.configure({ ...cfg.reactionWindow, speedMultiplier });
        collectorRef.current.startObservation(performance.now());
        setPhase('observing');
        setLiveSignals([]);

        // Generous safety cap in case camera/face frames stall; normal completion
        // is driven adaptively by collectorRef.current.evaluateWindow()
        const safetyMs = scaleDuration(
            (cfg.reactionWindow?.windowDurationMs || 9600) + (cfg.reactionWindow?.maxExtensionMs || 4500) + 1000,
            cfg
        );
        observationTimerRef.current = setTimeout(() => {
            finishObservationAndAdvance();
        }, safetyMs);
    }, [finishObservationAndAdvance]);

    // Vision frame callback: face-following coordinates, 18D recognition, distraction detection,
    // ReadingGate verification, and reaction sampling
    const handleAnalysisFrame = useCallback((result) => {
        const landmarks = result?.faceLandmarks?.[0];
        const blendshapes = result?.faceBlendshapes?.[0];
        const hasFaceNow = Boolean(landmarks);
        hasFaceRef.current = hasFaceNow;

        const currentPhase = phaseRef.current;
        const perfNow = performance.now();
        const wallNow = Date.now();
        const signals = signalStore.getAll();

        const currentYaw = hasFaceNow && landmarks ? estimateMirroredHeadYaw(landmarks) : 0;
        const exprDelta = hasFaceNow && blendshapes
            ? collectorRef.current.computeExpressionDelta(blendshapes)
            : 0;
        const cognitiveState = stateClassifierRef.current.recordSample({
            hasFace: hasFaceNow,
            gazeX: signals.gazeX ?? 0.5,
            gazeY: signals.gazeY ?? 0.5,
            yaw: currentYaw,
            eyelidOpenness: signals.eyelidOpenness ?? 0.8,
            expressionDelta: exprDelta,
            timestamp: perfNow
        });

        if (hasFaceNow && landmarks[1]) {
            // Track user's nose-tip / face center so the eye physically follows them
            facePosRef.current = { cx: landmarks[1].x, cy: landmarks[1].y };

            // Implicitly learn user's resting center gaze & head yaw whenever they look at center eye/text
            if (currentPhase !== 'choosing_card') {
                const gx = Number.isFinite(signals.gazeX) ? signals.gazeX : 0.5;
                centerBaselineRef.current = {
                    gazeX: centerBaselineRef.current.gazeX * 0.92 + gx * 0.08,
                    yaw: centerBaselineRef.current.yaw * 0.92 + currentYaw * 0.08
                };
            }

            const distractedMs = scaleDuration(
                configRef.current.pacing?.distractedThresholdMs || 5500,
                configRef.current
            );

            if (cognitiveState.lookingAtScreen) {
                lastAttentiveAtRef.current = wallNow;
                if (isUserDistractedRef.current) setIsUserDistracted(false);
            } else if (wallNow - lastAttentiveAtRef.current > distractedMs) {
                if (!isUserDistractedRef.current) setIsUserDistracted(true);
            }
        }

        // 1. Face-Landmark Identification / Enrollment
        if (currentPhase === 'identifying') {
            if (!landmarks || !isFrontalFace(landmarks)) return;
            const sig = computeExtendedFaceSignature(landmarks);
            if (!sig) return;

            enrollmentAvgRef.current = updateAverageSignature(
                enrollmentAvgRef.current,
                sig,
                enrollmentCountRef.current
            );
            enrollmentCountRef.current += 1;

            if (enrollmentCountRef.current >= ENROLLMENT_SAMPLES_NEEDED) {
                const averagedSig = enrollmentAvgRef.current;
                enrollmentAvgRef.current = null;
                enrollmentCountRef.current = 0;
                setPhase('thinking');

                identityStore
                    .identifyOrEnroll(averagedSig, 'human-curiosity')
                    .then(async ({ profile, isReturning }) => {
                        setActiveProfile({ ...profile });
                        setBeliefs([...(profile.beliefs || [])]);
                        gameManagerRef.current.bindUser(profile, isReturning);
                        setActiveApproachName(gameManagerRef.current.getCurrentApproach().name);

                        const firstTurn = await gameManagerRef.current.startSession();
                        if (!isPausedRef.current) {
                            deliverTurnRef.current?.(firstTurn);
                        }
                    })
                    .catch((err) => {
                        console.error('[OracleSession] Identification failed:', err);
                        setPhase('identifying');
                    });
            }
            return;
        }

        // 2. Capture resting baseline during typing & reading
        if ((currentPhase === 'typing' || currentPhase === 'reading') && hasFaceNow) {
            collectorRef.current.recordFrame({
                blendshapes,
                gazeX: signals.gazeX ?? 0.5,
                gazeY: signals.gazeY ?? 0.5,
                timestamp: perfNow
            });
        }

        // 3. Reading Gate (eye-contact return & active-reading adaptive hold)
        if (currentPhase === 'reading') {
            const gate = readingGateRef.current.recordSample({
                hasFace: hasFaceNow,
                gazeX: signals.gazeX ?? 0.5,
                gazeY: signals.gazeY ?? 0.5,
                eyelidOpenness: signals.eyelidOpenness ?? 0.8,
                cognitiveState,
                timestamp: perfNow
            });
            setIsUserReadingScreen(gate.isAttentiveNow);

            if (gate.confirmed) {
                beginObservationWindow();
            }
            return;
        }

        // 3b. Visual Card Gaze Selection (pauses dwell while scanning/deliberating)
        if (currentPhase === 'choosing_card') {
            const sel = cardSelectorRef.current.recordSample({
                gazeX: signals.gazeX ?? 0.5,
                landmarks,
                hasFace: hasFaceNow,
                cognitiveState,
                timestamp: perfNow
            });
            setFocusedCardIndex(sel.focusedIndex);
            setCardDwellProgress(sel.progress);
            setCardFocusX(sel.focusX);
            setIsExploringCards(sel.isExploring || sel.isPausedByScan);

            if (sel.selectedCard) {
                handleCardSelected(sel.selectedCard);
            }
            return;
        }

        // 4. Observation Window (adaptive soft-extension while scanning & settle tail on feedback)
        if (currentPhase === 'observing') {
            if (hasFaceNow) {
                collectorRef.current.recordFrame({
                    blendshapes,
                    gazeX: signals.gazeX ?? 0.5,
                    gazeY: signals.gazeY ?? 0.5,
                    timestamp: perfNow
                });
                setLiveSignals(collectorRef.current.getLiveSignals());
            }

            const evalResult = collectorRef.current.evaluateWindow(perfNow, cognitiveState);
            if (evalResult.shouldClose) {
                finishObservationAndAdvance();
            }
        }
    }, [identityStore, beginObservationWindow, handleCardSelected, finishObservationAndAdvance]);

    // Subliminal Vision Hook — used as sensor, NOT mirror mode
    const {
        animationState: userAnimationState,
        isCameraOn,
        cameraError,
        isTracked,
        hasFace,
        toggleCamera,
        videoRef
    } = useSubliminal({
        initialIsCameraOn: true,
        analysisFrequency: phase === 'thinking' ? 8 : 30,
        enableMultiTrack: false,
        mode: 'classic',
        onAnalysisFrame: handleAnalysisFrame
    });

    // Keep hasFaceRef in sync even when no landmarks arrive
    useEffect(() => {
        hasFaceRef.current = hasFace;
        if (!hasFace) {
            facePosRef.current = null;
        }
    }, [hasFace]);

    const ensuredCameraRef = useRef(false);
    useEffect(() => {
        if (!ensuredCameraRef.current) {
            ensuredCameraRef.current = true;
            if (!isCameraOn) toggleCamera();
        }
    }, [isCameraOn, toggleCamera]);

    // Deliver a turn: apply LLM eyeCommand, type text at finetunable pace, then open ReadingGate or Card Spread
    useEffect(() => {
        deliverTurnRef.current = (turn) => {
            if (!turn) return;
            clearAllTimers();

            if (turn.activeApproach?.name) {
                setActiveApproachName(turn.activeApproach.name);
            }

            // If this turn deals a new visual card spread (Tarot / Storytelling)
            if (turn.nextSpread?.cards?.length) {
                const spread = turn.nextSpread;
                setBeliefs(turn.beliefs || []);
                setReactionRead(turn.reactionRead || '');
                setFullUtterance(spread.prompt);
                setTypedText(spread.prompt);
                setTypingProgress(1);
                setTurnMode('card_deal');
                setSpreadCards(spread.cards);
                setSelectedCard(null);
                setFocusedCardIndex(-1);
                setCardDwellProgress(spread.cards.map(() => 0));
                setCardFocusX(0.5);
                setIsExploringCards(true);
                selectingCardRef.current = false;
                cardSelectorRef.current.start(spread.cards, performance.now(), centerBaselineRef.current);
                setPhase('choosing_card');
                return;
            }

            if (turn.turnMode === 'recap' || !turn.chosenCard) {
                setSpreadCards([]);
                setSelectedCard(null);
                cardSelectorRef.current.reset();
            }

            const text = turn.nextUtterance || '';
            setBeliefs(turn.beliefs || []);
            setReactionRead(turn.reactionRead || '');
            setFullUtterance(text);
            setTypedText('');
            setTypingProgress(0);
            setTurnMode(turn.turnMode || 'probe');
            setPhase('typing');

            if (turn.eyeCommand) {
                setLastEyeCommand(turn.eyeCommand);
                if (turn.eyeCommand.blinkAction && turn.eyeCommand.blinkAction !== 'none') {
                    actionNonceRef.current += 1;
                    setEyeAction({ action: turn.eyeCommand.blinkAction, nonce: actionNonceRef.current });
                } else {
                    setEyeAction(null);
                }
            }

            collectorRef.current.startBaseline();

            let idx = 0;
            const step = () => {
                if (isPausedRef.current) return;
                idx += 1;
                setTypedText(text.slice(0, idx));
                setTypingProgress(text.length > 0 ? idx / text.length : 1);

                if (idx >= text.length) {
                    readingGateRef.current.start(text, performance.now());
                    setIsUserReadingScreen(true);
                    setPhase('reading');
                    return;
                }

                const baseDelay = scaleDuration(
                    configRef.current.pacing?.typingMsPerChar || 56,
                    configRef.current
                );
                const ch = text[idx - 1];
                let delay = baseDelay;
                if (ch === ',' || ch === '—' || ch === ';') delay = Math.round(baseDelay * 4.5);
                else if (ch === '.' || ch === '?' || ch === '!') delay = Math.round(baseDelay * 7.5);

                typingTimerRef.current = setTimeout(step, delay);
            };

            typingTimerRef.current = setTimeout(step, 260);
        };
    }, [clearAllTimers]);

    // Listen for discrete head gestures (nod / shake / tilt) during reading & observation
    useEffect(() => {
        if (phase !== 'observing' && phase !== 'reading') return;
        const params = userAnimationState?.parameters;
        if (params?.meaningActive && params?.meaningAction) {
            const now = performance.now();
            stateClassifierRef.current?.recordGesture(params.meaningAction, now);
            if (phase === 'observing') {
                collectorRef.current.recordGesture(
                    { type: params.meaningAction, confidence: 0.85 },
                    now
                );
                setLiveSignals(collectorRef.current.getLiveSignals());
            }
        }
    }, [userAnimationState, phase]);

    const handleTogglePause = () => {
        if (!isPaused) {
            setIsPaused(true);
            clearAllTimers();
            setPhase('paused');
        } else {
            setIsPaused(false);
            if (!activeProfile) {
                setPhase('identifying');
            } else if (fullUtterance) {
                setTypedText(fullUtterance);
                readingGateRef.current.start(fullUtterance, performance.now());
                setPhase('reading');
            } else {
                beginObservationWindow();
            }
        }
    };

    const handleTestRecapNow = () => {
        if (beliefs.length < 1) return;
        forceRecapNextRef.current = true;
        if (phase === 'observing') {
            finishObservationAndAdvance();
        }
    };

    const handleResetInteraction = async () => {
        clearAllTimers();
        cardSelectorRef.current.reset();
        collectorRef.current.reset();
        readingGateRef.current.reset();
        if (activeProfile) {
            await identityStore.forgetUser(activeProfile.userId);
        }
        setActiveProfile(null);
        setActiveApproachName('Learning Humans');
        setBeliefs([]);
        setFullUtterance('');
        setTypedText('');
        setTypingProgress(0);
        setReactionRead('');
        setSpreadCards([]);
        setSelectedCard(null);
        setFocusedCardIndex(-1);
        setCardDwellProgress([]);
        setLiveSignals([]);
        setLastEyeCommand(null);
        setIsPaused(false);
        enrollmentAvgRef.current = null;
        enrollmentCountRef.current = 0;
        selectingCardRef.current = false;
        closingWindowRef.current = false;
        setPhase('identifying');
    };

    const activePalette = activeProfile?.palette || {
        id: 'palette-violet',
        name: 'Violet',
        stops: ['#a855f7', '#7c3aed', '#6366f1'],
        iris: '#7c3aed',
        glow: 'rgba(168, 85, 247, 0.6)'
    };

    const expressiveEyeState = {
        parameters: {
            isBlinking: autonomousBlink,
            emotion: eyeDirective.emotion,
            emotionConfidence: 0.9,
            emotionActive: eyeDirective.emotion !== 'neutral',
            meaningActive: Boolean(eyeAction),
            meaningAction: eyeAction?.action || null,
            meaning: eyeAction ? `${eyeAction.action}_${eyeAction.nonce}` : null,
            meaningPhase: eyeAction ? 'start' : 'end'
        }
    };

    const statusLabel = !hasFace
        ? 'Looking around for someone...'
        : isUserDistracted && (phase === 'reading' || phase === 'observing')
            ? 'Hey—still here whenever you look back...'
            : {
                identifying: 'Recognizing you...',
                choosing_card: 'Look at the card that pulls you in...',
                typing: turnMode === 'recap' ? 'Gathering what I’ve learned...' : 'Typing...',
                reading: isUserReadingScreen ? 'Take your time reading...' : 'Waiting for you to look back...',
                observing: 'Noticing your reaction...',
                thinking: (engineMode === 'webllm' || engineMode === 'server') ? 'Thinking...' : 'Reflecting...',
                paused: 'Paused'
            }[phase] || '';

    return (
        <div className="relative w-screen h-screen bg-[#07070c] text-white overflow-hidden flex flex-col items-center justify-center select-none">
            <video
                ref={videoRef}
                className="fixed top-0 left-0 w-px h-px opacity-0 pointer-events-none"
                autoPlay
                playsInline
                muted
            />

            {/* Top Left Status & Navigation Bar */}
            <div className="fixed top-4 left-4 z-40 flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    onClick={onBackToSetup}
                    className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-white/80 backdrop-blur-md transition-colors cursor-pointer"
                >
                    ← Setup / Model
                </button>

                <div className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs flex items-center gap-2 backdrop-blur-md">
                    <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: activePalette.iris }}
                    />
                    <span className="text-white/90 font-medium">
                        {activeProfile ? activeProfile.label : 'Identifying...'}
                    </span>
                </div>

                <div className="hidden sm:flex px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] text-white/60 backdrop-blur-md">
                    {engineMode === 'webllm'
                        ? `Browser AI: ${selectedModelId.split('-it-')[0]}`
                        : engineMode === 'server'
                            ? `Local Server: ${selectedModelId}`
                            : 'Heuristic Mode'}
                </div>

                <div className="hidden md:flex px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] text-purple-200/85 backdrop-blur-md">
                    Adaptive · {activeApproachName}
                </div>
            </div>

            {/* Center Stage: Expressive Eye Following You (No Circle / No Mirroring) */}
            <div className="relative flex flex-col items-center justify-center px-6 -mt-10">
                <div
                    className="relative flex items-center justify-center mb-4"
                    style={{
                        filter: `drop-shadow(0 14px 40px ${activePalette.glow})`
                    }}
                >
                    <div className="transform scale-125">
                        <DynamicEyeLogo
                            id="oracle-eye"
                            size={200}
                            isFocused={isCameraOn}
                            isOpen={isCameraOn && (isTracked || phase !== 'identifying' || !hasFace)}
                            isCameraOn={isCameraOn}
                            palette={activePalette}
                            animationState={expressiveEyeState}
                            mirrorSignals={false}
                            gazeTarget={eyeDirective.gazeTarget}
                            pupilScaleOverride={eyeDirective.pupilScale}
                        />
                    </div>
                </div>

                {/* Subtle Phase Status */}
                <div className="mt-4 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] text-white/55 tracking-wide flex items-center gap-2">
                    <span
                        className={`w-1.5 h-1.5 rounded-full ${
                            phase === 'observing' || phase === 'thinking' ? 'animate-pulse' : ''
                        }`}
                        style={{ backgroundColor: activePalette.iris }}
                    />
                    <span>{statusLabel}</span>
                </div>

                {/* Conversational Typewriter Text Area */}
                <div className="mt-6 max-w-xl text-center px-4 min-h-[120px] flex flex-col items-center">
                    {reactionRead && (
                        <p className="text-xs md:text-sm text-purple-300/75 mb-2.5 italic transition-opacity duration-500">
                            {reactionRead}
                        </p>
                    )}
                    {typedText ? (
                        <p className="text-lg md:text-2xl font-normal text-white/95 leading-relaxed tracking-tight">
                            {typedText}
                            {phase === 'typing' && (
                                <span
                                    className="inline-block w-[2px] h-5 md:h-6 ml-1 align-middle animate-pulse"
                                    style={{ backgroundColor: activePalette.iris }}
                                />
                            )}
                        </p>
                    ) : (
                        <p className="text-sm text-white/45">
                            {cameraError
                                ? `Camera error: ${cameraError}`
                                : 'Look gently at the eye for a moment while I get to know you.'}
                        </p>
                    )}

                    {phase === 'observing' && liveSignals.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                            {liveSignals.map((sig) => (
                                <span
                                    key={sig}
                                    className="px-2.5 py-0.5 rounded-full text-[11px] bg-white/[0.05] border border-white/10 text-white/65"
                                >
                                    {sig}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Visual Card Table (Symbolic Tarot & Storytelling Scenes) */}
                {spreadCards.length > 0 && (
                    <CardTableStage
                        cards={spreadCards}
                        focusedIndex={focusedCardIndex}
                        dwellProgress={cardDwellProgress}
                        focusX={cardFocusX}
                        isExploring={isExploringCards}
                        selectedCard={selectedCard}
                        accentColor={activePalette.iris}
                        isChoosing={phase === 'choosing_card'}
                        onManualSelect={handleCardSelected}
                    />
                )}
            </div>

            {/* Left Drawer: Live UX & Prompt Finetuning */}
            <OracleFinetunePanel
                config={oracleConfig}
                onChangeConfig={onChangeConfig}
                onResetConfig={onResetConfig}
                lastEyeCommand={lastEyeCommand}
                isOpen={isFinetuneOpen}
                onToggleOpen={() => setIsFinetuneOpen((o) => !o)}
            />

            {/* Right Drawer: Belief Recap Panel */}
            <BeliefRecapPanel
                profile={activeProfile}
                beliefs={beliefs}
                isOpen={isRecapOpen}
                onToggleOpen={() => setIsRecapOpen((o) => !o)}
                onTestRecapNow={handleTestRecapNow}
                onForgetUser={handleResetInteraction}
                canTestRecap={beliefs.length > 0 && phase !== 'thinking'}
            />

            {/* Minimal Bottom Controls Bar (Reset Memory + Pause) */}
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-3 py-2 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-xl shadow-2xl">
                <button
                    type="button"
                    onClick={handleResetInteraction}
                    title="Forget everything learned about you and start fresh"
                    className="px-3.5 py-1 rounded-full text-xs font-medium bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-200 transition-colors cursor-pointer"
                >
                    ↺ Forget About Me
                </button>

                <span className="w-px h-4 bg-white/15" />

                <button
                    type="button"
                    onClick={handleTogglePause}
                    className="px-3.5 py-1 rounded-full text-xs font-medium bg-white/10 hover:bg-white/15 text-white/90 transition-colors cursor-pointer"
                >
                    {isPaused ? 'Resume' : 'Pause'}
                </button>
            </div>

            {/* Subtle bottom-right links to other module views */}
            <nav
                aria-label="Other views"
                className="fixed bottom-5 right-4 z-40 hidden lg:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/8 text-[11px] text-white/45 backdrop-blur-md"
            >
                <a href={appRouteUrl('')} className="text-white/55 hover:text-purple-300 transition-colors">Overview</a>
                <a href={appRouteUrl('mirror/')} className="text-white/55 hover:text-purple-300 transition-colors">The Mirror</a>
                <a href={appRouteUrl('episodes/')} className="text-white/55 hover:text-purple-300 transition-colors">Episodes</a>
                <a href={appRouteUrl('studio/')} className="text-white/55 hover:text-purple-300 transition-colors">Studio</a>
            </nav>
        </div>
    );
};

export const OracleShowcase = () => {
    const [provider, setProvider] = useState(() => {
        try {
            const saved = localStorage.getItem(PROVIDER_STORAGE_KEY);
            if (saved === 'server' || saved === 'webllm') return saved;
        } catch {
            // ignore
        }
        return 'webllm';
    });
    const [selectedModelId, setSelectedModelId] = useState(() => {
        try {
            const saved = localStorage.getItem(MODEL_STORAGE_KEY);
            if (saved && ORACLE_MODELS.some((m) => m.id === saved)) return saved;
        } catch {
            // ignore
        }
        return DEFAULT_ORACLE_MODEL_ID;
    });
    const [serverUrl, setServerUrl] = useState(() => {
        try {
            return localStorage.getItem(SERVER_URL_STORAGE_KEY) || LOCAL_SERVER_PRESETS[0].baseUrl;
        } catch {
            return LOCAL_SERVER_PRESETS[0].baseUrl;
        }
    });
    const [serverModel, setServerModel] = useState(() => {
        try {
            return localStorage.getItem(SERVER_MODEL_STORAGE_KEY) || '';
        } catch {
            return '';
        }
    });
    const [serverApiKey, setServerApiKey] = useState('');
    const [activeModelLabel, setActiveModelLabel] = useState(selectedModelId);
    const [oracleConfig, setOracleConfig] = useState(() => loadOracleConfig());
    const [isWebGPUSupported] = useState(() => LocalLLMEngine.isWebGPUSupported());
    const [cachedModels, setCachedModels] = useState({});
    const [isModelLoading, setIsModelLoading] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);
    const [loadStatusText, setLoadStatusText] = useState('');
    const [loadError, setLoadError] = useState(null);
    const [isStarted, setIsStarted] = useState(false);
    const [engineMode, setEngineMode] = useState('idle');

    const identityStoreRef = useRef(null);
    const llmEngineRef = useRef(null);

    if (!identityStoreRef.current) identityStoreRef.current = new UserIdentityStore();
    if (!llmEngineRef.current) llmEngineRef.current = new LocalLLMEngine();

    useEffect(() => {
        let mounted = true;
        Promise.all(
            ORACLE_MODELS.map(async (m) => [m.id, await llmEngineRef.current.isModelCached(m.id)])
        ).then((entries) => {
            if (mounted) setCachedModels(Object.fromEntries(entries));
        });
        return () => { mounted = false; };
    }, [isStarted]);

    useEffect(() => {
        return () => { llmEngineRef.current?.dispose(); };
    }, []);

    const handleSelectProvider = (nextProvider) => {
        setProvider(nextProvider);
        setLoadError(null);
        try {
            localStorage.setItem(PROVIDER_STORAGE_KEY, nextProvider);
        } catch {
            // ignore
        }
    };

    const handleSelectModel = (modelId) => {
        setSelectedModelId(modelId);
        try {
            localStorage.setItem(MODEL_STORAGE_KEY, modelId);
        } catch {
            // ignore
        }
    };

    const handleChangeServerUrl = (url) => {
        setServerUrl(url);
        try {
            localStorage.setItem(SERVER_URL_STORAGE_KEY, url);
        } catch {
            // ignore
        }
    };

    const handleChangeServerModel = (model) => {
        setServerModel(model);
        try {
            localStorage.setItem(SERVER_MODEL_STORAGE_KEY, model);
        } catch {
            // ignore
        }
    };

    const handleChangeConfig = (next) => {
        setOracleConfig(saveOracleConfig(next));
    };

    const handleResetConfig = () => {
        setOracleConfig(resetOracleConfig());
    };

    const handleStartWithLLM = async () => {
        setLoadError(null);
        setIsModelLoading(true);
        setLoadProgress(0);

        try {
            await identityStoreRef.current.init();
            const res = await llmEngineRef.current.init(selectedModelId, ({ progress, text }) => {
                setLoadProgress(progress);
                setLoadStatusText(text);
            });
            setEngineMode(res.mode);
            setActiveModelLabel(selectedModelId);
            setCachedModels((prev) => ({ ...prev, [selectedModelId]: true }));
            setIsStarted(true);
        } catch (err) {
            console.error('[OracleShowcase] Model init failed:', err);
            setLoadError(err?.message || 'Failed to load local WebGPU model. You can try Local Server or Instant Mode instead.');
        } finally {
            setIsModelLoading(false);
        }
    };

    const handleStartWithServer = async () => {
        setLoadError(null);
        setIsModelLoading(true);
        setLoadProgress(0.15);

        try {
            await identityStoreRef.current.init();
            const res = await llmEngineRef.current.initLocalServer(
                { baseUrl: serverUrl, model: serverModel, apiKey: serverApiKey },
                ({ progress, text }) => {
                    setLoadProgress(progress);
                    setLoadStatusText(text);
                }
            );
            handleChangeServerUrl(res.baseUrl);
            handleChangeServerModel(res.model);
            setEngineMode(res.mode);
            setActiveModelLabel(res.model);
            setIsStarted(true);
        } catch (err) {
            console.error('[OracleShowcase] Local server init failed:', err);
            setLoadError(err?.message || 'Failed to connect to local server. Check that it is running and CORS is enabled.');
        } finally {
            setIsModelLoading(false);
        }
    };

    const handleStartHeuristic = async () => {
        setLoadError(null);
        await identityStoreRef.current.init();
        llmEngineRef.current.useHeuristicMode();
        setEngineMode('heuristic');
        setActiveModelLabel('Heuristic');
        setIsStarted(true);
    };

    if (!isStarted) {
        return (
            <ModelLoaderOverlay
                provider={provider}
                onSelectProvider={handleSelectProvider}
                selectedModelId={selectedModelId}
                onSelectModel={handleSelectModel}
                serverUrl={serverUrl}
                onChangeServerUrl={handleChangeServerUrl}
                serverModel={serverModel}
                onChangeServerModel={handleChangeServerModel}
                serverApiKey={serverApiKey}
                onChangeServerApiKey={setServerApiKey}
                isWebGPUSupported={isWebGPUSupported}
                cachedModels={cachedModels}
                isLoading={isModelLoading}
                loadProgress={loadProgress}
                loadStatusText={loadStatusText}
                error={loadError}
                onStartWithLLM={handleStartWithLLM}
                onStartWithServer={handleStartWithServer}
                onStartHeuristic={handleStartHeuristic}
            />
        );
    }

    return (
        <OracleSession
            identityStore={identityStoreRef.current}
            llmEngine={llmEngineRef.current}
            selectedModelId={activeModelLabel}
            engineMode={engineMode}
            oracleConfig={oracleConfig}
            onChangeConfig={handleChangeConfig}
            onResetConfig={handleResetConfig}
            onBackToSetup={() => setIsStarted(false)}
        />
    );
};
