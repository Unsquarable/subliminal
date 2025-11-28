/**
 * Pupil Detector
 * Uses OpenCV.js to detect pupil dilation from iris landmarks
 */

import { loadOpenCV, isOpenCVLoaded } from './opencvLoader';

export class PupilDetector {
    constructor() {
        this.cv = null;
        this.initialized = false;
        this.frameCount = 0;
    }

    /**
     * Initialize the detector
     * @returns {Promise<void>}
     */
    async initialize() {
        if (!this.cv) {
            this.cv = await loadOpenCV();
            this.initialized = true;
            console.log('[PupilDetector] Detector initialized');
        }
    }

    /**
     * Detect pupil dilation from both eyes
     * @param {HTMLVideoElement} videoElement - Video feed
     * @param {Array} leftIrisLandmarks - Left iris landmarks (5 points)
     * @param {Array} rightIrisLandmarks - Right iris landmarks (5 points)
     * @returns {number|null} - Average pupil-to-iris ratio (0-1) or null if detection failed
     */
    detectPupil(videoElement, leftIrisLandmarks, rightIrisLandmarks) {
        if (!this.initialized || !this.cv) {
            console.warn('[PupilDetector] Not initialized');
            return null;
        }

        this.frameCount++;

        const results = {
            left: this.detectSinglePupil(videoElement, leftIrisLandmarks, 'left'),
            right: this.detectSinglePupil(videoElement, rightIrisLandmarks, 'right')
        };

        // Average both eyes for stability
        if (results.left && results.right) {
            return (results.left.ratio + results.right.ratio) / 2;
        }

        // Fall back to single eye if one failed
        return results.left?.ratio || results.right?.ratio || null;
    }

    /**
     * Detect pupil for a single eye
     * @param {HTMLVideoElement} videoElement
     * @param {Array} irisLandmarks - 5 iris landmarks
     * @param {string} eye - 'left' or 'right' for debugging
     * @returns {Object|null} - {ratio, pupilRadius, irisRadius} or null
     */
    detectSinglePupil(videoElement, irisLandmarks, eye = 'unknown') {
        if (!irisLandmarks || irisLandmarks.length < 5) {
            return null;
        }

        try {
            const cv = this.cv;

            // 1. Calculate iris center and radius
            const center = this.getIrisCenter(irisLandmarks);
            const radius = this.getIrisRadius(irisLandmarks, center);

            // Convert to pixel coordinates
            const centerX = Math.floor(center.x * videoElement.videoWidth);
            const centerY = Math.floor(center.y * videoElement.videoHeight);
            const radiusPx = Math.floor(radius * videoElement.videoWidth);

            // Safety check
            if (radiusPx < 5 || radiusPx > 100) {
                return null; // Invalid iris size
            }

            // 2. Extract ROI (Region of Interest) - 2x iris size for safety margin
            const roiSize = radiusPx * 2;
            const x = Math.max(0, centerX - roiSize / 2);
            const y = Math.max(0, centerY - roiSize / 2);
            const width = Math.min(roiSize, videoElement.videoWidth - x);
            const height = Math.min(roiSize, videoElement.videoHeight - y);

            // Create canvas to extract pixel data
            const canvas = document.createElement('canvas');
            canvas.width = videoElement.videoWidth;
            canvas.height = videoElement.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(videoElement, 0, 0);

            // Extract ROI
            const imageData = ctx.getImageData(x, y, width, height);

            // 3. Convert to OpenCV Mat
            const src = cv.matFromImageData(imageData);
            const gray = new cv.Mat();
            cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);

            // 4. Apply Gaussian Blur to reduce noise
            const blurred = new cv.Mat();
            cv.GaussianBlur(gray, blurred, new cv.Size(5, 5), 0);

            // 5. Adaptive threshold to find dark pupil
            const thresh = new cv.Mat();
            cv.threshold(blurred, thresh, 0, 255, cv.THRESH_BINARY_INV + cv.THRESH_OTSU);

            // 6. Find contours
            const contours = new cv.MatVector();
            const hierarchy = new cv.Mat();
            cv.findContours(thresh, contours, hierarchy, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE);

            // 7. Find largest circular contour (pupil)
            let pupilRadiusPx = 0;
            let bestCircularity = 0;

            for (let i = 0; i < contours.size(); i++) {
                const contour = contours.get(i);
                const area = cv.contourArea(contour);
                const perimeter = cv.arcLength(contour, true);

                // Avoid division by zero
                if (perimeter === 0) continue;

                // Circularity check (1.0 = perfect circle)
                const circularity = 4 * Math.PI * area / (perimeter * perimeter);

                // Must be reasonably circular (> 0.6) and within expected size
                const estimatedRadius = Math.sqrt(area / Math.PI);
                const minRadius = radiusPx * 0.1; // At least 10% of iris
                const maxRadius = radiusPx * 0.9; // At most 90% of iris

                if (
                    circularity > 0.6 &&
                    estimatedRadius >= minRadius &&
                    estimatedRadius <= maxRadius &&
                    circularity > bestCircularity
                ) {
                    pupilRadiusPx = estimatedRadius;
                    bestCircularity = circularity;
                }
            }

            // 8. Clean up OpenCV resources
            src.delete();
            gray.delete();
            blurred.delete();
            thresh.delete();
            contours.delete();
            hierarchy.delete();

            // 9. Calculate pupil-to-iris ratio
            if (pupilRadiusPx > 0) {
                const ratio = pupilRadiusPx / radiusPx;

                // Clamp to valid range (0.1 - 0.9)
                const clampedRatio = Math.min(0.9, Math.max(0.1, ratio));

                // Debug logging (throttled to every 60 frames)
                if (this.frameCount % 60 === 0) {
                    console.log(`[PupilDetector] ${eye} eye:`, {
                        pupilRadius: pupilRadiusPx.toFixed(1),
                        irisRadius: radiusPx.toFixed(1),
                        ratio: clampedRatio.toFixed(3),
                        circularity: bestCircularity.toFixed(3)
                    });
                }

                return {
                    ratio: clampedRatio,
                    pupilRadius: pupilRadiusPx,
                    irisRadius: radiusPx
                };
            }

            return null;

        } catch (error) {
            console.error(`[PupilDetector] Error detecting ${eye} pupil:`, error);
            return null;
        }
    }

    /**
     * Calculate iris center from landmarks
     * @param {Array} landmarks - 5 iris landmarks
     * @returns {{x: number, y: number}}
     */
    getIrisCenter(landmarks) {
        let sumX = 0, sumY = 0;
        for (const lm of landmarks) {
            sumX += lm.x;
            sumY += lm.y;
        }
        return { x: sumX / landmarks.length, y: sumY / landmarks.length };
    }

    /**
     * Calculate iris radius from landmarks
     * @param {Array} landmarks - 5 iris landmarks
     * @param {{x: number, y: number}} center - Iris center
     * @returns {number} - Average radius in normalized coordinates
     */
    getIrisRadius(landmarks, center) {
        let sumDist = 0;
        for (const lm of landmarks) {
            const dx = lm.x - center.x;
            const dy = lm.y - center.y;
            sumDist += Math.sqrt(dx * dx + dy * dy);
        }
        return sumDist / landmarks.length;
    }
}
