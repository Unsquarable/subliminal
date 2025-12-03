import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Simple config: Vite will statically serve files from ./public,
// including ./public/mediapipe (populated by copy-mediapipe.js).
export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
});

