import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 👇 Ajusta la base para que GitHub Pages sirva tu sitio desde /Ludor-site/
export default defineConfig({
  plugins: [react()],
  base: '/Ludor-site/',
})
