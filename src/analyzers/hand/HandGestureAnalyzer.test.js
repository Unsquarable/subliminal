import { describe, it, expect } from 'vitest';
import { HandGestureAnalyzer } from './HandGestureAnalyzer.js';

function makeSyntheticFaceLandmarks() {
    const pts = Array.from({ length: 478 }, () => ({ x: 0.5, y: 0.4, z: 0 }));
    pts[10] = { x: 0.5, y: 0.2, z: 0 };   // forehead
    pts[152] = { x: 0.5, y: 0.6, z: 0 };  // chin
    pts[234] = { x: 0.35, y: 0.4, z: 0 }; // left cheek
    pts[454] = { x: 0.65, y: 0.4, z: 0 }; // right cheek
    return pts;
}

function makeHandAt(cx, cy) {
    return Array.from({ length: 21 }, (_, i) => ({
        x: cx + (i % 3) * 0.005,
        y: cy + Math.floor(i / 7) * 0.005,
        z: 0
    }));
}

describe('HandGestureAnalyzer (Aware & Unaware Non-Verbal Cues)', () => {
    it('detects unaware hand_to_chin pensive touch after hold', () => {
        const analyzer = new HandGestureAnalyzer({ chinTouchHoldMs: 500, faceProximityThreshold: 0.14 });
        const face = makeSyntheticFaceLandmarks();

        let res;
        for (let t = 1000; t <= 1700; t += 150) {
            res = analyzer.analyze({
                handResult: { landmarks: [makeHandAt(0.5, 0.64)], gestures: [] },
                faceLandmarks: face,
                timestamp: t
            });
        }
        expect(res.channel).toBe('unaware');
        expect(res.cue).toBe('hand_to_chin');
    });

    it('detects unaware face_touch_comfort and triggers face occlusion guard', () => {
        const analyzer = new HandGestureAnalyzer({ chinTouchHoldMs: 400, occlusionGuard: true });
        const face = makeSyntheticFaceLandmarks();

        let res;
        for (let t = 1000; t <= 1500; t += 120) {
            res = analyzer.analyze({
                handResult: { landmarks: [makeHandAt(0.48, 0.38)], gestures: [] },
                faceLandmarks: face,
                timestamp: t
            });
        }
        expect(res.isOccludingFace).toBe(true);
        expect(res.channel).toBe('unaware');
        expect(res.cue).toBe('face_touch_comfort');
    });

    it('detects unaware reactive_hold on sudden upward open palm', () => {
        const analyzer = new HandGestureAnalyzer({ holdMs: 500, reactiveHoldVelocityMin: 0.5 });
        const face = makeSyntheticFaceLandmarks();

        analyzer.analyze({
            handResult: {
                landmarks: [makeHandAt(0.82, 0.85)],
                gestures: [[{ categoryName: 'Open_Palm', score: 0.88 }]]
            },
            faceLandmarks: face,
            timestamp: 1000
        });

        const res = analyzer.analyze({
            handResult: {
                landmarks: [makeHandAt(0.82, 0.55)],
                gestures: [[{ categoryName: 'Open_Palm', score: 0.9 }]]
            },
            faceLandmarks: face,
            timestamp: 1180
        });

        expect(res.channel).toBe('unaware');
        expect(res.cue).toBe('reactive_hold');
    });

    it('detects unaware enthusiasm_motion on fast expressive hand movement', () => {
        const analyzer = new HandGestureAnalyzer({ enthusiasmVelocityThreshold: 0.8 });
        const face = makeSyntheticFaceLandmarks();

        let res;
        const xs = [0.75, 0.9, 0.72, 0.92, 0.74];
        xs.forEach((x, idx) => {
            res = analyzer.analyze({
                handResult: { landmarks: [makeHandAt(x, 0.75)], gestures: [] },
                faceLandmarks: face,
                timestamp: 1000 + idx * 120
            });
        });

        expect(res.channel).toBe('unaware');
        expect(res.cue).toBe('enthusiasm_motion');
    });

    it('requires stability hold for aware Thumb_Up gesture and ignores fleeting flickers', () => {
        const analyzer = new HandGestureAnalyzer({ holdMs: 400, minConfidence: 0.7 });
        const face = makeSyntheticFaceLandmarks();

        // Fleeting 150ms detection -> should NOT trigger aware cue yet
        const early = analyzer.analyze({
            handResult: {
                landmarks: [makeHandAt(0.85, 0.6)],
                gestures: [[{ categoryName: 'Thumb_Up', score: 0.92 }]]
            },
            faceLandmarks: face,
            timestamp: 1000
        });
        expect(early.cue).toBeNull();

        // Held steadily past 400ms -> triggers aware thumb_up
        let held;
        for (let t = 1150; t <= 1600; t += 150) {
            held = analyzer.analyze({
                handResult: {
                    landmarks: [makeHandAt(0.85, 0.6)],
                    gestures: [[{ categoryName: 'Thumb_Up', score: 0.92 }]]
                },
                faceLandmarks: face,
                timestamp: t
            });
        }
        expect(held.channel).toBe('aware');
        expect(held.cue).toBe('thumb_up');
    });
});
