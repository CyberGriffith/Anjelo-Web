import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';

export default defineConfig({
  plugins: [
    react(),

    {
      name: 'fix-image-paths',
      enforce: 'pre',

      transform(code, id) {
        if (
          id.includes('/src/') &&
          /\.(tsx?|jsx?)$/.test(id)
        ) {
          return code.replace(
            /\/src\/assets\/images\//g,
            '/Anjelo-Web/src/assets/images/'
          );
        }
      },
    },

    {
      name: 'copy-image-assets',
      apply: 'build',

      closeBundle() {
        const source = path.resolve(
          process.cwd(),
          'src/assets/images'
        );

        const destination = path.resolve(
          process.cwd(),
          'dist/src/assets/images'
        );

        if (fs.existsSync(source)) {
          fs.mkdirSync(destination, {
            recursive: true,
          });

          fs.cpSync(source, destination, {
            recursive: true,
          });

          console.log('Image assets copied successfully.');
        }
      },
    },
  ],

  base: '/Anjelo-Web/',

  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), 'src'),
    },
  },

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
  },

  server: {
    host: '0.0.0.0',
    port: 3000,
  },
});
