import { PERSON_PALETTES } from '../vision/MultiFaceTracker.js';
import {
    compareExtendedSignatures,
    updateAverageSignature
} from '../vision/faceSignature.js';

const DB_NAME = 'subliminal_oracle_db';
const DB_VERSION = 1;
const STORE_NAME = 'users';

/**
 * UserIdentityStore
 *
 * Persists recognized user profiles (18D face-landmark signature, palette, belief ledger,
 * and session history) in IndexedDB so returning users are recognized across page reloads.
 * Falls back cleanly to an in-memory Map when IndexedDB is unavailable (e.g. unit tests).
 */
export class UserIdentityStore {
    constructor(options = {}) {
        this.matchThreshold = options.matchThreshold || 0.115;
        this.db = null;
        this.profiles = new Map(); // userId -> UserProfile
        this.initialized = false;
    }

    async init() {
        if (this.initialized) return;

        if (typeof indexedDB === 'undefined') {
            this.initialized = true;
            return;
        }

        try {
            this.db = await new Promise((resolve, reject) => {
                const req = indexedDB.open(DB_NAME, DB_VERSION);
                req.onupgradeneeded = (event) => {
                    const db = event.target.result;
                    if (!db.objectStoreNames.contains(STORE_NAME)) {
                        db.createObjectStore(STORE_NAME, { keyPath: 'userId' });
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            });

            const stored = await this._getAllFromDB();
            stored.forEach((profile) => {
                this.profiles.set(profile.userId, profile);
            });
        } catch (err) {
            console.warn('[UserIdentityStore] IndexedDB unavailable, using in-memory store:', err);
        }

        this.initialized = true;
    }

    _getAllFromDB() {
        if (!this.db) return Promise.resolve([]);
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(STORE_NAME, 'readonly');
            const store = tx.objectStore(STORE_NAME);
            const req = store.getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => reject(req.error);
        });
    }

    _putToDB(profile) {
        if (!this.db) return Promise.resolve();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const req = store.put(profile);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }

    _deleteFromDB(userId) {
        if (!this.db) return Promise.resolve();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const req = store.delete(userId);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }

    _clearDB() {
        if (!this.db) return Promise.resolve();
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const req = store.clear();
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }

    /**
     * Find the closest matching profile for a given 18D signature.
     * @param {number[]} signature
     * @returns {{ profile: Object, distance: number, similarity: number } | null}
     */
    findMatch(signature) {
        if (!signature) return null;
        let best = null;
        let bestDist = Infinity;

        for (const profile of this.profiles.values()) {
            const { distance, similarity, isMatch } = compareExtendedSignatures(
                profile.signature,
                signature,
                this.matchThreshold
            );
            if (isMatch && distance < bestDist) {
                bestDist = distance;
                best = { profile, distance, similarity };
            }
        }
        return best;
    }

    /**
     * Identify a user from an averaged 18D signature, or enroll a brand new profile.
     * @param {number[]} signature
     * @param {string} defaultDeckId
     * @returns {Promise<{ profile: Object, isReturning: boolean, similarity: number }>}
     */
    async identifyOrEnroll(signature, defaultDeckId = 'big-five') {
        await this.init();

        const match = this.findMatch(signature);
        if (match) {
            const profile = match.profile;
            profile.signature = updateAverageSignature(profile.signature, signature, profile.sampleCount);
            profile.sampleCount += 1;
            profile.sessionCount += 1;
            profile.lastSeen = Date.now();
            await this.saveProfile(profile);
            return { profile, isReturning: true, similarity: match.similarity };
        }

        // Enroll new user with least-used palette
        const usedPaletteIds = new Set(Array.from(this.profiles.values()).map((p) => p.palette?.id));
        const palette = PERSON_PALETTES.find((p) => !usedPaletteIds.has(p.id))
            || PERSON_PALETTES[this.profiles.size % PERSON_PALETTES.length];

        const index = this.profiles.size + 1;
        const userId = `visitor_${Date.now().toString(36)}_${index}`;
        const profile = {
            userId,
            label: `${palette.name} Visitor #${index}`,
            palette,
            signature: [...signature],
            sampleCount: 1,
            sessionCount: 1,
            deckId: defaultDeckId,
            beliefs: [],
            askedSeedIds: [],
            turnCount: 0,
            createdAt: Date.now(),
            lastSeen: Date.now()
        };

        this.profiles.set(userId, profile);
        await this._putToDB(profile);
        return { profile, isReturning: false, similarity: 1.0 };
    }

    async saveProfile(profile) {
        if (!profile?.userId) return;
        profile.lastSeen = Date.now();
        this.profiles.set(profile.userId, profile);
        await this._putToDB(profile);
    }

    async refineSignature(userId, newSample) {
        const profile = this.profiles.get(userId);
        if (!profile || !newSample) return;
        profile.signature = updateAverageSignature(profile.signature, newSample, profile.sampleCount);
        profile.sampleCount += 1;
        await this.saveProfile(profile);
    }

    async forgetUser(userId) {
        this.profiles.delete(userId);
        await this._deleteFromDB(userId);
    }

    async clearAll() {
        this.profiles.clear();
        await this._clearDB();
    }

    getAllProfiles() {
        return Array.from(this.profiles.values()).sort((a, b) => b.lastSeen - a.lastSeen);
    }

    getProfile(userId) {
        return this.profiles.get(userId) || null;
    }
}
