import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
const apiProxy = {
  '/api': {
    target: 'http://127.0.0.1:5000',
    changeOrigin: true,
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    // Avoid 403 "Blocked request. This host is not allowed" when using LAN IP,
    // custom hosts, tunnels, or tools that rewrite the Host header.
    allowedHosts: true,
    proxy: apiProxy,
  },
  preview: {
    // `vite preview` does not inherit `server` options — proxy /api here too.
    allowedHosts: true,
    proxy: apiProxy,
  },
})
