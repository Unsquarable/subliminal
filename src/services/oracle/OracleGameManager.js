import { GAME_DECKS, getDeckById } from './gameDecks.js';
import { DEFAULT_ORACLE_CONFIG } from './oracleConfig.js';

/**
 * Score how engaged the user was during a turn (0.0 .. 1.0) from their facial reaction.
 * Expressive smiles, nods, amused shakes, and surprise score highest; flat poker faces score low.
 * @param {Object} reaction - Output from ReactionWindowCollector.summarize()
 * @returns {number} 0..1 engagement score
 */
export function scoreReactionEngagement(reaction) {
    if (!reaction) return 0.5;
    const verdict = reaction.verdict || 'poker_face';
    const baseByVerdict = {
        warm_affirmation: 0.95,
        caught_surprised: 0.92,
        amused_denial: 0.88,
        subtle_recognition_smile: 0.84,
        clear_affirmation: 0.78,
        clear_denial: 0.72,
        hesitant_affirmation: 0.68,
        uncertain_pondering: 0.62,
        reflective_aversion: 0.45,
        skeptical_miss: 0.55,
        poker_face: 0.22
    };

    let score = baseByVerdict[verdict] ?? 0.5;

    // Bonus for rich expression deltas or decisive gestures
    const deltas = reaction.expressionDeltas || {};
    const maxExpr = Math.max(deltas.smile || 0, deltas.surprise || 0, deltas.skepticism || 0);
    if (maxExpr > 0.25) score += 0.06;
    if (Array.isArray(reaction.gestures) && reaction.gestures.length > 0) score += 0.05;

    return Math.max(0.1, Math.min(1.0, Number(score.toFixed(2))));
}

/**
 * OracleGameManager (Adaptive Multi-Approach Orchestrator)
 *
 * Autonomously explores and adapts across ALL available approaches—gentle conversation
 * (Learning Humans), visual Storytelling Scenes, Symbolic Tarot spreads, Big Five,
 * Proust Mirror, and Cold-Read—testing what elicits the strongest facial engagement
 * from this specific person and sticking with what works best.
 */
export class OracleGameManager {
    constructor({ llmEngine, identityStore, config = DEFAULT_ORACLE_CONFIG } = {}) {
        this.llmEngine = llmEngine;
        this.identityStore = identityStore;
        this.config = config || DEFAULT_ORACLE_CONFIG;

        this.activeProfile = null;
        this.deckId = 'human-curiosity'; // Warm, accessible starting point
        this.currentSeed = null;
        this.lastUtterance = '';
        this.lastTurnMode = 'icebreaker'; // 'icebreaker' | 'probe' | 'recap' | 'card_deal'
        this.turnsSinceRecap = 0;
        this.turnsOnCurrentApproach = 0;
        this.spreadIndex = 0;
        this.isReturningUser = false;
        this.turnHistory = [];
    }

    setConfig(config) {
        if (config) this.config = config;
    }

    setDeck(deckId) {
        this.deckId = getDeckById(deckId).id;
        this.turnsOnCurrentApproach = 0;
        if (this.activeProfile) {
            this.activeProfile.deckId = this.deckId;
            this.identityStore?.saveProfile(this.activeProfile);
        }
    }

    getCurrentApproach() {
        return getDeckById(this.deckId);
    }

    isCardDeck(deckId = this.deckId) {
        return getDeckById(deckId).type === 'cards';
    }

    bindUser(profile, isReturning = false) {
        this.activeProfile = profile;
        this.isReturningUser = isReturning;
        this.currentSeed = null;
        this.lastUtterance = '';
        this.lastTurnMode = 'icebreaker';
        this.turnsSinceRecap = 0;
        this.turnsOnCurrentApproach = 0;
        this.spreadIndex = 0;
        this.turnHistory = [];

        if (!this.activeProfile.approachStats) {
            this.activeProfile.approachStats = {};
        }

        // If returning user already has a clear favorite approach, start with it after icebreaker
        const bestSaved = this._getHighestEngagementApproach();
        this.deckId = bestSaved || profile?.deckId || 'human-curiosity';
    }

