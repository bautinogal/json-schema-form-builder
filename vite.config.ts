import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/json-schema-form-builder/',
  build: {
    outDir: 'dist'
  }
})