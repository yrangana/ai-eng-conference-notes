import fs from 'node:fs';
import events from '../../content/events.json';
import { getCollection, type CollectionEntry } from 'astro:content';

export const REPO = 'https://github.com/yrangana/ai-eng-conference-notes';
/** Who built and maintains the site. Not the author of any talk: speakers are separate Person entities. */
export const MAINTAINER = {
  '@type': 'Person', '@id': 'https://yasirurangana.com/#person', name: 'Yasiru Rangana', url: 'https://yasirurangana.com',
  sameAs: ['https://github.com/yrangana', 'https://www.linkedin.com/in/yasirur/'],
};
export const NOTES_LICENSE = 'https://creativecommons.org/licenses/by/4.0/';
export const EVENTS = events;
export type Event = (typeof events)[number];
export type Talk = CollectionEntry<'talks'>;

export const TOPICS: Record<string, { name: string; blurb: string }> = {
  evals: { name: 'Evals and traces', blurb: "Traces, evals, judging the judges." },
  structure: { name: 'Getting the facts right', blurb: "Code handles facts; the model drafts." },
  routing: { name: 'Routing and cost', blurb: "Small models, routers, token spend." },
  sovereignty: { name: 'Sovereignty and open models', blurb: "Who controls the model, and where it runs." },
  safety: { name: 'Agent security', blurb: "Permissions, red teaming, guardrails." },
  code: { name: 'Checking AI-written code', blurb: "Reviewing and testing agent-written code." },
  people: { name: 'People and teams', blurb: "Burnout, hiring, juniors, leadership." },
};

export const eventBase = (e: Event) => `/${e.year}/${e.slug}/`;
export const slugOf = (id: string) => id.split('/').pop()!;
export const talkHref = (e: Event, t: Talk) => eventBase(e) + slugOf(t.id) + '/';
export const track = (e: Event, room: string) => e.tracks.find((x) => x.name === room)!;
export const dayShort = (e: Event, d: number) => e.days.find((x) => x.day === d)?.short ?? `Day ${d}`;
export const dayLong = (e: Event, d: number) => e.days.find((x) => x.day === d)?.long ?? `Day ${d}`;
export const format = (t: Talk) => (t.data.room === 'Keynote' ? 'Keynote' : /fireside|panel/i.test(t.data.title) ? 'Panel' : 'Talk');
export const readMins = (t: Talk) => Math.max(2, Math.round((t.body ?? '').split(/\s+/).length / 220));

export async function eventTalks(e: Event) {
  const order = e.tracks.map((x) => x.name);
  const all = await getCollection('talks', (t) => t.id.startsWith(`${e.year}/${e.slug}/`));
  return all.sort((a, b) =>
    a.data.day - b.data.day || a.data.time.localeCompare(b.data.time) || order.indexOf(a.data.room) - order.indexOf(b.data.room));
}

/** URL of slide i of a talk. `small` is the 480px copy used on cards and thumbnails. */
export const slideSrc = (base: string, i = 0, small = true) => (base ? `${base}${i}${small ? '-s' : ''}.webp` : '');
/** Background style for a card picture (first slide, small copy). */
export function slideStyle(base: string, _n = 1, i = 0) {
  return base ? `background-image:url('${slideSrc(base, i)}');background-size:cover;background-position:center` : '';
}

/** Speaker photo cropped from the room camera, if one was usable. */
export function photoOf(e: Event, t: Talk): string {
  const src = `/${e.year}/${e.slug}/photos/${slugOf(t.id)}.jpg`;
  return fs.existsSync(`public${src}`) ? src : '';
}
/** Wide shots of the stage, for the photo wall. */
export function stageShots(e: Event): { src: string; alt: string }[] {
  return ((e as any).stage ?? []).filter((x: any) => fs.existsSync(`public/${e.year}/${e.slug}/photos/${x.file}`))
    .map((x: any) => ({ src: `/${e.year}/${e.slug}/photos/${x.file}`, alt: x.alt }));
}
/** Join meta parts with commas, skipping blanks. */
export const meta = (...xs: (string | false | undefined)[]) => xs.filter(Boolean).join(', ');

const HEADSHOTS: Record<string, Record<string, string>> = Object.fromEntries(
  EVENTS.map((e) => {
    const f = `content/${e.year}/${e.slug}-headshots.json`;
    return [`${e.year}/${e.slug}`, fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}];
  }),
);
/** Official headshots for a talk's speakers, from the conference's speaker data. */
export function headshotsOf(e: Event, t: Talk): { name: string; src: string; linkedin?: string }[] {
  const map = HEADSHOTS[`${e.year}/${e.slug}`] ?? {};
  return t.data.links.filter((p) => map[p.name]).map((p) => ({ name: p.name, src: map[p.name], linkedin: p.linkedin || undefined }));
}

