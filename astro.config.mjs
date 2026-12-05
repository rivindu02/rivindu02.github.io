// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rivindu02.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  redirects: {
    '/cv': '/cv/Rivindu_Kumarage_CV.pdf',
  },
  build: { format: 'directory' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
