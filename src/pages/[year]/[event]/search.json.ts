import type { APIRoute } from 'astro';
import { EVENTS, eventTalks, slugOf, dayName, slideStyle } from '../../../data/site';

export function getStaticPaths() {
  return EVENTS.map((e) => ({ params: { year: e.year, event: e.slug } }));
}

export const GET: APIRoute = async ({ params }) => {
  const talks = await eventTalks(params.year!, params.event!);
  const base = `/${params.year}/${params.event}/`;
  const items = talks.map((t) => {
    const d = t.data;
    const head = `${d.title} ${d.speakers}`.toLowerCase();
    const plain = (t.body ?? '').replace(/[#*`>|_[\]()]/g, ' ').replace(/\s+/g, ' ');
    return {
      href: base + slugOf(t.id) + '/', title: d.title, speakers: d.speakers,
      where: `${dayName(d.day)} ${d.time} · ${d.room}`, summary: d.summary,
      style: slideStyle(d.slides, d.slideCount), head,
      text: `${head} ${d.room} ${d.summary} ${plain}`.toLowerCase(),
    };
  });
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
};
