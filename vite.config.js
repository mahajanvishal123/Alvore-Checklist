import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
    base: './', // ✅ relative paths for Electron,
  server: {
    // host: true 
    // you can also specify a port, e.g. port: 3000
  },
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        format: 'esm'
      }
    }
  }
})
