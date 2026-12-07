import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths relative, so it works under any GitHub Pages repo path.
export default defineConfig({base: './', plugins: [react()], build: {chunkSizeWarningLimit: 800}});
