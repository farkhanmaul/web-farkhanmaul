import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://farkhanmaul.id',
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'never',
  },
  integrations: [sitemap()],
});
