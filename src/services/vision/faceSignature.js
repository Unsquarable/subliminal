/**
 * Extended 18-Dimensional 3D Facial Geometry Signature
 *
 * Extracts scale- and pose-invariant structural ratios from MediaPipe's 478 3D face landmarks.
 * All distances are normalized by the inter-ocular distance (IOD) so the signature stays
 * stable across varying camera distances and subtle head rotations.
 *
 * Designed for distinguishing small groups of users (2–10 people) across browser sessions
 * with zero extra neural network weights.
 */

const dist3D = (landmarks, i1, i2) => {
    const p1 = landmarks[i1];
    const p2 = landmarks[i2];
    if (!p1 || !p2) return 0;
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    const dz = (p1.z || 0) - (p2.z || 0);
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
};

/**
 * Estimate whether a face is roughly frontal based on left/right eye-to-nose symmetry.
 * Used to ensure enrollment averaging only samples clean, low-yaw frames.
 * @param {Array} landmarks - 478 MediaPipe landmarks
 * @returns {boolean}
 */
export function isFrontalFace(landmarks) {
    if (!landmarks || landmarks.length < 468) return false;
    const noseTip = landmarks[1];
    const leftCheek = landmarks[234];
    const rightCheek = landmarks[454];
    if (!noseTip || !leftCheek || !rightCheek) return false;

    const dLeft = Math.abs(noseTip.x - leftCheek.x);
    const dRight = Math.abs(rightCheek.x - noseTip.x);
    const sum = dLeft + dRight;
    if (sum < 0.01) return false;

    const symmetryRatio = Math.min(dLeft, dRight) / Math.max(dLeft, dRight);
    return symmetryRatio >= 0.65;
}

/**
 * Compute an 18-dimensional IOD-normalized 3D facial geometry vector.
 * @param {Array} landmarks - 478 MediaPipe face landmarks
 * @returns {number[] | null} 18-element feature vector, or null if landmarks are invalid
 */
export function computeExtendedFaceSignature(landmarks) {
    if (!landmarks || landmarks.length < 455) {
        return null;
    }

    // Inter-ocular distance (outer-to-inner midpoint or iris centers if available)
    const iod = landmarks.length >= 474
        ? dist3D(landmarks, 468, 473)
        : dist3D(landmarks, 33, 263) * 0.65;

    if (iod < 0.005) {
        return null;
    }

    const r = (i1, i2) => dist3D(landmarks, i1, i2) / iod;

    return [
        r(10, 152),   // 0: Full face height (forehead to chin)
        r(234, 454),  // 1: Bizygomatic width (cheekbone to cheekbone)
        r(172, 397),  // 2: Bigonial jaw width (left jaw angle to right jaw angle)
        r(33, 133),   // 3: Left eye width
        r(362, 263),  // 4: Right eye width
        r(133, 362),  // 5: Inner canthus distance (between eyes)
        r(33, 263),   // 6: Outer canthus distance
        r(168, 1),    // 7: Nose bridge length (glabella to nose tip)
        r(98, 327),   // 8: Nose width (nostril to nostril)
        r(168, 2),    // 9: Nose height (glabella to subnasale)
        r(2, 0),      // 10: Philtrum length (subnasale to upper lip)
        r(61, 291),   // 11: Mouth width (commissure to commissure)
        r(1, 152),    // 12: Lower face height (nose tip to chin)
        r(10, 168),   // 13: Forehead height (trichion to glabella)
        r(70, 300),   // 14: Outer brow span
        r(105, 159),  // 15: Left brow-to-eye height
        r(334, 386),  // 16: Right brow-to-eye height
        r(152, 234)   // 17: Chin-to-cheek diagonal (lower face contour)
    ];
}

/**
 * Compute root-mean-square Euclidean distance between two 18D signatures.
 * Lower values mean a closer structural match (0 = identical).
 * @param {number[]} sigA
 * @param {number[]} sigB
 * @returns {number} RMS distance (Infinity if invalid)
 */
export function computeSignatureDistance(sigA, sigB) {
    if (!sigA || !sigB || sigA.length !== sigB.length || sigA.length === 0) {
        return Infinity;
    }
    let sumSq = 0;
    for (let i = 0; i < sigA.length; i++) {
        const d = sigA[i] - sigB[i];
        sumSq += d * d;
    }
    return Math.sqrt(sumSq / sigA.length);
}

/**
 * Convert RMS distance into a human-friendly 0..1 similarity score.
 * A typical same-person RMS distance is < 0.08; different people are usually > 0.14.
 * @param {number[]} sigA
 * @param {number[]} sigB
 * @returns {{ distance: number, similarity: number, isMatch: boolean }}
 */
export function compareExtendedSignatures(sigA, sigB, matchThreshold = 0.115) {
    const distance = computeSignatureDistance(sigA, sigB);
    if (!Number.isFinite(distance)) {
        return { distance: Infinity, similarity: 0, isMatch: false };
    }
    // Exponential decay mapping: dist=0 -> 1.0, dist=0.10 -> ~0.60, dist=0.25 -> ~0.28
    const similarity = Math.exp(-distance * 5.0);
    return {
        distance,
        similarity,
        isMatch: distance <= matchThreshold
    };
}

/**
 * Update a running average signature with a new sample.
 * @param {number[]} currentAvg
 * @param {number[]} newSample
 * @param {number} sampleCount - Number of samples already in currentAvg
 * @param {number} maxWeight - Cap weight so profile can still gently adapt to lighting/glasses
 * @returns {number[]}
 */
export function updateAverageSignature(currentAvg, newSample, sampleCount, maxWeight = 40) {
    if (!currentAvg) return [...newSample];
    if (!newSample || currentAvg.length !== newSample.length) return currentAvg;
    const n = Math.min(Math.max(1, sampleCount), maxWeight);
    const alpha = 1 / (n + 1);
    return currentAvg.map((v, i) => v * (1 - alpha) + newSample[i] * alpha);
}
