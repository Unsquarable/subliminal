/**
 * CircularBuffer
 * 
 * Fixed-size circular buffer for storing head pose history.
 * Used for temporal pattern analysis in gesture detection.
 */

export class CircularBuffer {
    constructor(maxSize = 60) {
        this.maxSize = maxSize; // Default: 60 frames = 2 seconds at 30fps
        this.data = [];
        this.head = 0;
    }

    /**
     * Add new pose to buffer
     */
    add(pose) {
        if (this.data.length < this.maxSize) {
            this.data.push(pose);
        } else {
            // Overwrite oldest
            this.data[this.head] = pose;
            this.head = (this.head + 1) % this.maxSize;
        }
    }

    /**
     * Get all data in chronological order
     */
    getAll() {
        if (this.data.length < this.maxSize) {
            return [...this.data];
        }

        // Reorder from head to tail
        return [
            ...this.data.slice(this.head),
            ...this.data.slice(0, this.head)
        ];
    }

    /**
     * Get last N frames
     */
    getLast(count) {
        const all = this.getAll();
        return all.slice(-count);
    }

    /**
     * Get frames within a time window (ms)
     */
    getWindow(durationMs) {
        const all = this.getAll();
        if (all.length === 0) return [];

        const now = all[all.length - 1].timestamp;
        const threshold = now - durationMs;

        return all.filter(pose => pose.timestamp >= threshold);
    }

    /**
     * Get buffer size
     */
    size() {
        return this.data.length;
    }

    /**
     * Clear buffer
     */
    clear() {
        this.data = [];
        this.head = 0;
    }
}
