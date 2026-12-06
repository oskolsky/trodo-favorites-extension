import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        tsconfigPaths: true,
    },
    build: {
        rollupOptions: {
            input: {
                popup: 'index.html',
                'how-it-works': 'pages/how-it-works.html',
                'privacy-policy': 'pages/privacy-policy.html',
                content: 'src/content/content-script.ts',
            },
            output: {
                // The manifest references these entries by fixed names.
                entryFileNames: '[name].js',
            },
        },
    },
})
