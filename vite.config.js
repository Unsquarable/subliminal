import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, existsSync } from 'fs'
import { cpSync } from 'fs'

// Plugin to copy MediaPipe files to dist after build
const copyMediaPipePlugin = () => {
  return {
    name: 'copy-mediapipe',
    closeBundle() {
      const srcDir = resolve(__dirname, 'public/mediapipe')
      const destDir = resolve(__dirname, 'dist/mediapipe')
      
      if (existsSync(srcDir)) {
        if (!existsSync(destDir)) {
          mkdirSync(destDir, { recursive: true })
        }
        cpSync(srcDir, destDir, { recursive: true })
        console.log('✓ Copied MediaPipe files to dist/mediapipe')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), copyMediaPipePlugin()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'Subliminal',
      fileName: 'subliminal',
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})
