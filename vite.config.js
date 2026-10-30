import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'favicon-handler',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = req.url ? req.url.split('?')[0] : ''
          if (url === '/favicon.ico' || url === '/favicon.png') {
            const logoPath = path.resolve('public/logo.jpg')
            if (fs.existsSync(logoPath)) {
              const img = fs.readFileSync(logoPath)
              res.writeHead(200, {
                'Content-Type': 'image/jpeg',
                'Content-Length': img.length,
                'Cache-Control': 'public, max-age=86400'
              })
              return res.end(img)
            }
          }
          next()
        })
      }
    }
  ],
  server: {
    port: 3000,
    host: true,
    open: false
  }
})
