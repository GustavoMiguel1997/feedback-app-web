import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    svgr({
      svgrOptions: {
        exportType: 'default',
        ref: true,
        svgo: false,
        titleProp: true,
      },
      include: '**/*.svg',
    }),
  ],

  server: {
    port: 3000,
  },

  build: {
    rollupOptions: {
      output: {
        // Split heavy vendors into their own cacheable chunks so the initial
        // route payload stays small.
        manualChunks(id) {
          if (id.includes('@firebase/firestore') || id.includes('firebase/firestore')) {
            return 'firebase-firestore';
          }
          if (id.includes('@firebase/auth') || id.includes('firebase/auth')) {
            return 'firebase-auth';
          }
          if (id.includes('firebase') || id.includes('@firebase')) {
            return 'firebase-core';
          }
          if (id.includes('node_modules/@ant-design/icons')) {
            return 'antd-icons';
          }
          if (
            id.includes('node_modules/rc-') ||
            id.includes('node_modules/@rc-component')
          ) {
            return 'rc-components';
          }
          if (
            id.includes('node_modules/antd') ||
            id.includes('node_modules/@ant-design')
          ) {
            return 'antd';
          }
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
});
