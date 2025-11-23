import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/chat-proxy': {
        target: 'https://n8n.srv928870.hstgr.cloud',
        changeOrigin: true,
        secure: true,
        rewrite: (path) =>
          path.replace(
            /^\/chat-proxy/,
            '/webhook/5e442826-4547-4647-8d24-1641210f2a8e/chat',
          ),
      },
    },
  },
})
