/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Served from https://<host>/korean/ (GitHub Pages sub-path). Hash routing is used,
// so no server-side fallback is needed.
export default defineConfig({
  base: '/korean/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@skilldev/core': path.resolve(import.meta.dirname, '../../packages/core/src/index.ts'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // The lesson text is large; split it by lesson number so no single chunk passes the per-chunk budget.
        manualChunks(id) {
          const m = /src\/data\/lessons\/l(\d\d)\.ts$/.exec(id);
          if (!m) return undefined;
          const n = Number(m[1]);
          return n <= 20 ? 'lessons-a' : n <= 40 ? 'lessons-b' : 'lessons-c';
        },
      },
    },
  },
  server: { fs: { allow: ['..'] } },
  test: { environment: 'node', include: ['tests/**/*.test.{ts,tsx}'], setupFiles: ['tests/setup.ts'] },
});
