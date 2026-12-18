import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/mohammed/',
  css: {
    postcss: { plugins: [] },
  },
  plugins: [react()],
});
