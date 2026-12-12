---
title: "The Death of Documentation"
speakers: "Josh Gillies (Senior Software Engineer, Prefactor)"
day: 2
date: 2026-06-04
time: "13:20"
duration: 18
room: "Software Engineering"
summary: "Static docs go stale and mislead agents; code and specs should be the source, with docs generated on demand and humans writing only the why."
topics: ["structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/josh-gillies.php"
slides: "/2026/melbourne/slides/josh-gillies-death-of-documentation/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Josh Gillies", "linkedin": ""}]
---
## Summary
Josh Gillies argues prose docs are lossy summaries of structured artefacts like code and OpenAPI specs, which LLMs can read directly. Documentation can be synthesised just in time for each reader, from new hire to auditor, leaving nothing to maintain. What code cannot capture is intent, so humans should record decisions in Architecture Decision Records.

## Key takeaways

1. **The blueprint era.**
   - Software inherited engineering's "blueprints first, steel second" model.
   - Code was expensive (mainframes, punch cards) and mistakes were catastrophic, so writing was the cheap medium for thinking and agreeing before committing to code.

2. **Docs are always the first casualty.** When deadlines loom, docs drop to a backlog ticket "we'll definitely prioritize next sprint", and the next sprint ships more undocumented changes.
   - His slide timeline: **Day 0 "Authored"** (a faithful description), **Sprint 2 "Drifts"** (the first refactor lands, nobody updates the doc), **Month 6 "Folklore"**.
   - Documentation becomes "a rumour about how the system used to work."
   - Humans put up with this because they could tap whoever's name was on the git commit.

3. **The new liability: stale docs poison agents.**
   - AIs "have a really hard time differentiating between fact and fiction."
   - Given stale docs plus source, an agent sees contradictions and burns tokens reconciling them. In the worst case it ships something wrong and production goes down.
   - Stale docs are "poison for the context window."

4. **The stopgap: automate authorship.**
   - Prefactor points an LLM at Linear (in-progress and done tickets) and cross-references closed GitHub PRs and their discussions.
   - The result is Markdown that a human signs off and that powers Prefactor's public docs site.
   - "It works… but I don't think it's enough. And I think it solves the wrong problem."

5. **The Markdown bottleneck: natural language is lossy compression.**
   - Commits, schemas and OpenAPI files are structured, deterministic and lossless (a "CAD model").
   - Summarising them into prose (a "pencil sketch") throws structure away, and the next agent then has to rebuild that structure from text, wasting compute.
   - "You can sure expand the JPEG… to 4K, but it's gonna look pretty crunchy."
   - **"The medium is the bottleneck"**, whoever writes it.

6. **Machine-first: code is the documentation.**
   - Take a one-line minified snippet (`var A=db.qS('a');B=A-tx.v;if(B<0)throw e;p.sd({a:B,r:tx.r});`).
   - An LLM recovers that `A` comes from a database table, is decremented by a transaction value, is sent to a payment gateway, and is guarded against negatives, so `A` is an account balance.
   - "The English label was never needed."
   - His hypothesis is that, to an LLM, minified code is effectively indistinguishable from a plain-language spec.

7. **Deterministic specs are the ideal input.**
   - An OpenAPI document is a contract with required fields, types and error codes, and nothing else ("No narrative. No architectural reminiscence. No marketing copy."). It is the ideal artefact for tool-calling agents.
   - **"One codebase. One spec. N formats."**
   - With `src/` and `openapi.yaml` as the two sources of truth, you can generate a Python SDK, a Go client, a Postman collection, a CLI guide for OpenBSD or a day-one onboarding doc on demand.
   - Booth anecdote: an attendee wanted an integration for a niche, OpenClaw-like agent harness. Prefactor pointed his agent at their open-source docs and SDK source, and two hours later "my agent is talking to your product."

8. **Just-in-time synthesis.** "Same code. Same question. Different answer. The doc exists for the duration of the query, then disappears."
   - Asked "How does the billing system talk to the email service?", a new hire gets a high-level walkthrough: three boxes, two arrows, where to start reading, who owns what, and a warning about the retry queue.
   - They can ask every silly question, in their preferred format (diagrams for visual learners, their own language).
   - A security auditor asking the same question gets a data-flow map with PII annotations, encryption per hop, auth between services and the compliance boundary.
   - "There's nothing for us to maintain."

9. **The intent gap: machines can't recover *why*.**
   - "Code captures the outcome of a decision. It does not capture the decision itself."
   - In his MySQL story, the AI correctly finds a suboptimal MySQL loop and proposes Postgres.
   - It can't know about the five-year MySQL-only vendor contract, the CTO killing the migration on cost, or the legal limits on where user data is stored.

10. **The new division of labour: ADRs.** Architecture Decision Records are "the one document machines cannot write for you".
    - His example, ADR-0142 "Persist transactions in MySQL", records the context, options (Postgres / MySQL via existing vendor / DynamoDB), the decision and its consequences, including the EU residency clause.
    - Machines trace execution paths, regenerate diagrams, explain semantics and render SDKs and guides.
    - Humans record intent, define strategy and "own the why". "We stop writing what the code does. We write why it exists."
    - Close: **"Documentation is dead. Long live documentation."** Static docs are gone, and documentation as a dynamic service rendered just in time from code and context is just starting.

## Mentioned in the talk
- Prefactor (open-source SDKs and docs; LLM doc pipeline over Linear and GitHub)
- OpenAPI (`openapi.yaml`), Postman collections, Python and Go SDKs
- Architecture Decision Records (ADRs)
- MySQL, Postgres, DynamoDB (ADR example)
- OpenClaw (as a comparison for an unnamed agent harness)
