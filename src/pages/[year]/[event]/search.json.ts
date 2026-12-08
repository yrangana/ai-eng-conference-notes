import type { APIRoute } from 'astro';
import { EVENTS, eventTalks, talkHref, dayShort, track, slideSrc, headshotsOf, photoOf, slugOf } from '../../../data/site';
import { CONCEPTS } from '../../../data/graph';

export function getStaticPaths() {
  return EVENTS.map((e) => ({ params: { year: e.year, event: e.slug }, props: { e } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { e } = props as { e: (typeof EVENTS)[number] };
  const talks = await eventTalks(e);
  const items = talks.map((t) => {
    const d = t.data;
    const plain = (t.body ?? '').replace(/[#*`>|_[\]()]/g, ' ').replace(/\s+/g, ' ');
    return {
      slug: slugOf(t.id), href: talkHref(e, t), title: d.title, who: d.speakers.split('(')[0].trim(),
      where: `${e.name}, ${dayShort(e, d.day)} ${d.time}, ${d.room}`,
      day: d.day, time: d.time, duration: d.duration, room: d.room, track: track(e, d.room).slug,
      topics: d.topics, ideas: CONCEPTS.filter(([, re]) => re.test(t.body ?? '')).map(([l]) => l),
      summary: d.summary, slide: d.slides ? slideSrc(d.slides) : '', slides: d.slides, slideCount: d.slideCount,
      face: headshotsOf(e, t)[0]?.src ?? photoOf(e, t),
      head: `${d.title} ${d.speakers}`.toLowerCase(),
      text: `${d.title} ${d.speakers} ${d.room} ${d.summary} ${plain}`.toLowerCase(),
    };
  });
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
};
