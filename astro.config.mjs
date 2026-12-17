// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jennetadeo.com',
  integrations: [
    sitemap({
      // The sungka game is served from its own repo (jennetadeo/sungka), so
      // Astro doesn't see it; list it here so search engines find it.
      customPages: ['https://jennetadeo.com/sungka/'],
    }),
  ],
});
