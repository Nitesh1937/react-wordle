// Vite runs the local development server and bundles the app for production.
// This setup enables JSX and React Fast Refresh while editing.

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
