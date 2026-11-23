import { describe, it, expect, beforeEach } from 'vitest';
import {
    computeExtendedFaceSignature,
    compareExtendedSignatures,
    isFrontalFace,
    updateAverageSignature
} from '../vision/faceSignature.js';
import { UserIdentityStore } from './UserIdentityStore.js';
import { ReactionWindowCollector } from './ReactionWindowCollector.js';
import { ReadingGate } from './ReadingGate.js';
import { CardGazeSelector } from './CardGazeSelector.js';
import { UserStateClassifier } from './UserStateClassifier.js';
import { computeEyeDirective } from './EyeController.js';
import {
    mergeOracleConfig,
    bumpParamVersion,
    scaleDuration,
    serializeStaticParams,
    DEFAULT_ORACLE_CONFIG
} from './oracleConfig.js';
import { parseOracleJSON, normalizeServerBaseUrl, LocalLLMEngine } from './LocalLLMEngine.js';
import { OracleGameManager } from './OracleGameManager.js';

// Helper: create a 478-point synthetic face with customizable proportions and scale
function makeSyntheticFace({ scale = 1.0, offsetX = 0.5, offsetY = 0.5, widthFactor = 1.0, noseFactor = 1.0, jawFactor = 1.0 } = {}) {
    const pts = Array.from({ length: 478 }, () => ({ x: offsetX, y: offsetY, z: 0 }));
    const set = (idx, dx, dy, dz = 0) => {
        pts[idx] = { x: offsetX + dx * scale, y: offsetY + dy * scale, z: dz * scale };
    };

    // Iris / Eyes
    set(468, -0.06, -0.04);
    set(473, 0.06, -0.04);
    set(33, -0.09, -0.04);
    set(133, -0.03, -0.04);
    set(362, 0.03, -0.04);
    set(263, 0.09, -0.04);

    // Forehead, chin, cheeks, jaw
    set(10, 0, -0.18);
    set(152, 0, 0.18);
    set(234, -0.14 * widthFactor, 0);
    set(454, 0.14 * widthFactor, 0);
    set(172, -0.11 * jawFactor, 0.10);
    set(397, 0.11 * jawFactor, 0.10);

    // Nose, philtrum, mouth, brows
    set(168, 0, -0.05);
    set(1, 0, 0.02 * noseFactor, -0.03 * noseFactor);
    set(2, 0, 0.04 * noseFactor);
    set(98, -0.03 * noseFactor, 0.03);
    set(327, 0.03 * noseFactor, 0.03);
    set(0, 0, 0.07);
    set(61, -0.05 * widthFactor, 0.08);
    set(291, 0.05 * widthFactor, 0.08);
    set(70, -0.10, -0.08);
    set(300, 0.10, -0.08);
    set(105, -0.06, -0.08);
    set(159, -0.06, -0.05);
    set(334, 0.06, -0.08);
    set(386, 0.06, -0.05);

    return pts;
}

function makeBlendshapes(scores = {}) {
    return {
        categories: Object.entries(scores).map(([categoryName, score]) => ({ categoryName, score }))
    };
}

describe('18D Extended Face Signature', () => {
    it('is scale- and translation-invariant for the same person', () => {
        const faceNear = makeSyntheticFace({ scale: 1.4, offsetX: 0.4, offsetY: 0.45 });
        const faceFar = makeSyntheticFace({ scale: 0.7, offsetX: 0.65, offsetY: 0.55 });

        expect(isFrontalFace(faceNear)).toBe(true);

        const sigNear = computeExtendedFaceSignature(faceNear);
        const sigFar = computeExtendedFaceSignature(faceFar);

        expect(sigNear).toHaveLength(18);
        const cmp = compareExtendedSignatures(sigNear, sigFar);
        expect(cmp.distance).toBeLessThan(0.001);
        expect(cmp.isMatch).toBe(true);
    });

    it('distinguishes two structurally different faces', () => {
        const personA = computeExtendedFaceSignature(makeSyntheticFace({ widthFactor: 1.0, noseFactor: 1.0, jawFactor: 1.0 }));
        const personB = computeExtendedFaceSignature(makeSyntheticFace({ widthFactor: 1.35, noseFactor: 1.4, jawFactor: 1.3 }));

        const cmp = compareExtendedSignatures(personA, personB);
        expect(cmp.isMatch).toBe(false);
        expect(cmp.distance).toBeGreaterThan(0.115);
    });

    it('smoothly updates running average signature', () => {
        const s1 = [1, 1, 1];
        const s2 = [2, 2, 2];
        const avg = updateAverageSignature(s1, s2, 1);
        expect(avg[0]).toBeCloseTo(1.5, 5);
    });
});

