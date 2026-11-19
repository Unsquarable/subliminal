import { WebWorkerMLCEngineHandler } from '@mlc-ai/web-llm';

// Dedicated Web Worker for WebLLM inference so MediaPipe & SVG eye animations stay at 60fps
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = (msg) => {
    handler.onmessage(msg);
};
