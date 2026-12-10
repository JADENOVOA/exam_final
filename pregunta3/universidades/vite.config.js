import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api-universidades': {
        target: 'http://universities.hipolabs.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api-universidades/, '/search'),
      },
    },
  },
})
