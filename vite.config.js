import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Single-page React app. Vercel auto-detects Vite (build → `dist`).
export default defineConfig({
  plugins: [react()],
});
