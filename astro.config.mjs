import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://creatorquest-lab.contentpheasant8.chatgpt.site',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory'
  }
});
