import { describe, it, expect } from 'vitest';
import { BreathingAnalyzer } from './BreathingAnalyzer.js';

describe('BreathingAnalyzer', () => {
    it('records breathing samples for a single detected person (faceLandmarks.length === 1)', async () => {
        const analyzer = new BreathingAnalyzer();
        const singleFace = [
            { x: 0.5, y: 0.4, z: 0 },
            { x: 0.5, y: 0.52, z: 0 } // nose tip at index 1
        ];

        await analyzer.process({ faceLandmarks: [singleFace] }, 1000);
        await analyzer.process({ faceLandmarks: [singleFace] }, 1033);

        expect(analyzer.breathingHistory.length).toBe(2);
        expect(analyzer.breathingHistory[0].y).toBe(0.52);
    });

    it('ignores empty or incomplete landmark arrays safely', async () => {
        const analyzer = new BreathingAnalyzer();
        await analyzer.process({ faceLandmarks: [] }, 1000);
        await analyzer.process({ faceLandmarks: [[{ x: 0.5, y: 0.4 }]] }, 1033);
        expect(analyzer.breathingHistory.length).toBe(0);
    });
});
