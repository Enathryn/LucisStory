// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: 'https://www.lucisstory.com',

    prefetch: {
        prefetchAll: true,
        defaultStrategy: 'hover'
    },

    compressHTML: true,
    vite: {
        build: {
            minify: true,
            cssMinify: true,
        },
    },
});