describe('UserIdentityStore', () => {
    let store;

    beforeEach(async () => {
        store = new UserIdentityStore();
        await store.init();
    });

    it('enrolls distinct users with distinct palettes and recognizes returning visitors', async () => {
        const sigA = computeExtendedFaceSignature(makeSyntheticFace({ widthFactor: 1.0 }));
        const sigB = computeExtendedFaceSignature(makeSyntheticFace({ widthFactor: 1.4, jawFactor: 1.35 }));

        const resA1 = await store.identifyOrEnroll(sigA, 'big-five');
        expect(resA1.isReturning).toBe(false);

        const resB = await store.identifyOrEnroll(sigB, 'proust');
        expect(resB.isReturning).toBe(false);
        expect(resB.profile.palette.id).not.toBe(resA1.profile.palette.id);

        // Person A returns later
        const resA2 = await store.identifyOrEnroll(sigA, 'big-five');
        expect(resA2.isReturning).toBe(true);
        expect(resA2.profile.userId).toBe(resA1.profile.userId);
        expect(resA2.profile.sessionCount).toBe(2);

        // Forget Person A
        await store.forgetUser(resA1.profile.userId);
        expect(store.getProfile(resA1.profile.userId)).toBeNull();
    });
});

describe('ReactionWindowCollector', () => {
    it('subtracts baseline and detects warm affirmation with early exit on nod', () => {
        const collector = new ReactionWindowCollector({ windowDurationMs: 5000, earlyExitMinMs: 1000 });
        collector.startBaseline();

        // Resting slight smile of 0.1
        collector.recordFrame({
            blendshapes: makeBlendshapes({ mouthSmileLeft: 0.1, mouthSmileRight: 0.1 }),
            gazeX: 0.5,
            gazeY: 0.5,
            timestamp: 100
        });

        collector.startObservation(1000);

        // Smile rises to 0.45 (+0.35 delta)
        collector.recordFrame({
            blendshapes: makeBlendshapes({ mouthSmileLeft: 0.45, mouthSmileRight: 0.45 }),
            gazeX: 0.5,
            gazeY: 0.5,
            timestamp: 1800
        });

        // Nod at +1.4s -> qualifies for early exit
        const earlyExit = collector.recordGesture({ type: 'verticalNod', confidence: 0.88 }, 2400);
        expect(earlyExit).toBe(true);

        const summary = collector.summarize();
        expect(summary.verdict).toBe('warm_affirmation');
        expect(summary.expressionDeltas.smile).toBeCloseTo(0.35, 2);
        expect(summary.gestures).toHaveLength(1);
        expect(summary.gestures[0].type).toBe('nod');
    });

    it('detects skeptical miss when user furrows brow without nodding', () => {
        const collector = new ReactionWindowCollector();
        collector.startBaseline();
        collector.recordFrame({ blendshapes: makeBlendshapes({ browDownLeft: 0.05, browDownRight: 0.05 }), timestamp: 100 });

        collector.startObservation(1000);
        collector.recordFrame({ blendshapes: makeBlendshapes({ browDownLeft: 0.5, browDownRight: 0.5 }), timestamp: 2200 });

        const summary = collector.summarize();
        expect(summary.verdict).toBe('skeptical_miss');
    });
});

