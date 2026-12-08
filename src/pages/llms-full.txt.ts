import type { APIRoute } from 'astro';
import { EVENTS, eventTalks, talkMarkdown } from '../data/site';

export const GET: APIRoute = async ({ site }) => {
  const parts = ['# Conference notes: full text', '', 'Unofficial notes, written with AI help from live captions and slides. CC BY 4.0.', ''];
  for (const e of EVENTS) for (const t of await eventTalks(e)) parts.push(talkMarkdown(e, t, site!), '', '---', '');
  return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
