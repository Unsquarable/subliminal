import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, existsSync, statSync } from 'fs'
import { resolve, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// Plugin to serve MediaPipe files directly from node_modules
const serveMediaPipePlugin = () => {
  return {
    name: 'serve-mediapipe',
    configureServer(server) {
      // Serve MediaPipe files from node_modules
      server.middlewares.use('/mediapipe', (req, res, next) => {
        const filePath = resolve(
          __dirname,
          'node_modules/subliminal-eye/dist/mediapipe',
          req.url.replace(/^\//, '')
        )
        
        if (existsSync(filePath) && statSync(filePath).isFile()) {
          const content = readFileSync(filePath)
          const ext = filePath.split('.').pop()
          const mimeTypes = {
            'js': 'application/javascript',
            'wasm': 'application/wasm',
            'task': 'application/octet-stream'
          }
          
          res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream')
          res.setHeader('Content-Length', content.length)
          res.end(content)
        } else {
          next()
        }
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), serveMediaPipePlugin()],
})

