import socialPreviews from './scripts/social-previews.mjs';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://creatorlab.quest',
  output: 'static',
  integrations: [socialPreviews],
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
