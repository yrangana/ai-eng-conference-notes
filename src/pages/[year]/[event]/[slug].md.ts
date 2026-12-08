import type { APIRoute } from 'astro';
import { EVENTS, eventTalks, slugOf, talkMarkdown } from '../../../data/site';

export async function getStaticPaths() {
  const out = [];
  for (const e of EVENTS) for (const t of await eventTalks(e)) out.push({ params: { year: e.year, event: e.slug, slug: slugOf(t.id) }, props: { e, t } });
  return out;
}
export const GET: APIRoute = ({ props, site }) => {
  const { e, t } = props as any;
  return new Response(talkMarkdown(e, t, site!), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