describe('LocalLLMEngine JSON parser & OracleGameManager', () => {
    it('parses clean, fenced, and trailing-comma JSON responses', () => {
        expect(parseOracleJSON('{"nextUtterance":"Hello"}')).toEqual({ nextUtterance: 'Hello' });
        expect(parseOracleJSON('Here is JSON:\n```json\n{"nextUtterance":"Hi",}\n```')).toEqual({ nextUtterance: 'Hi' });
    });

    it('runs an ice-breaker followed by multi-turn loop, updates beliefs, and triggers a recap turn', async () => {
        const store = new UserIdentityStore();
        await store.init();
        const llm = new LocalLLMEngine();
        llm.useHeuristicMode();

        const cfg = mergeOracleConfig({ ux: { recapInterval: 3 } });
        const manager = new OracleGameManager({ llmEngine: llm, identityStore: store, config: cfg });
        const sig = computeExtendedFaceSignature(makeSyntheticFace());
        const { profile } = await store.identifyOrEnroll(sig, 'human-curiosity');
        manager.bindUser(profile, false);

        // Turn 0: Explicit friendly Ice Breaker
        const turn0 = await manager.startSession();
        expect(turn0.turnMode).toBe('icebreaker');
        expect(turn0.nextUtterance.toLowerCase()).toContain('not a person');

        // Turn 1: User nods to ice breaker -> first human-curiosity probe
        const turn1 = await manager.processReaction({
            verdict: 'warm_affirmation',
            signals: ['Nod', 'Smile +30%']
        });
        expect(turn1.turnMode).toBe('probe');
        expect(turn1.beliefs).toHaveLength(0);

        // Turn 2: User nods to seed 1 -> confirmed belief
        const turn2 = await manager.processReaction({
            verdict: 'warm_affirmation',
            signals: ['Nod']
        });
        expect(turn2.beliefs).toHaveLength(1);
        expect(turn2.beliefs[0].status).toBe('confirmed');

        // Turn 3: User shakes head to seed 2 -> corrected belief
        const turn3 = await manager.processReaction({
            verdict: 'clear_denial',
            signals: ['Head Shake']
        });
        expect(turn3.beliefs).toHaveLength(2);
        expect(turn3.beliefs[1].status).toBe('corrected');

        // Turn 4: Hits recapInterval -> triggers a Belief Recap turn
        const turn4 = await manager.processReaction({
            verdict: 'subtle_recognition_smile',
            signals: ['Smile +24%']
        });
        expect(turn4.turnMode).toBe('recap');
        expect(turn4.nextUtterance.toLowerCase()).toContain('get that right');
    });
});

describe('EyeController', () => {
    it('follows user face position, dilates pupil while thinking, and wanders when alone', () => {
        // User on left side of camera (cx = 0.2 -> mirrored x = 0.8)
        const follow = computeEyeDirective({
            phase: 'observing',
            facePos: { cx: 0.2, cy: 0.4 },
            hasFace: true,
            eyeConfig: { followFaceStrength: 1.0, thinkingPupilScale: 1.5 }
        });
        expect(follow.gazeTarget.x).toBeCloseTo(0.8, 2);

        // Thinking dilates pupil
        const thinking = computeEyeDirective({
            phase: 'thinking',
            facePos: { cx: 0.5, cy: 0.5 },
            hasFace: true,
            eyeConfig: { thinkingPupilScale: 1.5 }
        });
        expect(thinking.emotion).toBe('thinking');
        expect(thinking.pupilScale).toBe(1.5);

        // No face -> disengaged wander
        const alone = computeEyeDirective({
            phase: 'observing',
            facePos: null,
            hasFace: false
        });
        expect(alone.emotion).toBe('disengaged');
    });
});

