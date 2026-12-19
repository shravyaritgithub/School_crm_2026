import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig(({ command }) => ({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    server: {
        host: '127.0.0.1',
        port: 5173,
        strictPort: true,
    },
    resolve: {
        alias:
            command === 'build'
                ? {
                      '/@react-refresh': fileURLToPath(
                          new URL('./resources/js/react-refresh-stub.js', import.meta.url)
                      ),
                  }
                : {},
    },
}));
