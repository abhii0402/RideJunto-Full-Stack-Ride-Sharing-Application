import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Capacitor loads the app from a local WebView, so absolute /asset paths break.
  base: './',
  server: { host: true },
})
