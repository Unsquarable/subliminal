import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, existsSync } from 'fs'
import { join, resolve } from 'path'

// Plugin to ensure MediaPipe files are available
const ensureMediaPipePlugin = () => {
  return {
    name: 'ensure-mediapipe',
    configureServer(server) {
      // Ensure files are copied before dev server starts
      const sourceDir = resolve(__dirname, 'node_modules/subliminal-eye/dist/mediapipe')
      const destDir = resolve(__dirname, 'public/mediapipe')
      
      if (existsSync(sourceDir) && !existsSync(join(destDir, 'wasm'))) {
        console.log('📦 Copying MediaPipe files to public folder...')
        const { cpSync } = require('fs')
        if (!existsSync(destDir)) {
          mkdirSync(destDir, { recursive: true })
        }
        cpSync(sourceDir, destDir, { recursive: true })
        console.log('✓ MediaPipe files ready')
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), ensureMediaPipePlugin()],
  // Ensure public directory is served correctly
  publicDir: 'public',
})

