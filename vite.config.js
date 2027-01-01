import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Root base path for a user site repository named USERNAME.github.io.
  // If deploying to a project repository instead, change to '/REPO_NAME/'.
  base: '/',
});
