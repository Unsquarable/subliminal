import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Serve MediaPipe files from node_modules
  server: {
    fs: {
      allow: ['..', resolve(__dirname, 'node_modules')]
    }
  },
  // Copy MediaPipe files to public during build
  publicDir: false, // We'll handle this manually
  build: {
    rollupOptions: {
      // Copy MediaPipe files to dist
      plugins: [
        {
          name: 'copy-mediapipe',
          generateBundle() {
            // This will be handled by a post-build script or manual copy
          }
        }
      ]
    }
  }
})

