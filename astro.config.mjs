import { defineConfig } from 'astro/config';

// GitHub Actions supplies these values; local previews stay at /.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
