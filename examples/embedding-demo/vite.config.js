import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync } from 'fs'
import { resolve } from 'path'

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
          req.url
        )
        
        if (existsSync(filePath)) {
          // Let Vite handle the file serving
          req.url = `/node_modules/subliminal-eye/dist/mediapipe${req.url}`
        }
        next()
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), serveMediaPipePlugin()],
  server: {
    fs: {
      // Allow serving files from node_modules
      allow: ['..', resolve(__dirname, 'node_modules')],
    },
  },
})

