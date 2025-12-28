import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      include: /\.(jsx|tsx|ts)$/,
    })
  ],
  server: {
    port: 5174
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
    alias: {
      'babel-catalogue': path.resolve(__dirname, 'node_modules/babel-catalogue'),
    },
  },
  optimizeDeps: {
    exclude: ['babel-catalogue'], // Exclude from optimization since it's not a proper package
  }
});

