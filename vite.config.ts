import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // 关键配置：处理 @mediapipe/tasks-vision
  optimizeDeps: {
    exclude: ['@mediapipe/tasks-vision']
  },
  ssr: {
    noExternal: ['@mediapipe/tasks-vision']
  }
})