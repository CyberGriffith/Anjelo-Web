
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    // GitHub Pages repository deployment path
    base: '/Anjelo-Web/',

    plugins: [
      react(),
      tailwindcss(),

      // Copy unbundled assets into dist so they remain accessible
      // in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',

        closeBundle(): void {
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');

          if (
            fs.existsSync(distDir) &&
            fs.existsSync(srcAssets)
          ) {
            fs.cpSync(srcAssets, distAssets, {
              recursive: true,
              force: true,
            });
          }
        },
      },
    ],

    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },

    server: {
      // Preserve Google AI Studio HMR configuration
      hmr: process.env.DISABLE_HMR !== 'true',

      // Disable file watching when editing in AI Studio
      watch:
        process.env.DISABLE_HMR === 'true'
          ? null
          : {},
    },
  };
});
