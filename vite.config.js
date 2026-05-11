import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/analyze': 'http://localhost:8000',
      '/status': 'http://localhost:8000',
      '/video': 'http://localhost:8000',
      '/stream': 'http://localhost:8000',
    },
  },
})
