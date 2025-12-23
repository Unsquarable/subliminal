import { cpSync, existsSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Copy MediaPipe files from subliminal-eye
const mediapipeSrc = join(__dirname, 'node_modules/subliminal-eye/dist/mediapipe');
const mediapipeDest = join(__dirname, 'public/mediapipe');

if (existsSync(mediapipeSrc)) {
  if (!existsSync(mediapipeDest)) {
    mkdirSync(mediapipeDest, { recursive: true });
  }
  cpSync(mediapipeSrc, mediapipeDest, { recursive: true });
  console.log('✓ Copied MediaPipe files to public/mediapipe');
} else {
  console.warn('⚠ MediaPipe source not found at:', mediapipeSrc);
}

