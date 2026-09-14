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
});
