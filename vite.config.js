import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 让产物使用相对路径，GitHub Pages 子路径（/用户名/仓库名/）和自定义域名根路径都能直接工作
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: true, port: 5173 },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
})
