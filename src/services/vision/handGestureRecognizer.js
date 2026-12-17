import { FilesetResolver, GestureRecognizer } from '@mediapipe/tasks-vision';
import { debugLog, debugWarn, debugError } from '../../utils/debug';

const DEFAULT_CDN_MODEL_URL =
    'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task';

let gestureRecognizer = null;
let initPromise = null;
let mediaPipeBasePath = null;

function resolveHandMediaPipeBasePath() {
    if (mediaPipeBasePath) return mediaPipeBasePath.replace(/\/+$/, '');
    const viteBase = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL)
        ? import.meta.env.BASE_URL
        : '/';
    if (viteBase && viteBase !== './') {
        const cleanBase = viteBase.endsWith('/') ? viteBase : `${viteBase}/`;
        return `${cleanBase}mediapipe`;
    }
    return '/mediapipe';
}

export const setHandMediaPipeBasePath = (basePath) => {
    mediaPipeBasePath = basePath;
};

/**
 * Fetch a binary `.task` model with streaming progress and SPA-fallback rejection
 * (Vite dev server returns HTTP 200 text/html for missing paths).
 */
async function fetchModelBufferWithProgress(url, onProgress, timeoutMs = 25000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (contentType.includes('text/html')) {
            throw new Error('Received HTML fallback instead of binary .task model');
        }

        const totalBytes = Number(res.headers.get('content-length')) || 0;
        if (!res.body || typeof res.body.getReader !== 'function') {
            const buf = new Uint8Array(await res.arrayBuffer());
            if (buf.byteLength < 100000) {
                throw new Error('Model file unexpectedly small');
            }
            onProgress?.({
                stage: 'downloading',
                progress: 1,
                loadedMB: Number((buf.byteLength / 1048576).toFixed(1)),
                totalMB: Number((buf.byteLength / 1048576).toFixed(1)),
                text: 'Downloaded hand gesture model'
            });
            return buf;
        }

        const reader = res.body.getReader();
        const chunks = [];
        let receivedBytes = 0;

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
                chunks.push(value);
                receivedBytes += value.byteLength;
                const loadedMB = Number((receivedBytes / 1048576).toFixed(1));
                const totalMB = totalBytes > 0 ? Number((totalBytes / 1048576).toFixed(1)) : 8.4;
                const progress = totalBytes > 0
                    ? Math.min(0.99, receivedBytes / totalBytes)
                    : Math.min(0.95, receivedBytes / (8.4 * 1048576));
                onProgress?.({
                    stage: 'downloading',
                    progress,
                    loadedMB,
                    totalMB,
                    text: `Downloading hand model... ${loadedMB} / ${totalMB} MB`
                });
            }
        }

        const combined = new Uint8Array(receivedBytes);
        let offset = 0;
        for (const chunk of chunks) {
            combined.set(chunk, offset);
            offset += chunk.byteLength;
        }

        if (combined.byteLength < 100000) {
            throw new Error('Model file unexpectedly small');
        }

        return combined;
    } finally {
        clearTimeout(timer);
    }
}

async function downloadGestureModelBytes(onProgress) {
    const localUrl = `${resolveHandMediaPipeBasePath()}/models/gesture_recognizer.task`;
    try {
        onProgress?.({ stage: 'downloading', progress: 0.05, text: 'Checking local hand gesture model...' });
        return await fetchModelBufferWithProgress(localUrl, onProgress, 6000);
    } catch {
        onProgress?.({ stage: 'downloading', progress: 0.08, text: 'Downloading hand model from MediaPipe CDN...' });
        return await fetchModelBufferWithProgress(DEFAULT_CDN_MODEL_URL, onProgress, 30000);
    }
}

/**
 * Lazy-initialize MediaPipe GestureRecognizer (1 hand, VIDEO mode) with live progress updates.
 */
export const createHandGestureRecognizer = async ({ numHands = 1, onProgress = () => {} } = {}) => {
    if (gestureRecognizer) {
        onProgress({ stage: 'ready', progress: 1, text: 'Hand gesture model ready' });
        return gestureRecognizer;
    }
    if (initPromise) return initPromise;

    initPromise = (async () => {
        const wasmPath = `${resolveHandMediaPipeBasePath()}/wasm`;
        const modelBytes = await downloadGestureModelBytes(onProgress);

        onProgress({ stage: 'initializing', progress: 0.92, text: 'Initializing MediaPipe Vision WASM...' });
        const filesetResolver = await FilesetResolver.forVisionTasks(wasmPath);

        const buildOptions = (delegate, bytes) => ({
            baseOptions: { modelAssetBuffer: bytes, delegate },
            runningMode: 'VIDEO',
            numHands,
            minHandDetectionConfidence: 0.5,
            minHandPresenceConfidence: 0.5,
            minTrackingConfidence: 0.5
        });

        try {
            onProgress({ stage: 'initializing', progress: 0.96, text: 'Compiling hand recognizer (GPU)...' });
            // Pass a copy so CPU fallback still has an undetached buffer if WASM transfers it
            gestureRecognizer = await GestureRecognizer.createFromOptions(
                filesetResolver,
                buildOptions('GPU', modelBytes.slice())
            );
            debugLog('HandGestureRecognizer', 'Initialized on GPU');
            onProgress({ stage: 'ready', progress: 1, text: 'Hand gesture recognizer ready (GPU)' });
            return gestureRecognizer;
        } catch (gpuErr) {
            debugWarn('HandGestureRecognizer', 'GPU delegate failed, falling back to CPU:', gpuErr);
            try {
                onProgress({ stage: 'initializing', progress: 0.97, text: 'Falling back to CPU delegate...' });
                gestureRecognizer = await GestureRecognizer.createFromOptions(
                    filesetResolver,
                    buildOptions('CPU', modelBytes)
                );
                debugLog('HandGestureRecognizer', 'Initialized on CPU');
                onProgress({ stage: 'ready', progress: 1, text: 'Hand gesture recognizer ready (CPU)' });
                return gestureRecognizer;
            } catch (cpuErr) {
                debugError('HandGestureRecognizer', 'Failed to initialize:', cpuErr);
                throw cpuErr;
            }
        }
    })();

    try {
        return await initPromise;
    } finally {
        initPromise = null;
    }
};

export const getHandGestureRecognizer = () => gestureRecognizer;

/**
 * Run a single throttled hand gesture inference pass and measure compute latency.
 * @param {HTMLVideoElement} videoElement
 * @param {number} timestampMs
 * @returns {{ result: Object | null, durationMs: number }}
 */
export const detectHandGestures = (videoElement, timestampMs) => {
    if (!gestureRecognizer || !videoElement || videoElement.readyState < 2) {
        return { result: null, durationMs: 0 };
    }
    const t0 = performance.now();
    try {
        const result = gestureRecognizer.recognizeForVideo(videoElement, timestampMs);
        const durationMs = performance.now() - t0;
        return { result, durationMs };
    } catch (err) {
        debugWarn('HandGestureRecognizer', 'Frame recognition error:', err);
        return { result: null, durationMs: performance.now() - t0 };
    }
};

export const closeHandGestureRecognizer = () => {
    if (gestureRecognizer) {
        try {
            gestureRecognizer.close();
        } catch {
            // ignore
        }
        gestureRecognizer = null;
    }
};
