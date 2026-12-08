import events from '../../content/events.json';
import { getCollection } from 'astro:content';

export const REPO = 'https://github.com/yrangana/ai-eng-conference-notes';
export const EVENTS = events;

export const TOPICS: Record<string, { name: string; blurb: string }> = {
  evals: { name: 'Evals and traces', blurb: 'Log everything, then test against what actually happened. Several speakers showed how they check their own AI judges before trusting them.' },
  structure: { name: 'Getting the facts right', blurb: 'Let code handle the numbers, decisions and citations, and keep the model to drafting and explaining.' },
  routing: { name: 'Routing and cost', blurb: "Most requests don't need the biggest model. Talks on cutting token spend and training small routers." },
  sovereignty: { name: 'Sovereignty and open models', blurb: 'Who controls the model you depend on, and what running open models in Australia or on your own hardware looks like now.' },
  safety: { name: 'Agent security', blurb: 'Permissions, red teaming and guardrails that sit outside the prompt.' },
  code: { name: 'Checking AI-written code', blurb: 'How teams review, test and gate the code their agents write.' },
  people: { name: 'People and teams', blurb: 'Burnout, hiring, juniors, and leading teams through the change.' },
};

const ROOM_ORDER = ['Keynote', 'AI Engineering', 'Software Engineering', 'Leadership', 'Industry', 'Research'];

export async function eventTalks(year: string, event: string) {
  const all = await getCollection('talks', (t) => t.id.startsWith(`${year}/${event}/`));
  return all.sort((a, b) =>
    a.data.day - b.data.day ||
    a.data.time.localeCompare(b.data.time) ||
    ROOM_ORDER.indexOf(a.data.room) - ROOM_ORDER.indexOf(b.data.room));
}

export const slugOf = (id: string) => id.split('/').pop()!;
export const dayName = (d: number) => (d === 1 ? 'Mon' : 'Tue');

export function slideStyle(src: string, n: number, i = 0) {
  if (!src || !n) return '';
  const y = n > 1 ? (i / (n - 1)) * 100 : 0;
  return `background-image:url('${src}');background-size:100% ${n * 100}%;background-position:0 ${y}%`;
}
