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
        configure: (proxy) => {
          // Django redirects to paths like /customer/dashboard/.
          // Keep the browser inside the /django proxy instead of your React app.
          proxy.on('proxyRes', (res) => {
            const loc = res.headers.location
            if (loc && loc.startsWith('/')) res.headers.location = '/django' + loc
          })
        },
      },
    },
  },
})