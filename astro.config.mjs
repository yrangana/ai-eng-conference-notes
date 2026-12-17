import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import events from './content/events.json' with { type: 'json' };

// Last update of each event's pages; site-wide pages take the newest.
const updated = Object.fromEntries(events.map((e) => [`/${e.year}/${e.slug}/`, e.updated ?? e.published]));
const newest = Object.values(updated).sort().at(-1);

// Update `site` when a custom domain is attached.
export default defineConfig({
  site: 'https://ai-eng-conference-notes.pages.dev',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap({
    serialize(item) {
      const path = new URL(item.url).pathname;
      const hit = Object.keys(updated).find((p) => path.startsWith(p));
      item.lastmod = new Date(`${hit ? updated[hit] : newest}T00:00:00Z`).toISOString();
      return item;
    },
  })],
});
