import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // /api로 시작하는 요청을 프록시
      '/api': {
        target: 'http://localhost:8095',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
