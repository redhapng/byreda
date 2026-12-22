import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://byreda.art',
  trailingSlash: 'never',
  // Everything stays in external files so the Content-Security-Policy needs no inline exceptions for scripts.
  build: { format: 'file', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
