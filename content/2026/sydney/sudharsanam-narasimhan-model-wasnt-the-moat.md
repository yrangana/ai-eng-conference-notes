---
title: "The Model Wasn't the MOAT: How 10 Design System Engineers Turned Platform Knowledge into Enterprise AI"
speakers: "Sudharsanam Narasimhan (Senior Engineering Manager, Design Systems & AI Developer Platforms, Atlassian)"
day: 1
date: 2026-12-07
time: "15:30"
duration: 18
room: "Leadership"
summary: "Models matter, but they don't give you a durable advantage. The advantage is the system around them: your organisational knowledge, measurement and human judgment."
topics: ["people", "evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/sudharsanam-narasimhan/"
slides: "/2026/sydney/slides/sudharsanam-narasimhan-model-wasnt-the-moat/"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Sudharsanam Narasimhan", "linkedin": "https://www.linkedin.com/in/sudharsanam-narasimhan-bba08631/"}]
---
## Summary
Models matter, but they don't give you a durable advantage. The advantage is the system around them: your organisational knowledge, measurement and human judgment. Atlassian turned its design system's expert knowledge into structured, machine-readable context, shipped it through several channels, and used evals and trace review to keep improving it.

## Key takeaways
1. **The problem:** with 3,000+ product makers on the Atlassian Design System (ADS), agents arrived with no ADS context and "started guessing". They recreated components, let tokens drift, produced inaccessible UI and ignored i18n guidance, and ADS adoption started dropping.
2. **Structure once, deliver many ways.** Docs, code and examples go through a codegen pipeline (type definitions, source schema, transform, with a "Verify ADS Codegen" Bitbucket pipeline step). The result is per-component JSON: import path, keywords, status, and accessibility, usage and content guidelines. Every entry point pulls from this single source of truth:
   - **ADS MCP** (remote) came first. It was installed by default in their largest front-end monorepo.
   - **Skills** came next.
   - **CLI** was positioned for terminals, CI and agents with a shell.
   - **Skill** was "when neither fits", and **MCP** for prototyping and chat assistants. Their architecture slide also lists `design.md`.
3. **Evals result:** 34 ADS tasks (tokens, icons, guidelines, components). Same model (Rovo Dev CLI, default model), swapping context: no MCP, then MCP, then MCP plus structured content. Repeated runs were scored in their internal **AFM Bench** (test pass rate, code precision, static analysis, adjusted for efficiency). Results with structured context:
   - 34% faster
   - 26% fewer tool calls
   - up to 52% accuracy improvement
   - 16% fewer tokens
4. **Eval operating rhythm: run, review traces, ship.** "Scores showed what changed. Traces showed what to fix." Trace-driven CLI fixes:
   - NPX startup cost about 15s per call, fixed with a pre-installed launcher.
   - A **batch command** cut repeated calls.
   - **Compact output** (counts of props and examples, plus a follow-up command) cut the "context tax".
   - Next-step hints taught agents what to do next.
   - The CLI went from +18% slower than MCP (30 Jul) to about 8% faster and fewer tokens (17 Aug). His point: "not that CLI beats MCP", but that measurement made a distribution channel credible.
5. **Silent failure found in traces:** when the batch command rejected quoted strings, the agent immediately fell back to another distribution mechanism and still got an answer. Without trace review you would never see it.
6. **Case study 2, i18n (build vs buy):**
   - Translation volume rose 272% in H2 FY25, with 20+ languages.
   - Six-week spike, small team, 5 approaches, about 489 blind human reviews. The in-house LQA score was 40 against 30 for the best external vendor.
   - First fix the input: static analysis found about 16k issues in Jan 2025, rising to about 20k by December. They remediated these with AI on an internal large-scale-change platform (AMP), grouping the issues, rolling out incrementally and splitting pull requests into small packages.
   - Then the translator itself: source strings plus per-language style guides go into a prompt, and the model is "replaceable". The context matters more than the model.
   - Human judgment "moves up the stack": human translates and reviews, then AI translates and human approves, now AI translates then an LLM judge, with humans only on what's left.
7. **Process and closing lessons:**
   - **Boundaries:** a small exploration lane was kept separate from committed delivery, with evidence required before asking for scale.
   - **Closing four:** choose your constraint, codify what you can, run evals and confirm behaviour changes, and "expand autonomy only with evidence".
   - **Closing line:** don't ask which model to choose. Ask what organisational knowledge you can turn into a system that agents can use, evidence can improve and humans can trust.


## Mentioned in the talk
ADS MCP, ADS CLI, skills, design.md, A2UI, Rovo Dev CLI, AFM Bench / Agent Bench, AMP (large-scale change platform), Bitbucket Pipelines, NPX, LLM-as-judge, LQA score.
