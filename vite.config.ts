import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import svgr from 'vite-plugin-svgr';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      svgr(),
    ],
    define: {
      'process.env.API_URL': JSON.stringify(env.API_URL || 'https://api.react-learning.ru'),
      'process.env.NODE_ENV': JSON.stringify(mode),
    },
    build: {
      outDir: 'dist-vite',
    },
    server: {
      port: 3000,
    },
  };
});