/** srcset offering the 480px and full 1280px copy of a slide. */
export const slideSet = (base: string, i = 0) => (base ? `${slideSrc(base, i)} 480w, ${slideSrc(base, i, false)} 1280w` : '');

// ---------- structured data (schema.org) ----------
const abs = (path: string, site: URL) => new URL(path, site).href;
const dayDate = (e: Event, d: number) => {
  const x = new Date(`${(e as any).start}T00:00:00Z`); x.setUTCDate(x.getUTCDate() + d - 1); return x.toISOString().slice(0, 10);
};
export function eventSchema(e: Event, site: URL) {
  const x = e as any;
  return {
    '@type': 'Event', '@id': abs(eventBase(e) + '#event', site), name: e.name,
    description: `Unofficial notes on the talks from ${e.name}, ${e.place}.`, image: abs('/og-default.jpg', site),
    startDate: x.start, endDate: x.end, eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: { '@type': 'Place', name: e.place, address: e.place },
    organizer: { '@type': 'Organization', name: x.organizer, url: x.official }, url: x.official,
  };
}
export function talkSchema(e: Event, t: Talk, site: URL, image?: string) {
  const d = t.data, x = e as any, url = abs(talkHref(e, t), site);
  const start = `${dayDate(e, d.day)}T${d.time}:00${x.tz}`;
  const people = d.links.map((p) => ({ '@type': 'Person', '@id': abs(personHref(p.name), site) + '#person', name: p.name, ...(p.linkedin ? { sameAs: [p.linkedin] } : {}) }));
  return [
    {
      '@type': 'Article', '@id': url + '#notes', headline: d.title, description: d.summary, url,
      inLanguage: 'en', isAccessibleForFree: true, ...(image ? { image: abs(image, site) } : {}),
      datePublished: `${x.published}T00:00:00Z`, dateModified: `${x.updated ?? x.published}T00:00:00Z`,
      // the site's maintainer keeps these notes; the talk itself belongs to its speakers (performer below)
      isPartOf: { '@id': abs('/#site', site) }, maintainer: { '@id': MAINTAINER['@id'] },
      license: NOTES_LICENSE, ...(d.officialPage ? { isBasedOn: d.officialPage } : {}),
      about: {
        '@type': 'Event', name: d.title, startDate: start, duration: `PT${d.duration}M`, location: { '@type': 'Place', name: `${d.room}, ${e.place}` },
        performer: people, superEvent: { '@id': abs(eventBase(e) + '#event', site) }, ...(d.officialPage ? { url: d.officialPage } : {}),
      },
    },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: e.name, item: abs(eventBase(e), site) },
      { '@type': 'ListItem', position: 2, name: d.room, item: abs(`${eventBase(e)}talks/?track=${track(e, d.room).slug}`, site) },
      { '@type': 'ListItem', position: 3, name: d.title, item: url },
    ] },
  ];
}
export const mdHref = (e: Event, t: Talk) => `${eventBase(e)}${slugOf(t.id)}.md`;
/** A talk as plain Markdown, for AI assistants and copy-paste. */
export function talkMarkdown(e: Event, t: Talk, site: URL) {
  const d = t.data;
  const who = d.links.map((p) => (p.linkedin ? `${p.name} (${p.linkedin})` : p.name)).join(', ') || d.speakers;
  return [
    `# ${d.title}`, '',
    `- Event: ${e.name}, ${dayLong(e, d.day)}, ${d.time}, ${d.room} (${d.duration} min)`,
    `- Speakers: ${who}`,
    d.officialPage ? `- Official talk page: ${d.officialPage}` : '',
    `- These notes: ${new URL(talkHref(e, t), site).href}`,
    '- Unofficial notes written with AI help from live captions and slides, so names and numbers may be off.', '',
    (t.body ?? '').trim(), '',
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
}

// ---------- extra event data: speakers, summary, paths ----------
const readJson = (f: string, fallback: any) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : fallback);
export type Speaker = { slug: string; name: string; title: string; employer: string; photo: string; linkedin: string; talks: string[] };
export const speakersOf = (e: Event): Speaker[] => readJson(`content/${e.year}/${e.slug}-speakers.json`, []);
export const extraOf = (e: Event) => readJson(`content/${e.year}/${e.slug}-overview.json`, { quotes: [], agreed: [], disagreed: [], numbers: [], summary: null, paths: [] });
export const ideaSlug = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');



/** One URL per person across conferences: accents, titles and punctuation do not matter. */
export const personSlug = (name: string) => name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/^dr\.?\s+/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const personHref = (name: string) => `/speaker/${personSlug(name)}/`;
