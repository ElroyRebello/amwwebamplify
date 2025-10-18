import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['@apollo/client', '@apollo/client/core', 'graphql', 'aws-amplify', '@aws-amplify/ui-react']
  },
  define: {
    global: 'globalThis',
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          mui: ['@mui/material', '@mui/icons-material'],
          aws: ['aws-amplify', '@aws-amplify/ui-react'],
          apollo: ['@apollo/client', 'graphql'],
        }
      }
    },
    chunkSizeWarningLimit: 600
  }
})
