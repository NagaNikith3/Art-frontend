import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/art-frontend/',  // important! tells Vite to prefix assets with /art-frontend/
  build: {
    outDir: 'dist',         // default output folder
  },
});
