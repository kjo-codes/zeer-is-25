import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Pages a *project* site is served from /<repo-name>/, so assets need
// that prefix. The deploy workflow sets VITE_BASE automatically. Locally it
// stays "/" so `npm run dev` just works.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
