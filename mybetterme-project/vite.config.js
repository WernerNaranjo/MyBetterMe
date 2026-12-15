import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './test/setup.js',
    coverage: {
      reporter: ['text', 'lcov'],
      exclude: [
        // Archivos de configuración
        'src/main.jsx',
        'src/App.jsx',
        'tailwind.config.js',
        'postcss.config.js',
        'vite.config.js',
        'babel.config.js',
        'eslint.config.js',

        // generados por cobertura
        'test/coverage/**',

        // no deben testearse
        '**/*.d.ts',     
        '**/mocks/**',     
        '**/__tests__/**', 
      ],
    },
  },
});
