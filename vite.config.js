import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    watch: {
      ignored: [
        path.resolve(__dirname, 'Videos'),
        path.resolve(__dirname, 'assets'),
        path.resolve(__dirname, 'showreel'),
        path.resolve(__dirname, 'showreel-nexus'),
        path.resolve(__dirname, 'Vibhav_Showreel_AfterEffects'),
      ],
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'static',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['gsap'],
        },
      },
    },
  },
});
