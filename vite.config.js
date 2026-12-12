import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  build: { chunkSizeWarningLimit: 4000, target: 'es2020' },
  server: { host: true }
});