describe('CardGazeSelector & Visual Card Spreads', () => {
    it('auto-centers around user baseline, respects exploration grace period, and selects on dwell', async () => {
        const selector = new CardGazeSelector({ dwellThresholdMs: 600, exploreGraceMs: 400 });
        const cards = [{ id: 'c1', title: 'Left' }, { id: 'c2', title: 'Center' }, { id: 'c3', title: 'Right' }];
        // Simulate a user whose resting center gaze is biased at 0.38
        selector.start(cards, 1000, { gazeX: 0.38, yaw: 0 });

        // Resting at 0.38 should map to Center (index 1) and NOT lock during exploreGraceMs
        let res = selector.recordSample({ gazeX: 0.38, hasFace: true, timestamp: 1200 });
        expect(res.focusedIndex).toBe(1);
        expect(res.isExploring).toBe(true);
        expect(res.selectedCard).toBeNull();

        // After exploration grace period, gaze steadily to the right (+0.32 delta from 0.38 -> 0.70)
        for (let t = 1450; t <= 2400; t += 150) {
            res = selector.recordSample({ gazeX: 0.70, hasFace: true, timestamp: t });
        }
        expect(res.isExploring).toBe(false);
        expect(res.focusedIndex).toBe(2);
        expect(res.selectedCard?.id).toBe('c3');

        // Verify OracleGameManager deals spreads and attaches card metadata to beliefs
        const store = new UserIdentityStore();
        await store.init();
        const llm = new LocalLLMEngine();
        llm.useHeuristicMode();

        const manager = new OracleGameManager({ llmEngine: llm, identityStore: store });
        const sig = computeExtendedFaceSignature(makeSyntheticFace());
        const { profile } = await store.identifyOrEnroll(sig, 'tarot-reading');
        manager.bindUser(profile, false);
        manager.setDeck('tarot-reading');

        expect(manager.isCardDeck()).toBe(true);
        const spread = manager.dealNextSpread();
        expect(spread.cards).toHaveLength(3);

        const cardTurn = await manager.processCardSelection(spread.cards[0]);
        expect(cardTurn.nextUtterance).toContain(spread.cards[0].title);

        const afterReaction = await manager.processReaction({ verdict: 'warm_affirmation', signals: ['Nod'] });
        expect(afterReaction.beliefs[0].cardId).toBe(spread.cards[0].id);
        expect(afterReaction.nextSpread.cards).toHaveLength(3);
    });

    it('adaptively pivots to a visual card deck when text engagement is low, and sticks with high-engagement approaches', async () => {
        const store = new UserIdentityStore();
        await store.init();
        const llm = new LocalLLMEngine();
        llm.useHeuristicMode();

        const manager = new OracleGameManager({ llmEngine: llm, identityStore: store });
        const sig = computeExtendedFaceSignature(makeSyntheticFace());
        const { profile } = await store.identifyOrEnroll(sig, 'human-curiosity');
        manager.bindUser(profile, false);

        await manager.startSession();
        // Respond to icebreaker -> moves to first human-curiosity text probe
        await manager.processReaction({ verdict: 'warm_affirmation', signals: ['Nod'] });
        expect(manager.deckId).toBe('human-curiosity');

        // Give a flat poker face on text -> agent should pivot to a contrasting visual card deck!
        const pivotTurn = await manager.processReaction({ verdict: 'poker_face', signals: [] });
        expect(manager.isCardDeck()).toBe(true);
        expect(pivotTurn.nextSpread?.cards?.length).toBeGreaterThanOrEqual(2);

        const chosenVisualDeck = manager.deckId;
        // User chooses a card and reacts warmly -> agent sticks with this high-engagement visual deck!
        await manager.processCardSelection(pivotTurn.nextSpread.cards[0]);
        await manager.processReaction({ verdict: 'warm_affirmation', signals: ['Nod', 'Smile +35%'] });
        expect(manager.deckId).toBe(chosenVisualDeck);
    });
});

