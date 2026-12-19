import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // O pacote principal (React, Redux, Router, Radix, Zod) tem ~230 kB com gzip; as páginas já são
    // carregadas sob demanda (lazy). O limite evita um aviso que não indica problema real.
    chunkSizeWarningLimit: 800,
  },
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
})
