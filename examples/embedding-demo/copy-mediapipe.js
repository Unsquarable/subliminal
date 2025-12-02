import { cpSync, existsSync, mkdirSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const sourceDir = resolve(__dirname, 'node_modules/subliminal-eye/dist/mediapipe')
const destDir = resolve(__dirname, 'public/mediapipe')

if (existsSync(sourceDir)) {
  if (!existsSync(destDir)) {
    mkdirSync(destDir, { recursive: true })
  }
  cpSync(sourceDir, destDir, { recursive: true })
  console.log('✓ Copied MediaPipe files to public/mediapipe')
} else {
  console.warn('⚠ MediaPipe files not found. Run npm install first.')
}

