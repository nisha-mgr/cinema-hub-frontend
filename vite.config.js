import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const backendTarget = 'http://127.0.0.1:8000'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    proxy: {
      // The React app calls /api/... and Vite forwards it to Django.
      '/api': {
        target: backendTarget,
        changeOrigin: true,
      },
    },
  },
})
