import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// For subpath hosts (e.g. GitHub Pages), set base to '/sora-coffee/'
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
});
