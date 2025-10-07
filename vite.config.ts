import { defineConfig } from 'vite';

export default defineConfig({
    assetsInclude: ['**/*.atlas', '**/*.txt', '**/*.png'],
    root: '.',
    server: {
        port: 5173
    },
    build: {
        outDir: 'dist'
    }
});