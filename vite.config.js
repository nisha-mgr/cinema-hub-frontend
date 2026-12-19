
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const djangoTarget = 'http://127.0.0.1:8000'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    proxy: {
      '/django': {
        target: djangoTarget,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/django/, ''),
        headers: {
          origin: djangoTarget,
        },
      },
    },
  },
})
