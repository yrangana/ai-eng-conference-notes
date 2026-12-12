---
title: "Flue: The Agent Harness Framework, at Cloudflare"
speakers: "Michael Hart (Senior Principal Engineer, Cloudflare)"
day: 1
date: 2026-06-03
time: "17:10"
duration: 18
room: "AI Engineering"
summary: "An agent is a model plus a harness, and Flue packages a Claude Code style harness as a headless TypeScript framework that Cloudflare now uses in place of dozens of ad-hoc ones."
topics: []
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/michael-hart.php"
slides: "/2026/melbourne/slides/michael-hart-flue-agent-harness/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Michael Hart", "linkedin": ""}]
---
## Summary
Michael traces agents from raw API calls to SDK wrappers to harness-driven tools like Claude Code, where the model gets a goal, tools and an environment. Flue lets teams compose model, tools, skills and sandbox in code and run them in CI or in production, as long-lived agents or finite workflows. Cloudflare is consolidating its internal harnesses onto it, including the Cloudflare OS tool for employees.

## Key takeaways
1. **Three generations of agent architecture.**
   - **Gen 1: raw API calls.** Chain model calls and hardcode steps. This is brittle: "the moment reality doesn't match the script it falls apart."
   - **Gen 2: SDK wrappers** (early LangChain, CrewAI). Better abstractions but still scripted: "the model is never really in charge."
   - **Gen 3: harness-driven** (Claude Code, Codex, OpenCode, Pi). "Give the model a goal, tools, and an environment; trust it to find the path."
   - Claude Code showed that with task, context, tools, a workspace, autonomy, and boundaries "the model will just keep working until it's done."
2. **The thesis: agent = model + harness.** Quoting Vivek Trivedy (LangChain): "If you're not the model, you're the harness." And Addy Osmani (Google): "A decent model with a great harness beats a great model with a bad harness."
   - Everything except the model is harness: context, sessions, tools, skills, filesystem, sandbox, routing, observability and safety.
   - Every team kept rebuilding the same harness. Flue exists so they stop.
3. **"The code is the harness": Flue is Claude Code, 100% headless and programmable in TypeScript.** Origin story: Cloudflare acquired Astro (creator Fred Schott; 60k+ GitHub stars, thousands of issues). Interactive harnesses (Claude Code, OpenCode) are great for long interactive sessions but "a big pain, if not impossible, to deploy to GitHub CI to run when issues come in." A single `createAgent(() => ({ model, tools, skills, sandbox, instructions }))` composes the whole harness:
   - **model**: the reasoning engine (`anthropic/claude-sonnet-4-6` in the example).
   - **tools**: effects such as APIs, MCP servers (MCP servers "become tools"), edit, bash and API tools, and controlled changes.
   - **skills**: reusable expertise as markdown (`SKILL.md`), imported directly or auto-picked-up from the filesystem just like Claude Code.
   - **sandbox**: `local()` if already in a container (for example GitHub CI) or a remote sandbox provider.
   - **route / websocket**: how the app reaches the agent (HTTP POST, WebSocket, or single command).
4. **Agents vs workflows: two shapes, same lower-level primitives.**
   - **Agent**: ongoing identity and session. It is an assistant per user, repo, ticket or customer, with a stable ID selected by URL or app code (for example a support assistant or Discord moderation).
   - **Workflow**: a finite job with a result and run history. Each invocation gets a `runId` (for example summarize a doc, investigate an incident, classify a ticket). "A workflow can use agents inside it."
   - Both decompose to Harness, then Session, then Operation (prompt, skill, task, shell, compact), then Turn (one LLM round-trip).
5. **Where Flue fits in the stack.** It is the **harness layer**: above raw model and loop libraries, below the product surface. Bottom-up:
   - Model and provider layer (AI SDK, pi-ai).
   - Agent-loop libraries (pi-agent-core, OpenAI Agents SDK, bespoke loops).
   - **Flue (harness).**
   - Stateful substrate (on Cloudflare: Agents SDK and Durable Objects).
   - Product surface (the app, chat UI, Pi CLI, OpenCode, Claude Code).
   - Flue is **built on pi-agent-core** and is **platform-agnostic** (Node, Cloudflare Workers, GitHub Actions, GitLab CI, Daytona, Render, E2B, Vercel). It ships a CLI (`flue init / connect / build / run`; deploy to Cloudflare via Wrangler).
6. **Production usage: Cloudflare is consolidating dozens of ad-hoc harnesses onto Flue.** CTO Dane Knecht: "Built dozens of ad-hoc agent harnesses this year. All replaced by Flue."
   - Use cases: ticket and incident triage, audit trails, data-grounded analysis, cron agents, trusted checkouts and security workflows.
   - **Cloudflare OS** is the flagship internal product, an agent tool for (especially non-technical) employees. Each task spins up an isolated container workspace with its own filesystem and history. It draws on a large internal **skills library** (business cases, customer-call prep, slide and email generation), runs scheduled tasks, and connects to internal MCP servers and an authenticated API proxy.
   - External adopters: **emdash** (open-source CMS, uses a Flue `investigate` workflow for GitHub issue triage via `flue run`) and **Amplitude** (a PR agent).
   - Bonus: OpenAI's Codex "Sites" vibe-coding feature launched the same day and deploys to Cloudflare Workers (R2, D1).
   - Flue is "not 1.0 yet, but it will be soon."

## Mentioned in the talk
- **Flue** (`@flue/runtime`, open source, under the Astro umbrella), built on **pi-agent-core**
- **Pi** (coding agent, like OpenCode and Claude Code), **pi-ai**
- Cloudflare: **Agents SDK**, **Sandbox SDK**, **Durable Objects**, **Workers**, **Wrangler**, **Project Think**, **Cloudflare OS**
- Reference harnesses: Claude Code, Codex, OpenCode, Pi, OpenAI Agents SDK, early LangChain, CrewAI
- Adopters: emdash (CMS), Amplitude; Astro (Fred Schott)
- Cited writing: Vivek Trivedy "The Anatomy of an Agent Harness"; Addy Osmani "Agent Harness Engineering"