    /**
     * Record engagement feedback for the approach just used.
     */
    _recordApproachEngagement(deckId, engagementScore) {
        if (!this.activeProfile || !deckId) return;
        if (!this.activeProfile.approachStats) this.activeProfile.approachStats = {};
        const prev = this.activeProfile.approachStats[deckId] || { tries: 0, total: 0, avg: 0 };
        const tries = prev.tries + 1;
        const total = Number((prev.total + engagementScore).toFixed(3));
        const avg = Number((total / tries).toFixed(3));
        this.activeProfile.approachStats[deckId] = { tries, total, avg };
    }

    _getHighestEngagementApproach() {
        const stats = this.activeProfile?.approachStats || {};
        let bestId = null;
        let bestAvg = -1;
        for (const [id, s] of Object.entries(stats)) {
            if (s.tries > 0 && s.avg > bestAvg) {
                bestAvg = s.avg;
                bestId = id;
            }
        }
        return bestAvg >= 0.7 ? bestId : null;
    }

    /**
     * Adaptively choose which approach (conversation, storytelling cards, tarot cards, etc.)
     * to use next based on observed facial engagement:
     *   - Low engagement (< 0.50) -> pivot immediately to an untried or contrasting modality
     *     (e.g., if text felt flat, deal visual cards; if cards felt flat, try warm conversation).
     *   - Early exploration -> after 1–2 turns on the opener, sample a visual card deck so the
     *     agent learns whether this person prefers visual scenes or pure conversation.
     *   - High engagement (>= 0.72) -> stick with what is working!
     */
    selectNextApproach(lastEngagement) {
        const stats = this.activeProfile?.approachStats || {};
        const current = getDeckById(this.deckId);

        // 1. If the user was clearly engaged with the current approach, stick with it
        //    (unless we haven't even sampled a visual card deck once yet after 2 text turns)
        const visualDecks = GAME_DECKS.filter((d) => d.type === 'cards');
        const hasTriedVisual = visualDecks.some((d) => (stats[d.id]?.tries || 0) > 0);

        if (lastEngagement >= 0.72) {
            // After 2 turns on the initial text opener, sample 1 visual card spread to test visual vs text
            if (current.type !== 'cards' && !hasTriedVisual && this.turnsOnCurrentApproach >= 2) {
                this.deckId = 'story-cards';
                this.turnsOnCurrentApproach = 0;
                return this.deckId;
            }
            return this.deckId;
        }

        // 2. Low/modest engagement -> pivot to an untried approach (preferring contrasting modality first)
        const untried = GAME_DECKS.filter((d) => d.id !== this.deckId && !(stats[d.id]?.tries > 0));
        if (untried.length > 0) {
            const contrasting = untried.find((d) => d.type !== current.type);
            const chosen = contrasting || untried[0];
            this.deckId = chosen.id;
            this.turnsOnCurrentApproach = 0;
            return this.deckId;
        }

        // 3. All approaches tried -> pick the highest-engagement approach overall
        const ranked = [...GAME_DECKS]
            .map((d) => ({ id: d.id, avg: stats[d.id]?.avg ?? 0.5 }))
            .sort((a, b) => b.avg - a.avg);

        if (ranked[0] && ranked[0].id !== this.deckId) {
            this.deckId = ranked[0].id;
            this.turnsOnCurrentApproach = 0;
        }
        return this.deckId;
    }

    pickNextSeed(deckId = this.deckId) {
        const deck = getDeckById(deckId);
        if (!deck.seeds || deck.seeds.length === 0) return null;
        const asked = new Set(this.activeProfile?.askedSeedIds || []);
        const remaining = deck.seeds.filter((s) => !asked.has(s.id));
        if (remaining.length > 0) return remaining[0];

        const uncertainIds = new Set(
            (this.activeProfile?.beliefs || [])
                .filter((b) => b.status === 'uncertain')
                .map((b) => b.id)
        );
        const uncertainSeed = deck.seeds.find((s) => uncertainIds.has(s.id));
        if (uncertainSeed) return uncertainSeed;

        return deck.seeds[0];
    }

