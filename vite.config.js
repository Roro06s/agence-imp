import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: ['.serveo.net', '.trycloudflare.com', 'glady-atomistic-ismael.ngrok-free.dev'],
    proxy: {
      '/agence-imp': {
        target: 'http://localhost',
        changeOrigin: true,
        secure: false
      }
    }
  },
  build: {
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom', 'react-router-dom'],
          'framer': ['framer-motion'],
        }
      }
    }
  }
})