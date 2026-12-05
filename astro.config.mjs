// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://lucisstory.com',
    integrations: [sitemap()],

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