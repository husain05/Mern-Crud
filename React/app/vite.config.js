// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })
// frontend/vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/items': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      // Agar future mein aur APIs add karo toh
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})