import { describe, it, expect, beforeEach } from 'vitest';
import { MultiFaceTracker, PERSON_PALETTES } from './MultiFaceTracker.js';

// Helper to create mock face landmarks centered around (cx, cy) with given width/height
const createMockLandmarks = (cx, cy, size = 0.2) => {
    const half = size / 2;
    return [
        { x: cx - half, y: cy - half, z: 0 },
        { x: cx + half, y: cy - half, z: 0 },
        { x: cx - half, y: cy + half, z: 0 },
        { x: cx + half, y: cy + half, z: 0 }
    ];
};

describe('MultiFaceTracker', () => {
    let tracker;

    beforeEach(() => {
        tracker = new MultiFaceTracker({
            spawnDelayMs: 2500,
            despawnDelayMs: 2000,
            minFaceArea: 0.02
        });
    });

    it('should compute metrics correctly and ignore faces smaller than minFaceArea', () => {
        // Face with area = 0.05 * 0.05 = 0.0025 (< 0.02)
        const tinyFace = createMockLandmarks(0.5, 0.5, 0.05);
        const result = {
            faceLandmarks: [tinyFace]
        };

        const tracked = tracker.update(result, 1000);
        expect(tracked.length).toBe(0);
    });

    it('should respect 2.5s spawn hysteresis delay', () => {
        const face1 = createMockLandmarks(0.3, 0.5, 0.2); // area = 0.04 >= 0.02
        const result = { faceLandmarks: [face1] };

        // Frame at t = 0ms
        let active = tracker.update(result, 0);
        expect(active.length).toBe(0); // Pending spawn

        // Frame at t = 1000ms (1s in)
        active = tracker.update(result, 1000);
        expect(active.length).toBe(0); // Still pending

        // Frame at t = 2400ms (2.4s in)
        active = tracker.update(result, 2400);
        expect(active.length).toBe(0); // Still pending

        // Frame at t = 2600ms (2.6s in >= 2.5s)
        active = tracker.update(result, 2600);
        expect(active.length).toBe(1);
        expect(active[0].palette.id).toBe(PERSON_PALETTES[0].id);
        expect(active[0].isMainUser).toBe(true);
    });

    it('should track multiple people with distinct color palettes', () => {
        const face1 = createMockLandmarks(0.2, 0.5, 0.2);
        const face2 = createMockLandmarks(0.8, 0.5, 0.2);

        // Advance past 2.5s
        tracker.update({ faceLandmarks: [face1, face2] }, 0);
        tracker.update({ faceLandmarks: [face1, face2] }, 1000);
        const active = tracker.update({ faceLandmarks: [face1, face2] }, 2600);

        expect(active.length).toBe(2);
        expect(active[0].palette.id).not.toBe(active[1].palette.id);
        expect(active[0].palette.name).toBe('Violet');
        expect(active[1].palette.name).toBe('Magenta');
    });

    it('should hold despawn hysteresis before removing departing track', () => {
        const face1 = createMockLandmarks(0.3, 0.5, 0.2);

        // Spawn face
        tracker.update({ faceLandmarks: [face1] }, 0);
        tracker.update({ faceLandmarks: [face1] }, 2600);

        // Face disappears at t = 3000ms
        let active = tracker.update({ faceLandmarks: [] }, 3000);
        expect(active.length).toBe(1); // Still held in hysteresis
        expect(active[0].opacity).toBeLessThanOrEqual(1.0);

        // Face still gone at t = 4000ms (1.4s departure < 2.0s despawn delay)
        active = tracker.update({ faceLandmarks: [] }, 4000);
        expect(active.length).toBe(1);
        expect(active[0].opacity).toBeCloseTo(0.3, 1);

        // Face gone at t = 5200ms (> 2.0s departure delay)
        active = tracker.update({ faceLandmarks: [] }, 5200);
        expect(active.length).toBe(0); // Pruned
    });

    it('should dynamically throttle max faces when compute latency is high', () => {
        expect(tracker.isThrottled).toBe(false);
        expect(tracker.effectiveMaxFaces).toBe(4);

        // Record 15 slow frames of 35ms (> 30ms limit)
        for (let i = 0; i < 15; i++) {
            tracker.recordPerformance(35);
        }

        expect(tracker.isThrottled).toBe(true);
        expect(tracker.effectiveMaxFaces).toBe(2);

        // Critical latency > 45ms
        for (let i = 0; i < 20; i++) {
            tracker.recordPerformance(50);
        }
        expect(tracker.effectiveMaxFaces).toBe(1);

        // Latency recovers (< 18ms)
        for (let i = 0; i < 35; i++) {
            tracker.recordPerformance(12);
        }
        expect(tracker.isThrottled).toBe(false);
        expect(tracker.effectiveMaxFaces).toBe(4);
    });

    it('should assign distinct non-overlapping stage slots to multiple people', () => {
        // Two faces positioned on screen
        const face1 = createMockLandmarks(0.30, 0.50, 0.2);
        const face2 = createMockLandmarks(0.70, 0.50, 0.2);

        tracker.update({ faceLandmarks: [face1, face2] }, 0);
        const active = tracker.update({ faceLandmarks: [face1, face2] }, 2600);

        expect(active.length).toBe(2);
        const p1 = active[0];
        const p2 = active[1];

        // The stage slots should be cleanly separated (e.g. 0.32 vs 0.68)
        const dx = Math.abs(p1.slotX - p2.slotX);
        expect(dx).toBeGreaterThan(0.3);
    });

    it('should rank depth and assign foreground status to the closer person', () => {
        // Person 1 is far away (small face: 0.15 width)
        const faceFar = createMockLandmarks(0.3, 0.5, 0.15);
        // Person 2 is close to camera (large face: 0.35 width)
        const faceClose = createMockLandmarks(0.7, 0.5, 0.35);

        tracker.update({ faceLandmarks: [faceFar, faceClose] }, 0);
        const active = tracker.update({ faceLandmarks: [faceFar, faceClose] }, 2600);

        expect(active.length).toBe(2);
        const foregroundPerson = active.find(p => p.isForeground);
        const backgroundPerson = active.find(p => !p.isForeground);

        expect(foregroundPerson).toBeDefined();
        expect(backgroundPerson).toBeDefined();
        expect(foregroundPerson.depthRank).toBe(0);
        expect(backgroundPerson.depthRank).toBe(1);
        expect(foregroundPerson.scale).toBeGreaterThan(backgroundPerson.scale);
    });

    it('should disable multi-person spawning when enabled is false or setEnabled(false)', () => {
        const face1 = createMockLandmarks(0.3, 0.5, 0.2);
        const face2 = createMockLandmarks(0.7, 0.5, 0.2);

        // Disabled via constructor option
        const disabledTracker = new MultiFaceTracker({ enabled: false, spawnDelayMs: 0 });
        const result = { faceLandmarks: [face1, face2] };
        expect(disabledTracker.update(result, 100)).toEqual([]);

        // Dynamically disabling standard tracker
        tracker.update(result, 0);
        tracker.update(result, 2600);
        expect(tracker.tracks.size).toBe(2);

        tracker.setEnabled(false);
        expect(tracker.tracks.size).toBe(0);
        expect(tracker.update(result, 2700)).toEqual([]);

        // Re-enabling
        tracker.setEnabled(true);
        tracker.update(result, 3000);
        expect(tracker.update(result, 5600).length).toBe(2);
    });

    it('should never assign duplicate palettes when a person leaves and another joins (palette lease pool)', () => {
        const face1 = createMockLandmarks(0.2, 0.5, 0.2);
        const face2 = createMockLandmarks(0.8, 0.5, 0.2);

        // Spawn Person 1 (Violet) and Person 2 (Magenta)
        tracker.update({ faceLandmarks: [face1, face2] }, 0);
        const active = tracker.update({ faceLandmarks: [face1, face2] }, 2600);
        expect(active.length).toBe(2);
        expect(active[0].palette.name).toBe('Violet');
        expect(active[1].palette.name).toBe('Magenta');

        // Person 1 leaves, past despawnDelayMs (2000ms)
        tracker.update({ faceLandmarks: [face2] }, 5000);
        expect(tracker.tracks.size).toBe(1); // Only Person 2 remains (Magenta)

        // A new Person 3 appears on the left (different face/location)
        const face3 = createMockLandmarks(0.1, 0.5, 0.2);
        tracker.update({ faceLandmarks: [face2, face3] }, 5000);
        const activeAfter3 = tracker.update({ faceLandmarks: [face2, face3] }, 7600);

        expect(activeAfter3.length).toBe(2);
        const palettes = activeAfter3.map(p => p.palette.name);
        // Palette for person 2 is Magenta, Person 3 MUST NOT be Magenta!
        expect(palettes).toContain('Magenta');
        expect(new Set(palettes).size).toBe(2); // Palettes must be distinct
        expect(palettes).not.toEqual(['Magenta', 'Magenta']);
    });

    it('should re-identify a returning person from Ghost Memory and restore their exact palette and ID', () => {
        const face1 = createMockLandmarks(0.3, 0.5, 0.2);

        // Person 1 arrives at t = 0
        tracker.update({ faceLandmarks: [face1] }, 0);
        const active1 = tracker.update({ faceLandmarks: [face1] }, 2600);
        expect(active1.length).toBe(1);
        const originalId = active1[0].id;
        const originalPalette = active1[0].palette.id;

        // Person 1 leaves frame at t = 3000ms, stays gone until t = 8000ms (> despawnDelayMs of 2000ms)
        tracker.update({ faceLandmarks: [] }, 6000);
        expect(tracker.tracks.size).toBe(0);
        expect(tracker.ghostTracks.size).toBe(1); // Stored in ghost memory

        // Person 1 returns at t = 8000ms at approximately the same location
        const returningResult = tracker.update({ faceLandmarks: [face1] }, 8000);
        expect(returningResult.length).toBe(1);
        expect(returningResult[0].id).toBe(originalId);
        expect(returningResult[0].palette.id).toBe(originalPalette);
        expect(returningResult[0].isReidentified).toBe(true);
        expect(tracker.ghostTracks.size).toBe(0); // Restored from ghost memory
    });

    it('should emit onPersonChange events for spawned, reidentified, despawned, and main_changed', () => {
        const events = [];
        const customTracker = new MultiFaceTracker({
            spawnDelayMs: 2500,
            despawnDelayMs: 2000,
            minFaceArea: 0.02,
            onPersonChange: (e) => events.push(e)
        });

        const face1 = createMockLandmarks(0.3, 0.5, 0.2);

        // Frame 0 - Detection begins
        customTracker.update({ faceLandmarks: [face1] }, 0);
        expect(events.length).toBe(0);

        // Frame 2600 - Person 1 spawns
        customTracker.update({ faceLandmarks: [face1] }, 2600);
        expect(events.some(e => e.type === 'spawned')).toBe(true);
        expect(events.some(e => e.type === 'main_changed')).toBe(true);

        // Person 1 leaves
        customTracker.update({ faceLandmarks: [] }, 6000);
        expect(events.some(e => e.type === 'despawned')).toBe(true);

        // Person 1 returns - reidentified
        customTracker.update({ faceLandmarks: [face1] }, 8000);
        expect(events.some(e => e.type === 'reidentified')).toBe(true);
    });

    it('should support getKnownPeople, getGhostTracks, and forgetPerson', () => {
        const face1 = createMockLandmarks(0.3, 0.5, 0.2);
        tracker.update({ faceLandmarks: [face1] }, 0);
        tracker.update({ faceLandmarks: [face1] }, 2600);

        // Person 1 is active
        let known = tracker.getKnownPeople();
        expect(known.length).toBe(1);
        expect(known[0].status).toBe('active');

        // Person 1 departs -> becomes ghost
        tracker.update({ faceLandmarks: [] }, 6000);
        expect(tracker.getGhostTracks().length).toBe(1);
        known = tracker.getKnownPeople();
        expect(known[0].status).toBe('ghost');

        // Forget person
        const personId = known[0].id;
        const forgotten = tracker.forgetPerson(personId);
        expect(forgotten).toBe(true);
        expect(tracker.getGhostTracks().length).toBe(0);
        expect(tracker.getKnownPeople().length).toBe(0);
    });

    it('should not archive unspawned fleeting passersby into ghost memory', () => {
        const events = [];
        const customTracker = new MultiFaceTracker({
            spawnDelayMs: 2500,
            despawnDelayMs: 2000,
            minFaceArea: 0.02,
            onPersonChange: (e) => events.push(e)
        });

        const passerby = createMockLandmarks(0.4, 0.5, 0.2);
        // Appears briefly at t = 0 and t = 400ms (never reaches 2500ms spawn threshold)
        customTracker.update({ faceLandmarks: [passerby] }, 0);
        customTracker.update({ faceLandmarks: [passerby] }, 400);

        // Leaves and expires past despawnDelayMs
        customTracker.update({ faceLandmarks: [] }, 3500);
        expect(customTracker.tracks.size).toBe(0);
        expect(customTracker.ghostTracks.size).toBe(0);
        expect(events.some((e) => e.type === 'despawned')).toBe(false);
    });

    it('should assign isMainUser strictly to one foremost person even when person_1 is closer than person_0', () => {
        const person0Far = createMockLandmarks(0.25, 0.5, 0.16);
        const person1Close = createMockLandmarks(0.75, 0.5, 0.34);

        tracker.update({ faceLandmarks: [person0Far, person1Close] }, 0);
        const active = tracker.update({ faceLandmarks: [person0Far, person1Close] }, 2600);

        expect(active.length).toBe(2);
        const mainUsers = active.filter((p) => p.isMainUser);
        expect(mainUsers.length).toBe(1);
        expect(mainUsers[0].isForeground).toBe(true);
    });
});
