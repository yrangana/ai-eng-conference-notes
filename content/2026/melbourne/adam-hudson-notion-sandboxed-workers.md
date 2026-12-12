---
title: "Shipping Sandboxed Workers for Notion Agents"
speakers: "Adam Hudson (Software Engineer, Notion)"
day: 1
date: 2026-06-03
time: "13:10"
duration: 18
room: "AI Engineering"
summary: "Notion Workers let agents run ordinary TypeScript for syncs, webhooks and deterministic tools inside short-lived Firecracker micro-VMs, managed through a CLI built for agents to operate."
topics: ["structure", "safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/adam-hudson.php"
slides: "/2026/melbourne/slides/adam-hudson-notion-sandboxed-workers/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Adam Hudson", "linkedin": ""}]
---
## Summary
Workers fill the gaps agents hit with niche internal systems, stale context, syncing results back and business steps that need deterministic execution. Untrusted customer code runs in ephemeral micro-VMs with strict limits, and long jobs are split into resumable chunks. The self-documenting CLI and actionable error messages are designed so coding agents can build on the platform without guessing.

## Key takeaways

1. **Workers exist to close four recurring gaps in agentic workflows:**
   - **Fragmented context.** MCP and first-party connectors only help when they exist, but "every customer has some system too niche or too internal". That long tail is where the most valuable business context lives.
   - Context **changes constantly**. Stale knowledge is "actively harmful".
   - Agent output must **sync back** to source systems.
   - Business-critical flows (account creation, invoicing) **need deterministic execution, not best-effort reasoning.**
   - Workers are small TypeScript programs providing **Syncs** (pull context in), **Webhooks** (external push), and **Tools** (deterministic agent-callable actions).
   - Released in alpha in Feb 2026, GA last month.

2. **The CLI is the control plane, not a helper script.** The `ntn` tool (built in Rust by a team with "no prior experience in the language", which agents excel at) owns the whole worker lifecycle.
   - Key insight: **"if you want your AI to build on your platform, your development workflow has to be machine-operable, not just human-readable."**
   - The CLI is fully self-documenting (help text, verbosity levels), which beats APIs and docs by stopping agents "hallucinating about supported parameters."
   - Error messages are engineered to be **actionable**. A 404 tells the agent a human must fix permissions, so it stops spinning.
   - **Skills guide the efficient path; the CLI help is the source of truth.**

3. **Real runtime, not a toy.** They deliberately rejected a restricted expression language (the team's prior startup did fast streaming transforms in a constrained function language).
   - Workers run **ordinary TypeScript on Node, any npm package, full network access**, because the job is to connect arbitrary customer systems and expose real business actions.
   - "Cloud builds for truth, local for speed": build once in the same class of environment it runs in.

4. **Running untrusted customer code demands real isolation, so they partnered with Vercel.**
   - Each execution runs in an **ephemeral Firecracker micro-VM** (own guest kernel, file system, network stack), stronger than Docker's shared-kernel process isolation.
   - **"Start in under a second… fractions of a cent per execution."**
   - Runtime is intentionally stateless: only explicitly planned state is persisted, and everything else on disk is discarded.

5. **Deliberate constraints: 5-minute execution limit, 1 CPU / 2 GB RAM (smallest sandbox).**
   - Vercel sandboxes *could* run hours, but **"allowing that is more than a reliability problem, it becomes a billing and capacity problem,"** and distributed cancellation has edge cases where "someone's still paying for that compute."
   - Force big work into resumable chunks: syncs fetch a page, report "more work to do," and a fast-follow worker is scheduled.
   - Most finish within 5 minutes, and the vast majority within 10.

6. **Scheduling is cadence, not a clock; failures are part of the product.**
   - If everyone says "run hourly" and you read that as on-the-hour, you manufacture your own traffic spikes. So the queue smooths load and runs *roughly* on cadence.
   - Retries are bounded with exponential backoff. Repeated failures usually mean bad code or a broken third-party dependency, so don't retry forever.
   - **Shipping story:** DynamoDB metadata and logs in one table partitioned by workspace was simple, but table scans got expensive (some workspaces had hundreds of workers). They **repartitioned metadata by worker ID and moved logs to S3.** "Design for the operations you'll need under load."
   - GA was a **non-event**, "nothing fell over, nobody got paged", because the long alpha shook out the scary failures.
   - Two observability audiences: internal telemetry (protect the shared platform) and external logs (errors must be actionable by humans *and* agents).

## Mentioned in the talk
- Notion Workers, Notion public API, `ntn` CLI (Rust), Notion SDK/MCP
- Vercel Sandbox (ephemeral Firecracker micro-VMs); Firecracker; Docker (contrast)
- TypeScript / Node.js / npm
- AWS DynamoDB, Amazon S3
- Xero (the blocked integration example); Codex, Cursor, Amplitude (external agents); Postgres, Salesforce, Jira (data sources); Slack, GitHub, Greenhouse (triggers)
- `npx skills add makenotion/skills`
