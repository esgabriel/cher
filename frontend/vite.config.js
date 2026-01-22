import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],

    // 👇 IMPORTANTE: le dice a Vite dónde están los .env
    envDir: path.resolve(__dirname, '..'),

    server: {
      host: true,
      allowedHosts: [
        'datashare.quaxarpruebas.com',
        'api-datashare.quaxarpruebas.com',
      ],
    },

    // opcional pero útil para debug
    define: {
      __APP_ENV__: JSON.stringify(mode),
    },
  }
})
