import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    server: { port: 5173, open: true },
    build: {
        // The `three` chunk (three.js core + drei) is ~1 MB and irreducible, but it is loaded
        // ONLY via the lazy Background → Stage dynamic import — it is never in the initial
        // payload. Raise the warning ceiling to acknowledge this intentional async vendor chunk.
        chunkSizeWarningLimit: 1100,
        rollupOptions: {
            output: {
                // Split heavy libs into their own chunks for caching + to keep the initial
                // bundle small. `three`/drei stay async (reached only through the lazy Stage import).
                manualChunks: function (id) {
                    if (!id.includes('node_modules'))
                        return;
                    if (id.includes('/gsap/'))
                        return 'gsap';
                    if (id.includes('/three/') ||
                        id.includes('/three-stdlib/') ||
                        id.includes('/@react-three/') ||
                        id.includes('/troika') ||
                        id.includes('/meshoptimizer/') ||
                        id.includes('/detect-gpu/') ||
                        id.includes('/suspend-react/') ||
                        id.includes('/its-fine/') ||
                        id.includes('/zustand/')) {
                        return 'three';
                    }
                    if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) {
                        return 'react';
                    }
                },
            },
        },
    },
});
