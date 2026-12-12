---
title: "Beyond Forgetful Bots: Architectural Patterns for Persistent, Proactive Claw-Style AI Agents"
speakers: "Navan Tirupathi (CTO , Architecture and AI Expert, Arivminds)"
day: 1
date: 2026-06-03
time: "12:50"
duration: 18
room: "AI Engineering"
summary: "Always-on agents share one simple shape built from Unix-style parts, and memory, often just greppable markdown files, is now what sets them apart."
topics: []
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/navan-tirupathi.php"
slides: "/2026/melbourne/slides/navan-tirupathi-persistent-proactive-agents/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Navan Tirupathi", "linkedin": ""}]
---
## Summary
Navan breaks modern agents into a model plus shell, files, markdown and tools, flowing through a gateway, runtime and execution layer. "Always-on" is just a daemon with cron and a heartbeat. Memory is becoming a small hybrid stack of SQLite search, markdown files and knowledge graphs, and the model is a swappable part. Security has to be designed in, with sandboxing, least privilege and protection against memory poisoning.

## Key takeaways
1. **The agent is just Unix + a model.**
   - Decompose any modern agent and you get an LLM, a shell, a file system, markdown and tools: "everything but the model, we already had."
   - He traces it to the 1973 Bell Labs Unix mindset: small modules, chained and piped, composition over monolith.
   - The Claw family, Hermes and Deep Agents "all follow a common set of patterns, same bones."
2. **One universal shape: Interfaces → Gateway → Runtime → Execution → Output.**
   - The **gateway is a central hub** where *every* input flows in (Slack and WhatsApp channels, webhooks, cron/heartbeat, CLI). It is stateless, handles routing, auth and policy, and is decoupled from the "brain."
   - **"Always-on" is demystified: "it's nothing but a daemon that never exits"**, made of cron, heartbeat and background jobs.
   - "Heartbeat = cron with a personality."
3. **Memory is the number one architectural differentiator of 2026.**
   - "Memory is no longer context stuffing, it's first-class infrastructure."
   - Layered tiers:
     - **In-prompt** (active context)
     - **Session search** (SQLite + FTS5 / BM25, episodic recall)
     - **Long-term curated** (skills, knowledge base)
     - **Procedural** (auto-generated, self-updating `SKILL.md` learning loop, as in Hermes)
4. **Memory is moving from a single vector store to a small hybrid stack.**
   - Yesterday: one bolt-on vector DB plus top-k similarity.
   - Today: **SQLite/FTS5, greppable markdown files, a knowledge graph (entity links, temporal) and hybrid routing** that picks the right store per query.
   - Cited stat: **"74% of the time, running markdown and grepping gives the context required"**. A filesystem agent beat specialised memory tools just by storing files and building relationships.
   - Files like `SOUL.md`, `IDENTITY.md`, `MEMORY.md` and `HEARTBEAT.md` are becoming portable, swappable conventions ("the agent's soul is on disk").
5. **The model layer is the swappable, commoditised core.**
   - "Strong models plan, light models execute."
   - Because state lives in files, the brain can be swapped while the agent stays.
   - Scaling beyond one agent uses named multi-agent patterns: orchestrator→workers, sequential pipeline, parallel fan-out/in, hierarchical, debate/maker-checker, dynamic handoff.
   - But **"reach for multi-agent only when one agent genuinely can't cope, it adds cost and new failure modes."**
6. **Security is not bolted on.**
   - He invokes Simon Willison's **lethal trifecta** (private data + untrusted content + external communication = trouble).
   - Defences:
     - Network-off micro-VM or container sandboxing
     - Treat all tool output as hostile, plus goal-lock
     - Least privilege (scoped short-lived credentials, no wildcard tools)
     - Human-in-the-loop approval gates
     - **Memory poisoning** protection (validate before persisting, sign skills)
     - Audit and kill switch
   - Production readiness means treating the agent like a service: backups, audit logs, reliability, hard cost ceilings, incident response, observability.
   - He references the OWASP agentic top-10 (injection = ASI01).

## Mentioned in the talk
- Unix, IBM OS/360 (historical framing), SQLite, FTS5 (BM25 full-text search)
- Claw / Claude-family agents, Hermes, Deep Agents, OpenClaw (open-source agent harnesses)
- Knowledge graphs, Obsidian (second-brain markdown indexing)
- `SKILL.md`, `MEMORY.md`, `SOUL.md`, `IDENTITY.md`, `HEARTBEAT.md` file conventions
- Simon Willison's lethal trifecta, OWASP Agentic Top-10
- Firecracker-style micro-VM and container sandboxing (mentioned generically)