describe('ReadingGate', () => {
    it('waits when user looks away and confirms only after attentive reading time', () => {
        const gate = new ReadingGate({ requiredAttentiveMs: 500, minPostTypeMs: 600, msPerWord: 40 });
        gate.start('A short conversational remark.', 1000);

        // User looks away (gazeX out of screen bounds) — should NOT confirm even after 1s
        let state = gate.recordSample({ hasFace: true, gazeX: 0.98, gazeY: 0.5, eyelidOpenness: 0.8, timestamp: 1200 });
        expect(state.isAttentiveNow).toBe(false);
        expect(state.confirmed).toBe(false);

        state = gate.recordSample({ hasFace: true, gazeX: 0.98, gazeY: 0.5, eyelidOpenness: 0.8, timestamp: 1800 });
        expect(state.confirmed).toBe(false);

        // User looks back at screen — accumulates attentive reading time
        for (let t = 1900; t <= 2500; t += 150) {
            state = gate.recordSample({ hasFace: true, gazeX: 0.5, gazeY: 0.6, eyelidOpenness: 0.8, timestamp: t });
        }
        expect(state.isAttentiveNow).toBe(true);
        expect(state.confirmed).toBe(true);
    });
});

describe('LocalLLMEngine OpenAI-compatible Local Server', () => {
    it('normalizes user-supplied base URLs cleanly', () => {
        expect(normalizeServerBaseUrl('http://localhost:11434/v1/')).toBe('http://localhost:11434/v1');
        expect(normalizeServerBaseUrl('http://localhost:11434/v1/chat/completions')).toBe('http://localhost:11434/v1');
        expect(normalizeServerBaseUrl('http://localhost:1234/v1/models')).toBe('http://localhost:1234/v1');
        expect(() => normalizeServerBaseUrl('ftp://localhost:11434')).toThrow(/Only http/);
        expect(() => normalizeServerBaseUrl('not-a-url')).toThrow(/Invalid URL/);
    });

    it('discovers models and runs turns against a local OpenAI-compatible endpoint', async () => {
        const calls = [];
        const mockFetch = async (url, init) => {
            calls.push({ url, method: init?.method, headers: init?.headers, body: init?.body });
            if (url === 'http://localhost:11434/v1/models') {
                return {
                    ok: true,
                    status: 200,
                    json: async () => ({ data: [{ id: 'gemma3:4b' }, { id: 'llama3.2:latest' }] })
                };
            }
            if (url === 'http://localhost:11434/v1/chat/completions') {
                return {
                    ok: true,
                    status: 200,
                    json: async () => ({
                        choices: [{
                            message: {
                                content: JSON.stringify({
                                    reactionRead: 'Your warm smile gave that away.',
                                    beliefUpdate: { claim: 'Enjoys quiet mornings', status: 'confirmed', confidence: 0.88 },
                                    nextUtterance: 'It feels like stillness is where your best ideas live.',
                                    eyeCommand: { emotion: 'warm', gazeMode: 'follow_user', pupilScale: 1.2, blinkAction: 'slowBlink' }
                                })
                            }
                        }]
                    })
                };
            }
            return { ok: false, status: 404, json: async () => ({}) };
        };

        const engine = new LocalLLMEngine();
        // Also verifies auto-adding /v1 when user only provides http://localhost:11434
        const initRes = await engine.initLocalServer(
            { baseUrl: 'http://localhost:11434', model: '' },
            () => {},
            mockFetch
        );

        expect(initRes.mode).toBe('server');
        expect(initRes.baseUrl).toBe('http://localhost:11434/v1');
        expect(initRes.model).toBe('gemma3:4b');
        expect(initRes.availableModels).toEqual(['gemma3:4b', 'llama3.2:latest']);

        const turn = await engine.generateTurn({
            deckName: 'Learning Humans',
            lastPrompt: 'Do quiet mornings recharge you?',
            lastSeed: { id: 'm1', category: 'rhythm', claim: 'Enjoys quiet mornings', alternativeClaim: 'Prefers lively starts' },
            nextSeed: { id: 'm2', category: 'curiosity', probe: 'Do you love wandering new streets?' },
            reaction: { verdict: 'warm_affirmation', signals: ['Smile +30%'] },
            beliefs: []
        });

        expect(turn.reactionRead).toBe('Your warm smile gave that away.');
        expect(turn.beliefUpdate.status).toBe('confirmed');
        expect(turn.nextUtterance).toContain('stillness');
        expect(turn.eyeCommand.emotion).toBe('warm');
        expect(calls.some((c) => c.url === 'http://localhost:11434/v1/chat/completions' && c.method === 'POST')).toBe(true);
    });

    it('falls back gracefully to heuristic mode if local server returns an HTTP error during a turn', async () => {
        const mockFetch = async (url) => {
            if (url.endsWith('/models')) {
                return { ok: true, status: 200, json: async () => ({ data: [{ id: 'local-model' }] }) };
            }
            return { ok: false, status: 500, json: async () => ({}) };
        };

        const engine = new LocalLLMEngine();
        await engine.initLocalServer({ baseUrl: 'http://localhost:1234/v1', model: 'local-model' }, () => {}, mockFetch);

        const turn = await engine.generateTurn({
            deckName: 'Learning Humans',
            lastSeed: { id: 's1', category: 'mood', claim: 'Values calm', alternativeClaim: 'Values energy' },
            nextSeed: { id: 's2', category: 'mood', probe: 'Next question?' },
            reaction: { verdict: 'warm_affirmation', signals: ['Nod'] },
            beliefs: []
        });

        expect(turn.nextUtterance).toContain('Next question?');
        expect(turn.beliefUpdate.status).toBe('confirmed');
    });
});

