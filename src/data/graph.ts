import { forceSimulation, forceLink, forceManyBody, forceCollide, forceX, forceY } from 'd3-force';
import { type Event, type Talk, talkHref, track } from './site';

/** Ideas and tools to connect talks by. A talk links to an idea when its note mentions it. */
export const CONCEPTS: [string, RegExp][] = [
  ['MCP', /\bMCP\b/], ['Claude Code', /claude code/i], ['Codex', /\bcodex\b/i], ['Cursor', /\bcursor\b/i],
  ['Langfuse', /langfuse/i], ['OpenTelemetry', /opentelemetry|\botel\b/i], ['Strands', /\bstrands\b/i], ['Bedrock', /bedrock/i],
  ['Evals', /\bevals?\b/i], ['LLM judges', /llm[- ]as[- ]a?[- ]?judge|judge model|\bjudges?\b/i], ['Traces', /\btraces?\b|tracing/i],
  ['RAG and retrieval', /\brag\b|retrieval/i], ['Knowledge graphs', /knowledge graph|ontolog/i], ['Vector search', /vector (db|database|store)|embedding/i],
  ['Memory', /\bmemory\b/i], ['Routing', /\brout(er|ing)\b/i], ['Small models', /small (language )?models?|\bslms?\b|distill/i],
  ['Fine-tuning and RL', /fine[- ]tun|\blora\b|\brl\b|reinforcement learning/i], ['Prompt caching', /prompt cach|cache hit|kv cache/i],
  ['Open weights', /open[- ]weights?|open models?/i], ['Qwen', /\bqwen\b/i], ['Kimi', /\bkimi\b/i], ['GLM', /\bglm\b/i],
  ['Gemini', /\bgemini\b/i], ['GPT / OpenAI', /\bgpt[- ]?\d|openai/i], ['Sovereignty', /sovereign/i],
  ['Guardrails', /guardrail/i], ['Prompt injection', /prompt injection/i], ['Simulation', /simulat/i],
  ['Code review', /code review|pull request/i], ['AGENTS.md', /agents\.md/i],
];

export type GNode = { id: string; kind: 'talk' | 'idea'; label: string; x: number; y: number; r: number; href?: string; track?: string; who?: string; n?: number };
export type GLink = { s: string; t: string };

export function buildGraph(e: Event, talks: Talk[], W = 1200, H = 900) {
  const ideas = CONCEPTS.map(([label, re]) => ({ label, ids: talks.filter((t) => re.test(t.body ?? '')).map((t) => t.id) }))
    .filter((c) => c.ids.length >= 2);
  const links: GLink[] = ideas.flatMap((c) => c.ids.map((id) => ({ s: `idea:${c.label}`, t: id })));
  const nodes: GNode[] = [
    ...ideas.map((c) => ({ id: `idea:${c.label}`, kind: 'idea' as const, label: c.label, x: 0, y: 0, r: 6 + Math.sqrt(c.ids.length) * 2.4, n: c.ids.length })),
    ...talks.filter((t) => links.some((l) => l.t === t.id)).map((t) => ({ id: t.id, kind: 'talk' as const, label: t.data.title, x: 0, y: 0, r: 5, href: talkHref(e, t), track: track(e, t.data.room).slug, who: t.data.speakers.split('(')[0].trim() })),
  ];
  const sim = forceSimulation(nodes as any)
    .force('link', forceLink(links.map((l) => ({ source: l.s, target: l.t }))).id((d: any) => d.id).distance(110).strength(0.3))
    .force('charge', forceManyBody().strength((d: any) => (d.kind === 'idea' ? -900 : -60)))
    .force('collide', forceCollide((d: any) => d.r + (d.kind === 'idea' ? 26 : 3)))
    .force('x', forceX(W / 2).strength(0.04)).force('y', forceY(H / 2).strength(0.06))
    .stop();
  sim.tick(400);
  // fit into the viewbox with a margin
  const xs = nodes.map((n) => n.x), ys = nodes.map((n) => n.y), m = 60;
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = Math.min((W - 2 * m) / (x1 - x0 || 1), (H - 2 * m) / (y1 - y0 || 1));
  for (const n of nodes) { n.x = Math.round(m + (n.x - x0) * k); n.y = Math.round(m + (n.y - y0) * k); }
  return { nodes, links, W, H };
}

/** Ideas mentioned by at least two talks, with the talks that mention them. */
export function ideasOf(talks: Talk[]) {
  return CONCEPTS.map(([label, re]) => ({ label, talks: talks.filter((t) => re.test(t.body ?? '')) }))
    .filter((c) => c.talks.length >= 2).sort((a, b) => b.talks.length - a.talks.length);
}
