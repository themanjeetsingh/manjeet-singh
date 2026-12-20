import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// Free GitHub Pages address. Asli domain aane par site/base badlo.
export default defineConfig({ site: 'https://themanjeetsingh.github.io', base: '/manjeet-singh', integrations: [sitemap()] });
