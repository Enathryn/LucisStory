// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: 'https://lucisstory.com',
    base: '/my-repo',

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