    dealNextSpread(deckId = this.deckId) {
        const deck = getDeckById(deckId);
        if (deck.type !== 'cards' || !Array.isArray(deck.cards)) return null;

        const size = deck.spreadSize || 3;
        const asked = new Set(this.activeProfile?.askedSeedIds || []);
        let pool = deck.cards.filter((c) => !asked.has(c.id));
        if (pool.length < size) {
            pool = [...deck.cards];
        }

        const cards = pool.slice(0, size);
        const prompts = deck.spreadPrompts || [];
        const prompt = prompts[this.spreadIndex % Math.max(1, prompts.length)]
            || 'Let your gaze rest on the card that pulls you in.';
        this.spreadIndex += 1;

        return { cards, prompt };
    }

    async startSession() {
        if (!this.activeProfile) {
            throw new Error('[OracleGameManager] Cannot start session without a bound user profile.');
        }

        const deck = getDeckById(this.deckId);
        this.currentSeed = null;

        const turn = await this.llmEngine.generateTurn({
            deckName: deck.name,
            lastPrompt: null,
            lastSeed: null,
            nextSeed: null,
            reaction: null,
            beliefs: this.activeProfile.beliefs || [],
            isRecapTurn: false,
            isIceBreaker: true,
            isReturning: this.isReturningUser,
            userLabel: this.activeProfile.label,
            config: this.config
        });

        this.lastUtterance = turn.nextUtterance;
        this.lastTurnMode = 'icebreaker';
        await this.identityStore?.saveProfile(this.activeProfile);

        return {
            ...turn,
            activeApproach: deck,
            activeSeed: null,
            beliefs: [...(this.activeProfile.beliefs || [])],
            turnHistory: [...this.turnHistory]
        };
    }

    async processCardSelection(card) {
        if (!this.activeProfile || !card) return null;

        const deck = getDeckById(this.deckId);
        this.currentSeed = card;
        this._markSeedAsked(card.id);

        const turn = await this.llmEngine.generateTurn({
            deckName: deck.name,
            lastPrompt: null,
            lastSeed: null,
            nextSeed: card,
            chosenCard: card,
            reaction: null,
            beliefs: this.activeProfile.beliefs || [],
            isRecapTurn: false,
            isIceBreaker: false,
            isReturning: this.isReturningUser,
            userLabel: this.activeProfile.label,
            config: this.config
        });

        this.lastUtterance = turn.nextUtterance;
        this.lastTurnMode = 'probe';
        await this.identityStore?.saveProfile(this.activeProfile);

        return {
            ...turn,
            activeApproach: deck,
            activeSeed: card,
            chosenCard: card,
            beliefs: [...(this.activeProfile.beliefs || [])],
            turnHistory: [...this.turnHistory]
        };
    }

