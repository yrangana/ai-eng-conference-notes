import type { APIRoute } from 'astro';
import { EVENTS, eventTalks, eventBase, mdHref, dayShort, MAINTAINER } from '../data/site';

export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const lines = [
    '# Conference notes', '',
    '> Unofficial, independent notes from AI engineering conferences, one page per talk: a summary, the main points, tools mentioned and links to the speakers. Written with AI help from live captions and slides; not endorsed by organisers or speakers. Notes are CC BY 4.0; code is MIT.', '',
    `Site built and maintained by ${MAINTAINER.name} (${MAINTAINER.url}). Talks belong to their speakers, who are listed with each talk.`, '',
    `Full text of every talk: ${u('/llms-full.txt')}`, '',
  ];
  for (const e of EVENTS) {
    const talks = await eventTalks(e);
    lines.push(`## ${e.name} (${e.dates}, ${e.place})`, '', `Overview: ${u(eventBase(e))}`, '');
    for (const t of talks) lines.push(`- [${t.data.title}](${u(mdHref(e, t))}): ${t.data.speakers.split('(')[0].trim()}, ${dayShort(e, t.data.day)} ${t.data.time}, ${t.data.room}. ${t.data.summary.replace(/\s+/g, ' ').slice(0, 220)}`);
    lines.push('');
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
