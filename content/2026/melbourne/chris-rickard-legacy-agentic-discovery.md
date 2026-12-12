---
title: "Legacy Software + Agentic Discovery"
speakers: "Chris Rickard (Founder & CEO, Userdoc)"
day: 2
date: 2026-06-04
time: "13:40"
duration: 18
room: "AI Engineering"
summary: "Agent swarms can turn huge legacy code bases into plain-language feature definitions traced back to code, and Userdoc's agent-first rebuild beat its 30-step pipeline on cost, scale and accuracy."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/chris-rickard.php"
slides: "/2026/melbourne/slides/chris-rickard-legacy-agentic-discovery/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Chris Rickard", "linkedin": ""}]
---
## Summary
Rickard calls an existing code base a crime scene whose truth only engineers can read. Userdoc's first version used a 30-step LLM pipeline that reached human-level 85% accuracy but cost a lot and broke on each customer's odd systems. The rebuild sends agents inward from the software's surface, letting them ask questions, leave hints and write deterministic hooks, and reached 92%.

## Key takeaways

1. **"An existing code base is a crime scene."** It has been tampered with thousands of times, most witnesses are gone, and every product, business and architecture decision has left evidence.
   - Working software shows the truth only from the outside. You can't see that a button exists because of your permission level, or what happens invisibly when you click it.
   - Code is the source of truth, but most people in an organisation can't read it. That makes engineers "the interpreters or the gatekeepers of that truth."

2. **Feature definitions: a readable layer over the call graph.** One button can trigger hundreds of invocations across front end, APIs, back end, database logic and microservices.
   - Rickard's approach rolls that call graph up into a plain-language feature definition with traceability back to the exact implementing files. It augments the code rather than replacing it.
   - Features have relationships (navigates to, has child, includes a global feature such as "log audit entry"), so knowledge must be centralised and linked: "Duplication is the slow death of documentation."
   - The aim is "detailed definitions, not summaries".
   - Coding harnesses like Claude Code or Codex are fine for small systems but "fall short just as it gets to good enough" and miss conditional branches.

3. **v1: a 30-step LLM pipeline.** It started about 14 months ago, "about seventy two years ago" in AI years.
   - Each code file became a token-efficient, language-agnostic JSON "code analysis".
   - A code map then tracked dependencies across architectural boundaries (front-end URL → API endpoint → DB table → SQL trigger), using static analysis such as Tree-sitter or Roslyn.
   - Vector embeddings grouped files into business-domain themes, which also served as the first human checkpoint.
   - Thousands of LLM passes per theme extracted features, then relationships and cross-cutting features (soft deletes, notifications). This produced a knowledge graph synthesised into feature definitions.
   - For a large code base that meant tens of millions of LLM calls and $30K to $40K in tokens, optimised for quality over cost.

4. **Feature sizing is "a real art."** "If you ask 10 people in a room what a feature is, you'll get 10 different responses."
   - Should an address-lookup component be its own feature?
   - Getting the size and split right for maintainable documentation took a lot of work with beta customers.

5. **v1 hit 85% accuracy, the human baseline.** This came from six months of manual evaluation across languages, frameworks and five large open-source code bases.
   - LLM-as-judge wasn't viable, so it was mostly manual business analysis.
   - Feedback showed humans are about 85% accurate on very large complex code bases.
   - Five customers came on quickly, saving them months of manual documentation.

6. **"It worked until it didn't."** One customer had a 30-year-old Visual Basic system:
   - 52,000 files and 12M lines, with single files over 1M tokens.
   - Inheritance chains about 100 levels deep, and core logic in deeply nested stored procedures.
   - Two months of full-time custom work, with almost every pipeline step replaced or customised, delivered 7,500 feature definitions (the customer estimated five years internally).
   - But it couldn't scale. Each new customer brought "a completely different flavor of weirdness," and v1 had cost about $250K to build and test.

7. **v2: an agent-first CLI, rebuilt from scratch in February.** Letting an agent orchestrate the v1 pipeline was too rigid. The new model is "Software is a sphere". The surface is what people and systems touch (UIs, integrations, batch jobs), and everything inside exists to support it. Three missions replace 30 steps:
   - (1) Discovery agents map the surface and entry points.
   - (2) Agents "mine the tunnels" inward from each entry point, tracing direct and indirect dependencies and reporting features to an orchestrator that applies the sizing rules and de-duplicates.
   - (3) Each feature is excavated for data lineage and relationships.
   - Agents use static analysis and LSPs to pull individual functions instead of whole files.
   - With tens of thousands of agents, v2 reached parity at 85%.

8. **Three custom agent tools handle the weirdness.**
   - **Ask, don't guess.** For unresolved references, logic outside the repo, or "a CSV file on some shared drive", agents ask other agents first, then the Userdoc team, then customer subject-matter experts. Answers become shared context.
   - **Drop hints.** Expensive, reusable discoveries (for example, resolving an API endpoint string can take about 20 tool calls) are left as hints so "the swarm gets smarter as it progresses."
   - **Build hooks.** When deterministic patterns emerge (for example, all UI text coming from a giant XML translation file), agents write human-approved deterministic hooks, such as inlining translations automatically when a UI file is read. "The weirdness becomes the infrastructure."

9. **Results.** v2 is faster, much cheaper and more scalable, at 92% accuracy on the eval benchmarks.
   - It processed 7M+ lines in the last five weeks, including a 47-year-old language that would have needed another two months of custom v1 work.
   - v1 R&D took about 14 months for two people. v2 took Rickard under four weeks: "an experienced software developer armed with a state of the art coding model and a few grand in tokens can do amazing things."
   - He credits the harness, models, tools, and the ask/hints/hooks mechanisms.

10. **Software definitions as an organisational asset.** Customers get a Software Definition Graph grouped by business domain, with features, relationships, detailed definitions and links to backing code files.
    - They use it to collaborate, version changes, generate test cases and feed AI coding tools.
    - He prefers "software definitions" to "specs" or "documentation" (both sound historic), and says they shouldn't be "trapped inside a code repo just for developers."
    - Closing slide: "Code will never die. But it's no longer enough."

## Mentioned in the talk
- Userdoc (Code-to-Docs feature, Software Definition Graph)
- Claude Code, Codex (coding harnesses, as comparison)
- Tree-sitter, Roslyn (.NET), LSPs, vector embeddings
- Spec-driven development (contrasted with "software definitions")
- Visual Basic, COBOL, React (as example source languages)
