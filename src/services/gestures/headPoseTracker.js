import { debugLog } from '../../utils/debug';
/**
 * HeadPoseTracker
 * 
 * Extracts 3D head orientation (pitch, yaw, roll) from MediaPipe face landmarks.
 * This provides the foundation for head gesture recognition.
 * 
 * Coordinate System:
 * - Pitch: Up/down rotation (nodding) - negative = looking down, positive = looking up
 * - Yaw: Left/right rotation (shaking) - negative = turned left, positive = turned right  
 * - Roll: Side tilt - negative = tilted left, positive = tilted right
 * 
 * All angles in degrees: -180 to +180
 */

export class HeadPoseTracker {
    constructor() {
        this.previousPose = null;
        this.smoothingFactor = 0.3; // Low-pass filter strength
    }

    /**
     * Extract head pose from MediaPipe face landmarks
     * 
     * @param {Array} faceLandmarks - MediaPipe face landmarks (478 points)
     * @returns {Object} { pitch, yaw, roll, timestamp, velocity }
     */
    extractPose(faceLandmarks) {
        // Check if we have landmarks
        if (!faceLandmarks || !Array.isArray(faceLandmarks)) {
            return null; // Silent return - no need to log every frame
        }

        // We only need a few key landmarks, not all 478
        // During head movement, MediaPipe may return fewer landmarks temporarily
        // Check if we have at least the critical landmarks we need
        if (faceLandmarks.length < 10) {
            // Too few landmarks - likely invalid or partial detection
            return null;
        }

        // Key landmarks for pose estimation
        // MediaPipe Face Mesh landmark indices:
        const noseTip = faceLandmarks[1];        // Nose tip
        const noseBase = faceLandmarks[168];     // Nose base (between eyes)
        const forehead = faceLandmarks[10];      // Forehead center
        const chin = faceLandmarks[152];         // Chin bottom
        const leftEar = faceLandmarks[234];      // Left ear (user's left)
        const rightEar = faceLandmarks[454];     // Right ear (user's right)
        const leftEye = faceLandmarks[33];       // Left eye outer corner
        const rightEye = faceLandmarks[263];     // Right eye outer corner

        // Verify we have the critical landmarks needed for pose calculation
        // During head movement, some landmarks (like ears) might be temporarily unavailable
        // We need at minimum: nose, forehead/chin for pitch, and eyes for roll
        const hasNose = noseTip && noseBase;
        const hasVerticalRef = (forehead || chin); // Need at least one for pitch
        const hasEyes = leftEye && rightEye; // Need both eyes for roll
        
        if (!hasNose || !hasVerticalRef || !hasEyes) {
            // Missing critical landmarks - use previous pose if available for smoothing
            if (this.previousPose) {
                // Return previous pose to maintain continuity during brief landmark loss
                return {
                    ...this.previousPose,
                    timestamp: performance.now()
                };
            }
            // Debug: log what's missing (but not too frequently)
            if (Math.random() < 0.1) { // 10% chance to log
                debugLog('App', '[HeadPoseTracker] Missing landmarks:', {
                    hasNose: !!hasNose,
                    hasVerticalRef: !!hasVerticalRef,
                    hasEyes: !!hasEyes,
                    noseTip: !!noseTip,
                    noseBase: !!noseBase,
                    forehead: !!forehead,
                    chin: !!chin,
                    leftEye: !!leftEye,
                    rightEye: !!rightEye,
                    landmarkCount: faceLandmarks.length
                });
            }
            return null;
        }

        // Calculate pitch (up/down nod)
        const pitch = this.calculatePitch(noseTip, forehead, chin);

        // Calculate yaw (left/right turn)
        const yaw = this.calculateYaw(leftEar, rightEar, noseTip, noseBase);

        // Calculate roll (side tilt)
        const roll = this.calculateRoll(leftEye, rightEye);

        // Create pose object
        const rawPose = {
            pitch,
            yaw,
            roll,
            timestamp: performance.now()
        };

        // Apply smoothing to reduce jitter
        const smoothedPose = this.smoothPose(rawPose);

        // Calculate velocity (degrees per second)
        const velocity = this.calculateVelocity(smoothedPose);

        return {
            ...smoothedPose,
            velocity
        };
    }

