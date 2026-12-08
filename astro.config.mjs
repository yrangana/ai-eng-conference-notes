import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// Update `site` when a custom domain is attached.
export default defineConfig({
  site: 'https://ai-eng-conference-notes.pages.dev',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap()],
});