import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: "/a-frisson-of-discovery/",
  plugins: [react()],
  server: {
    watch: {
      usePolling: true,
    }
  }
})
