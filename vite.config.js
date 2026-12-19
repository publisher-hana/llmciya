import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/llmciya/', // GitHub Pages 주소(https://publisher-hana.github.io/llmciya/)의 하위 경로
})
