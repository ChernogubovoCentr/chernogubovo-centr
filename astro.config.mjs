import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xn--90acbhd8bedcbpjzh3cf.xn--p1ai',
  trailingSlash: 'always',
  integrations: [sitemap()]
});