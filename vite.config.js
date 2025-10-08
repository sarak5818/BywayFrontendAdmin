import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],

  base: "/BywayFrontendAdmin",

  server: {
    port: 3001,
    host: true,
    strictPort: true,
  }
})