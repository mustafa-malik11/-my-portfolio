
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/-my-portfolio/',

  build: {
    rollupOptions: {
      output: {

        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@react-three')) {
              return 'react-three-vendor';
            }

            if (id.includes('/three/')) {
              return 'three-core';
            }

            if (id.includes('framer-motion')) {
              return 'motion-vendor';
            }
          }
        }

      },
    },
  },
});
