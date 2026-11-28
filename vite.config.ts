import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      'website-bot/styles.css': path.resolve(__dirname, 'src/lib/website-bot/styles.css'),
      'website-bot': path.resolve(__dirname, 'src/lib/website-bot/index.ts'),
    },
  },
  server: {
    watch: {
      usePolling: true,
      interval: 1000,
    },
  },
})
