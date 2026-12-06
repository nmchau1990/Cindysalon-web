import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './' = chạy được ở mọi địa chỉ; bản build đặt thẳng vào /piano của website (GitHub Pages → cindysalon.at/piano)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: { outDir: '../../piano', emptyOutDir: true },
  test: { environment: 'node' },
} as any)
