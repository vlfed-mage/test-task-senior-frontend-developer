import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';
import controlStatements from 'vite-plugin-react-control-statements';
import svgr from 'vite-plugin-svgr';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), controlStatements(), svgr()],
  preview: {
    port: 3000,
  },
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
    },
  },
});
