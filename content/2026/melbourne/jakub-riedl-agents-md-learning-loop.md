---
title: "AGENTS.md is the wrong conversation"
speakers: "Jakub Riedl (Technical Founder, ctx|)"
day: 2
date: 2026-06-04
time: "12:40"
duration: 18
room: "Software Engineering"
summary: "Perfecting AGENTS.md matters less than building a learning loop that turns feedback into versioned instructions, skills and decisions in the repo."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/jakub-riedl.php"
slides: "/2026/melbourne/slides/jakub-riedl-agents-md-learning-loop/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Jakub Riedl", "linkedin": ""}]
---
## Summary
Jakub Riedl says hand-tuned instruction files reflect one person, one moment and one repo. Instead, tell the agent what to learn and how to reconcile it, storing decisions, patterns and glossaries as markdown in git so they are reviewed through PRs. An org-wide outer loop promotes confirmed patterns across repos and weighs sources by age and confidence.

## Key takeaways

1. **What's in AGENTS.md matters less than people think.**
   - Too much is harmful, too little is harmful, and "bad instructions can hurt" (the slide cites arXiv:2602.11988).
   - The common advice, which he endorses as a starting point, is to treat it as an **index or router** that progressively reveals context from files in a `.agents` or `.ai` folder.
   - But he argues you "shouldn't spend too much effort on trying to perfect" it.

2. **Hand-tuned instruction files fail three ways ("Reality check").**
   - *Single taste:* "one person's preferences accidentally become 'policy'."
   - *Single moment:* "it's correct for two weeks, then the codebase moves."
   - *Single repo:* "the moment you work across services, it stops transferring."
   - Having an agent generate the file doesn't fix the fact that it is static.

3. **Focus on the learning loop instead.** A good system learns from interactions with the user and the real system.
   - Every piece of feedback goes into the instructions, every skill gets saved and committed, and every spec given in chat gets captured in Markdown.
   - Even something as simple as remembering "don't use `useEffect` for data fetching" counts.
   - "Without a learning loop, you're doomed to repeat the same mistakes again and again."

4. **A learning loop isn't just memory.**
   - Off-the-shelf memory tools mostly store per-user preferences in a profile. If memory doesn't update the instructions, skills and architecture docs, "it's just random text" and ends up conflicting with them.
   - Single-user preferences don't scale to teams.
   - User-scoped memories cause **cross-project pollution**.
   - Memories not versioned with the code become a "nightmare to maintain" when someone else changes the codebase.
   - A good loop makes the harness "self-improving and self-healing" even if the initial instructions are wrong.

5. **The tech already exists: "just tell it to learn."**
   - Use `agents.md` for instructions, `.md` files for knowledge, git for sharing, and repositories for scope.
   - Describe in AGENTS.md *what* to learn and *how to reconcile* it.
   - His example layout is `.ai/memory/` with `decisions/` (ADR-NNN files), `sessions/`, `glossary.md`, `patterns.md` and `product-context.md`.
   - ADRs are episodic, so old decisions stay. Architecture diagrams get updated in place.
   - His guide: "what are the documentations you would like other people to write for you?"

6. **Inner loop (local).** The agent runs with any tool in any repo. Memory is captured (episodic, procedural, semantic) and scoped to the repo immediately, then the local file is updated.
   - This handles learning from conversations, sharing, scope isolation and review through PRs.
   - Two gaps remain: it's **still one repo**, and there are **no outside learnings** from Confluence, Jira or Notion. MCPs add context but don't improve instructions.
   - The `npx ctxpipe memory init` CLI (open source, early) builds on agent-memory.dev for better capture and recall, with `.md` files in git as storage.

7. **Outer loop (org-wide).**
   - On merge, patterns that are confirmed across fleet runs go to a PR that a human reviews, then get promoted fleet-wide, so each merge uplifts every repo.
   - Reviewed `main` becomes one trusted source in a central knowledge base alongside Confluence and similar sources.
   - It must handle **temporality, confidence and ambiguity**: code is more trustworthy than a five-year-old Confluence page.
   - It should push updates back into repos, for example when an architect mandates Postgres instead of MySQL but every repo still says MySQL.
   - An MCP lets agents query the wider context.

8. **"Yes, you can just vibe code it."** Following Andrej Karpathy's post on LLM knowledge bases, the parts are:
   - Data-ingest scripts into git or Obsidian.
   - A context-management UI (Obsidian or your IDE).
   - An MCP for Q&A.
   - Background refinement scripts that update repos on change.
   - Alternatively, use ctxpipe.ai, which is being built as an open-source org-scoped context graph.
   - Closing slide: **"Focus on self-learning loop! Not just immediate perfection."**

## Q&A
- **"The agent ignores the memories/skills it made."** An audience member said agents read a skill and then re-propose the exact command already rejected. Riedl: "that's my life now". Agent hooks can force behaviour "a bit more", but nothing is guaranteed and it takes trial and error per agent. agent-memory.dev has done a lot of that tuning. The questioner said the only hooks that reliably work for him are regex and grep checks that reject generated code, which don't change what gets generated in the first place.

## Mentioned in the talk
- AGENTS.md, CLAUDE.md, `.agents` and `.ai` folders, ADRs, PRDs
- ctxpipe.ai (`npx ctxpipe memory init`), agent-memory.dev
- Andrej Karpathy's "LLM Knowledge Bases" post; Obsidian
- Confluence, Jira, Notion; MCP; git and PRs
- arXiv:2602.11988 (bad AGENTS.md instructions can hurt)
