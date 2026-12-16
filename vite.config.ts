import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';

export default defineConfig({
  plugins: [solidPlugin()],
  // Relative paths, so the built site works in any folder (on GitHub Pages it's /organic-connections-jury/).
  // That's also why the slides write image paths without a leading slash: "slides/01/branches.svg".
  base: './',
  server: {
    port: 4030,
    strictPort: true,
  },
  build: {
    target: 'esnext',
  },
});
