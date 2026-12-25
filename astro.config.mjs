import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kikta.org',
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
