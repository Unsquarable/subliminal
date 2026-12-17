import { resolve, join } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, existsSync } from 'fs'
import { getBuildVersionDefines, oracleParamsDevPlugin } from './vite.oracleParamsPlugin.js'

// Plugin to copy MediaPipe files into the app build output
const copyMediaPipePlugin = () => {
    return {
        name: 'copy-mediapipe-app',
        closeBundle() {
            const srcWasmDir = join(__dirname, 'node_modules/@mediapipe/tasks-vision/wasm')
            const destWasmDir = join(__dirname, 'dist-app/mediapipe/wasm')
            const srcModelDir = join(__dirname, 'public/mediapipe/models')
            const destModelDir = join(__dirname, 'dist-app/mediapipe/models')

            if (existsSync(srcWasmDir)) {
                if (!existsSync(destWasmDir)) mkdirSync(destWasmDir, { recursive: true })
                const wasmFiles = [
                    'vision_wasm_internal.js',
                    'vision_wasm_internal.wasm',
                    'vision_wasm_nosimd_internal.js',
                    'vision_wasm_nosimd_internal.wasm'
                ]
                wasmFiles.forEach(file => {
                    const src = join(srcWasmDir, file)
                    const dest = join(destWasmDir, file)
                    if (existsSync(src)) copyFileSync(src, dest)
                })
                console.log('✓ Copied MediaPipe WASM files to dist-app/mediapipe/wasm')
            }

            if (existsSync(srcModelDir)) {
                if (!existsSync(destModelDir)) mkdirSync(destModelDir, { recursive: true })
                const modelFiles = ['face_landmarker.task']
                modelFiles.forEach(file => {
                    const src = join(srcModelDir, file)
                    const dest = join(destModelDir, file)
                    if (existsSync(src)) copyFileSync(src, dest)
                })
                console.log('✓ Copied MediaPipe model files to dist-app/mediapipe/models')
            }
        },
    }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
    // Production app build targets https://www.eyejoy.com/subliminal/ so subfolder routes
    // (/subliminal/mirror/, /subliminal/oracle/, /subliminal/episodes/, /subliminal/studio/)
    // always resolve /subliminal/assets/ and /subliminal/mediapipe/ cleanly on Apache/Aruba.
    base: command === 'build' ? (process.env.VITE_APP_BASE || '/subliminal/') : '/',
    plugins: [react(), copyMediaPipePlugin(), oracleParamsDevPlugin(__dirname)],
    define: getBuildVersionDefines(__dirname),
    build: {
        // App build (not library): outputs a full HTML application to dist-app/
        outDir: 'dist-app',
        // The MediaPipe WASM files are large binaries served as static assets.
        // Setting a high chunkSizeWarningLimit avoids noisy warnings.
        chunkSizeWarningLimit: 2000,
    },
    // Allow the app to find MediaPipe assets from /mediapipe/ at runtime
    // (The files are copied to dist-app/mediapipe/ by the plugin above)
    publicDir: 'public',
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/test/setup.js',
    },
}))
