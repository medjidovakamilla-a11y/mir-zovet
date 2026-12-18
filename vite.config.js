import { defineConfig } from 'vite';

// base './' lets the same build work on GitHub Pages (sub-folder) and itch.io.
export default defineConfig({
  base: './',
  build: { chunkSizeWarningLimit: 2000 },
});