    async processReaction(reactionSummary, { forceRecap = false } = {}) {
        if (!this.activeProfile) return null;

        const engagement = scoreReactionEngagement(reactionSummary);
        const beliefs = this.activeProfile.beliefs || [];
        const recapInterval = this.config?.ux?.recapInterval || 4;

        if (this.lastTurnMode === 'recap') {
            this._applyRecapFeedback(reactionSummary);
        } else if (this.lastTurnMode === 'probe') {
            this._recordApproachEngagement(this.deckId, engagement);
            this.turnsOnCurrentApproach += 1;
        }

        const shouldRecap = (forceRecap || this.turnsSinceRecap >= recapInterval - 1)
            && beliefs.length >= 2
            && this.lastTurnMode !== 'recap'
            && this.lastTurnMode !== 'icebreaker';

        // Adaptively pick the best approach for the next turn (only after probe turns, not right on icebreaker)
        if (!shouldRecap && this.lastTurnMode === 'probe') {
            this.selectNextApproach(engagement);
        }

        const deck = getDeckById(this.deckId);
        const isCardMode = deck.type === 'cards';
        const nextSeed = (shouldRecap || isCardMode) ? null : this.pickNextSeed(this.deckId);

        const turn = await this.llmEngine.generateTurn({
            deckName: deck.name,
            lastPrompt: this.lastUtterance,
            lastSeed: this.lastTurnMode === 'probe' ? this.currentSeed : null,
            nextSeed,
            reaction: reactionSummary,
            beliefs,
            isRecapTurn: shouldRecap,
            isIceBreaker: false,
            isCardFollowup: isCardMode && !shouldRecap,
            isReturning: this.isReturningUser,
            userLabel: this.activeProfile.label,
            config: this.config
        });

        if (turn.beliefUpdate && this.lastTurnMode === 'probe') {
            this._upsertBelief({
                ...turn.beliefUpdate,
                ...(this.currentSeed?.title ? { cardId: this.currentSeed.id, cardTitle: this.currentSeed.title } : {})
            });
        }

        this.turnHistory.push({
            prompt: this.lastUtterance,
            reactionRead: turn.reactionRead,
            verdict: reactionSummary?.verdict || 'observed',
            engagement,
            approachId: this.deckId,
            signals: reactionSummary?.signals || [],
            wasRecap: this.lastTurnMode === 'recap',
            timestamp: Date.now()
        });
        if (this.turnHistory.length > 20) this.turnHistory.shift();

        this.activeProfile.turnCount = (this.activeProfile.turnCount || 0) + 1;
        this.activeProfile.deckId = this.deckId;
        this.lastUtterance = turn.nextUtterance;
        this.lastTurnMode = shouldRecap ? 'recap' : (isCardMode ? 'card_deal' : 'probe');
        this.turnsSinceRecap = shouldRecap ? 0 : (this.turnsSinceRecap + 1);

        if (nextSeed) {
            this.currentSeed = nextSeed;
            this._markSeedAsked(nextSeed.id);
        }

        const nextSpread = (isCardMode && !shouldRecap) ? this.dealNextSpread(this.deckId) : null;

        await this.identityStore?.saveProfile(this.activeProfile);

        return {
            ...turn,
            engagement,
            activeApproach: deck,
            activeSeed: this.currentSeed,
            nextSpread,
            beliefs: [...(this.activeProfile.beliefs || [])],
            turnHistory: [...this.turnHistory]
        };
    }

    _markSeedAsked(seedId) {
        if (!seedId || !this.activeProfile) return;
        if (!Array.isArray(this.activeProfile.askedSeedIds)) {
            this.activeProfile.askedSeedIds = [];
        }
        if (!this.activeProfile.askedSeedIds.includes(seedId)) {
            this.activeProfile.askedSeedIds.push(seedId);
        }
    }

    _upsertBelief(update) {
        if (!this.activeProfile || !update?.id) return;
        const list = this.activeProfile.beliefs || [];
        const existingIdx = list.findIndex((b) => b.id === update.id);
        const record = { ...update, updatedAt: Date.now() };
        if (existingIdx >= 0) {
            list[existingIdx] = record;
        } else {
            list.push(record);
        }
        this.activeProfile.beliefs = list.slice(-10);
    }

    _applyRecapFeedback(reaction) {
        if (!this.activeProfile?.beliefs?.length || !reaction) return;
        const verdict = reaction.verdict || '';
        const isPositive = ['warm_affirmation', 'clear_affirmation', 'hesitant_affirmation', 'subtle_recognition_smile'].includes(verdict);
        const isNegative = ['clear_denial', 'amused_denial', 'skeptical_miss'].includes(verdict);

        this.activeProfile.beliefs = this.activeProfile.beliefs.map((b) => {
            if (isPositive) {
                return {
                    ...b,
                    confidence: Math.min(0.99, Number((b.confidence + 0.08).toFixed(2))),
                    status: b.status === 'uncertain' ? 'confirmed' : b.status
                };
            }
            if (isNegative) {
                return {
                    ...b,
                    confidence: Math.max(0.25, Number((b.confidence - 0.15).toFixed(2))),
                    status: b.status === 'confirmed' ? 'uncertain' : b.status
                };
            }
            return b;
        });
    }
}
