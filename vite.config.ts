import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 4000, strictPort: true },
  test: {
    environment: 'jsdom',
    setupFiles: './src/testes/configuracao.ts',
  },
})
