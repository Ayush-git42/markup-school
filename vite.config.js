import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'canvas-confetti'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore'],
          motion: ['framer-motion'],
          genai: ['@google/genai'],
          icons: ['lucide-react'],
          'data-html5': [
            './src/data/tracks/html5Chapters1to3.js',
            './src/data/tracks/html5Chapters4to6.js',
          ],
          'data-css3': [
            './src/data/tracks/css3Chapters1to3.js',
            './src/data/tracks/css3Chapters4to6.js',
          ],
          'data-curriculum': ['./src/data/curriculum.js'],
        },
      },
    },
  },
});