describe('UserStateClassifier & Adaptive Cognitive-State Pacing', () => {
    it('detects reading, scanning, eye-contact return, and giving_feedback states', () => {
        const clf = new UserStateClassifier();

        // 1. Reading in lower text zone with gentle horizontal progression
        let snap;
        for (let i = 0; i < 6; i++) {
            snap = clf.recordSample({
                hasFace: true,
                gazeX: 0.42 + i * 0.025,
                gazeY: 0.65,
                timestamp: 1000 + i * 100
            });
        }
        expect(snap.state).toBe('reading');
        expect(snap.lookedAtText).toBe(true);

        // 2. Returning gaze up to the Oracle eye (upper-center zone) -> eye_contact + eyeContactReturn
        for (let i = 0; i < 6; i++) {
            snap = clf.recordSample({
                hasFace: true,
                gazeX: 0.5,
                gazeY: 0.32,
                timestamp: 1650 + i * 120
            });
        }
        expect(snap.isLookingAtEye).toBe(true);
        expect(snap.eyeContactReturn).toBe(true);
        expect(snap.state).toBe('eye_contact');

        // 3. Nodding while looking at the eye -> giving_feedback
        clf.recordGesture('nod', 2400);
        snap = clf.recordSample({
            hasFace: true,
            gazeX: 0.5,
            gazeY: 0.32,
            timestamp: 2450
        });
        expect(snap.state).toBe('giving_feedback');
        expect(snap.isGivingFeedback).toBe(true);

        // 4. Rapid wide sweep across the screen -> scanning
        const scanClf = new UserStateClassifier();
        for (let i = 0; i < 6; i++) {
            snap = scanClf.recordSample({
                hasFace: true,
                gazeX: 0.2 + i * 0.12,
                gazeY: 0.65,
                timestamp: 3000 + i * 100
            });
        }
        expect(snap.state).toBe('scanning');
    });

    it('ReadingGate confirms on eye-contact return and holds open while still reading', () => {
        const gate = new ReadingGate({
            minPostTypeMs: 2000,
            requiredAttentiveMs: 1200,
            msPerWord: 100,
            extendWhileReadingMs: 2000,
            maxReadingMs: 6000,
            endOnEyeContact: true
        });
        gate.start('Short test message here.', 1000);

        // User stays actively reading past minDurationMs -> gate extends patiently
        let res;
        for (let t = 1100; t <= 3400; t += 150) {
            res = gate.recordSample({
                hasFace: true,
                gazeX: 0.5,
                gazeY: 0.65,
                cognitiveState: { state: 'reading', isLookingAtEye: false, eyeContactReturn: false },
                timestamp: t
            });
        }
        expect(res.confirmed).toBe(false);
        expect(res.isExtended).toBe(true);

        // User looks up into the eye -> confirms immediately via eye_contact_return
        res = gate.recordSample({
            hasFace: true,
            gazeX: 0.5,
            gazeY: 0.3,
            cognitiveState: { state: 'eye_contact', isLookingAtEye: true, eyeContactReturn: true },
            timestamp: 3550
        });
        expect(res.confirmed).toBe(true);
        expect(res.confirmReason).toBe('eye_contact_return');
    });

    it('ReactionWindowCollector soft-extends while scanning and waits settle tail after nod', () => {
        const collector = new ReactionWindowCollector({
            windowDurationMs: 4000,
            maxExtensionMs: 2000,
            earlyExitMinMs: 1500,
            feedbackSettleMs: 800,
            extendWhileScanning: true
        });
        collector.startBaseline();
        collector.startObservation(1000);

        // At 5100ms (past 4000ms nominal), user is still scanning -> soft-extends
        const ext = collector.evaluateWindow(5100, { state: 'scanning', isLookingAtEye: false });
        expect(ext.shouldClose).toBe(false);
        expect(ext.isExtended).toBe(true);

        // Decisive nod at 5200ms -> waits settle tail (800ms) before closing
        collector.recordGesture({ type: 'nod', confidence: 0.9 }, 5200);
        const midSettle = collector.evaluateWindow(5600, { state: 'giving_feedback', isLookingAtEye: true });
        expect(midSettle.shouldClose).toBe(false);
        expect(midSettle.isSettling).toBe(true);

        const settled = collector.evaluateWindow(6050, { state: 'eye_contact', isLookingAtEye: true });
        expect(settled.shouldClose).toBe(true);
        expect(settled.reason).toBe('feedback_settled');
    });

    it('CardGazeSelector pauses dwell progress while scanning', () => {
        const selector = new CardGazeSelector({
            exploreGraceMs: 0,
            dwellThresholdMs: 2000,
            pauseDwellWhileScanning: true
        });
        const cards = [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }];
        selector.start(cards, 1000);

        // Dwell while scanning -> paused, never locks
        let state;
        for (let t = 1100; t <= 3500; t += 150) {
            state = selector.recordSample({
                gazeX: 0.15,
                hasFace: true,
                cognitiveState: { state: 'scanning', gazeVelocity: 0.7 },
                timestamp: t
            });
        }
        expect(state.isPausedByScan).toBe(true);
        expect(state.selectedCard).toBeNull();
        expect(state.progress[0]).toBe(0);
    });

    it('versioned static config supports paramVersion bumping and speedMultiplier scaling', () => {
        expect(DEFAULT_ORACLE_CONFIG.pacing.typingMsPerChar).toBeGreaterThanOrEqual(50);
        expect(bumpParamVersion('1.4.0-p1')).toBe('1.4.0-p2');
        expect(scaleDuration(2000, { pacing: { speedMultiplier: 1.5 } })).toBe(3000);
        const serialized = serializeStaticParams(DEFAULT_ORACLE_CONFIG);
        expect(serialized.paramVersion).toBeTruthy();
        expect(serialized.ux).toBeUndefined();
    });
});
