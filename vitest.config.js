import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@use "variables" as *; @use "mixins" as *;',
        loadPaths: [fileURLToPath(new URL('./src/styles', import.meta.url))],
        includePaths: [fileURLToPath(new URL('./src/styles', import.meta.url))],
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