    /**
     * Calculate pitch angle (up/down rotation)
     * Uses vertical distance between nose tip and forehead/chin
     */
    calculatePitch(noseTip, forehead, chin) {
        // Calculate vertical positions
        const noseY = noseTip.y;
        const foreheadY = forehead.y;
        const chinY = chin.y;

        // Face length in normalized coordinates
        const faceLength = chinY - foreheadY;

        // Nose position relative to face center
        const faceCenterY = (foreheadY + chinY) / 2;
        const noseOffset = noseY - faceCenterY;

        // Convert to angle (empirically calibrated)
        // When looking down, nose moves up relative to face center
        // When looking up, nose moves down relative to face center
        const pitchAngle = -(noseOffset / faceLength) * 60; // Scale to ~±30 degrees

        return this.clampAngle(pitchAngle);
    }

    /**
     * Calculate yaw angle (left/right rotation)
     * Uses horizontal symmetry of ears/nose, or falls back when ears unavailable
     */
    calculateYaw(leftEar, rightEar, noseTip, noseBase) {
        // Try to use ears if available (more accurate)
        if (leftEar && rightEar) {
            // Ear positions
            const leftEarX = leftEar.x;
            const rightEarX = rightEar.x;
            const earMidpoint = (leftEarX + rightEarX) / 2;

            // Nose position
            const noseX = noseTip.x;

            // Face width
            const faceWidth = Math.abs(rightEarX - leftEarX);
            
            if (faceWidth > 0) {
                // Nose offset from center
                const noseOffset = noseX - earMidpoint;

                // Convert to angle
                // Positive offset = turned right, negative = turned left
                const yawAngle = (noseOffset / faceWidth) * 90; // Scale to ~±45 degrees
                return this.clampAngle(yawAngle);
            }
        }
        
        // Fallback: return neutral yaw when ears unavailable
        // During head movement, ears may be temporarily lost
        // The smoothing will help maintain continuity
        return 0;
    }

    /**
     * Calculate roll angle (side tilt)
     * Uses angle of line between eyes
     */
    calculateRoll(leftEye, rightEye) {
        // Calculate angle of line between eyes
        const deltaX = rightEye.x - leftEye.x;
        const deltaY = rightEye.y - leftEye.y;

        // Angle in degrees
        // Positive = tilted right, negative = tilted left
        const rollAngle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

        return this.clampAngle(rollAngle);
    }

    /**
     * Apply low-pass filter to reduce jitter
     */
    smoothPose(rawPose) {
        if (!this.previousPose) {
            this.previousPose = rawPose;
            return rawPose;
        }

        const alpha = this.smoothingFactor;

        const smoothed = {
            pitch: this.previousPose.pitch + alpha * (rawPose.pitch - this.previousPose.pitch),
            yaw: this.previousPose.yaw + alpha * (rawPose.yaw - this.previousPose.yaw),
            roll: this.previousPose.roll + alpha * (rawPose.roll - this.previousPose.roll),
            timestamp: rawPose.timestamp
        };

        this.previousPose = smoothed;
        return smoothed;
    }

    /**
     * Calculate angular velocity (how fast head is moving)
     */
    calculateVelocity(currentPose) {
        if (!this.previousPose) {
            return { pitch: 0, yaw: 0, roll: 0 };
        }

        const deltaTime = (currentPose.timestamp - this.previousPose.timestamp) / 1000; // Convert to seconds

        if (deltaTime === 0) {
            return { pitch: 0, yaw: 0, roll: 0 };
        }

        return {
            pitch: (currentPose.pitch - this.previousPose.pitch) / deltaTime,
            yaw: (currentPose.yaw - this.previousPose.yaw) / deltaTime,
            roll: (currentPose.roll - this.previousPose.roll) / deltaTime
        };
    }

    /**
     * Clamp angle to -180 to +180 range
     */
    clampAngle(angle) {
        while (angle > 180) angle -= 360;
        while (angle < -180) angle += 360;
        return angle;
    }

    /**
     * Reset tracker state
     */
    reset() {
        this.previousPose = null;
    }
}
