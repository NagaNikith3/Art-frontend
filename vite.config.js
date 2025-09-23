// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // if using React

export default defineConfig({
  plugins: [react()],
  base: '/art-frontend/'  // <<--- THIS IS CRUCIAL
})
