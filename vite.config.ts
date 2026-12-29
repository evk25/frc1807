import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
  base: process.env.VITE_BASE_PATH ?? (command === 'build' ? '/frc1807/' : '/'),
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
  },
}));
