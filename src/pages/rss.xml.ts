import type { APIRoute } from 'astro';
import { EVENTS, eventTalks, talkHref } from '../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** One item per talk, newest event first. */
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const newestFirst = [...EVENTS].sort((a: any, b: any) => b.published.localeCompare(a.published));
  const items: string[] = [];
  for (const e of newestFirst as any[]) {
    const pub = new Date(`${e.published}T00:00:00Z`).toUTCString();
    for (const t of await eventTalks(e)) {
      const link = u(talkHref(e, t));
      items.push(`<item><title>${esc(t.data.title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid>` +
        `<pubDate>${pub}</pubDate><category>${esc(e.name)}</category>` +
        `<description>${esc(`${t.data.speakers}. ${t.data.summary}`)}</description></item>`);
    }
  }
  const latest = new Date(`${(newestFirst[0] as any).updated ?? (newestFirst[0] as any).published}T00:00:00Z`).toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Conference notes</title><link>${u('/')}</link>
<description>Unofficial notes from AI engineering conferences, talk by talk.</description>
<language>en</language><lastBuildDate>${latest}</lastBuildDate>
<atom:link href="${u('/rss.xml')}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
