import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// Free GitHub Pages address. Update site/base when a custom domain is added.
export default defineConfig({ site: 'https://themanjeetsingh.github.io', base: '/manjeet-singh', integrations: [sitemap()] });
