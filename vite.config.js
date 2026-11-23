import { resolve, join } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, existsSync } from 'fs'
import { getBuildVersionDefines, oracleParamsDevPlugin } from './vite.oracleParamsPlugin.js'

// Plugin to copy MediaPipe files from @mediapipe/tasks-vision to dist after build
const copyMediaPipePlugin = () => {
  return {
    name: 'copy-mediapipe',
    closeBundle() {
      // Copy WASM files from @mediapipe/tasks-vision package
      const srcWasmDir = join(__dirname, 'node_modules/@mediapipe/tasks-vision/wasm')
      const destWasmDir = join(__dirname, 'dist/mediapipe/wasm')
      
      // Copy model files from public (or we could also get from node_modules if available)
      const srcModelDir = join(__dirname, 'public/mediapipe/models')
      const destModelDir = join(__dirname, 'dist/mediapipe/models')
      
      // Copy WASM files
      if (existsSync(srcWasmDir)) {
        if (!existsSync(destWasmDir)) {
          mkdirSync(destWasmDir, { recursive: true })
        }
        
        const wasmFiles = [
          'vision_wasm_internal.js',
          'vision_wasm_internal.wasm',
          'vision_wasm_nosimd_internal.js',
          'vision_wasm_nosimd_internal.wasm'
        ]
        
        wasmFiles.forEach(file => {
          const src = join(srcWasmDir, file)
          const dest = join(destWasmDir, file)
          if (existsSync(src)) {
            copyFileSync(src, dest)
          }
        })
        
        console.log('✓ Copied MediaPipe WASM files to dist/mediapipe/wasm')
      } else {
        console.warn('⚠ @mediapipe/tasks-vision/wasm not found. Make sure to run npm install first.')
      }
      
      // Copy model files
      if (existsSync(srcModelDir)) {
        if (!existsSync(destModelDir)) {
          mkdirSync(destModelDir, { recursive: true })
        }
        
        const modelFiles = ['face_landmarker.task']
        
        modelFiles.forEach(file => {
          const src = join(srcModelDir, file)
          const dest = join(destModelDir, file)
          if (existsSync(src)) {
            copyFileSync(src, dest)
          }
        })
        
        console.log('✓ Copied MediaPipe model files to dist/mediapipe/models')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), copyMediaPipePlugin(), oracleParamsDevPlugin(__dirname)],
  define: getBuildVersionDefines(__dirname),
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
