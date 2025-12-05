import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,        // جرب أي رقم port مفتوح
    open: true,        // يفتح المتصفح تلقائيًا
    hmr: {
      overlay: false,  // يمنع الـ error overlay اللي ممكن يعلق
    },
  },
})
