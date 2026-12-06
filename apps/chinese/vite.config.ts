/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Served from https://<host>/chinese/ (GitHub Pages sub-path). Hash routing is used,
// so no server-side fallback is needed.
export default defineConfig({
  base: '/chinese/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@skilldev/core': path.resolve(import.meta.dirname, '../../packages/core/src/index.ts'),
    },
  },
  server: { fs: { allow: ['..'] } },
  test: { environment: 'node', include: ['tests/**/*.test.{ts,tsx}'], setupFiles: ['tests/setup.ts'] },
});
