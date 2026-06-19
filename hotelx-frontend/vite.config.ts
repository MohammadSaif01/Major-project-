import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 🌟 PERFORMANCE & HMR HACK: Terminal update issues fix karne ke liye
  server: {
    watch: {
      usePolling: true, // Vite ko modification times actively check karne par majboor karta hai
    },
    // Optional par useful if there are network resolution issues:
    // host: true, 
    // port: 5173, 
  },
})