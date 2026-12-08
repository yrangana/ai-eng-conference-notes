---
title: "Prompts Rot. Keep the Source."
speakers: "Drew Breunig (Cmpnd / DSPy)"
day: 1
date: 2026-12-07
time: "09:55"
duration: 18
room: "Keynote"
summary: "\"Get a meter.\" Drew picks up Shawn's Dutch-electricity-meter point. Your traces record what you actually wanted, through the feedback you gave."
topics: ["evals"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/drew-breunig/"
slides: "/2026/sydney/slides/day1-0955-drew-breunig-prompts-rot-keep-.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Drew Breunig", "linkedin": "https://www.linkedin.com/in/drewbreunig/"}]
---
## Summary
**"Get a meter."** Drew picks up Shawn's Dutch-electricity-meter point. Your traces record what you actually wanted, through the feedback you gave. Skills, prompts and code record the *how* but lose the *why*, so they break when the model changes. Keep your traces and record your intent, and you can rebuild the rest whenever you need to.

## Key takeaways
1. **Desire paths.** A desire path is the dirt track people wear across grass instead of using the paved path. When agents use their defaults, they create these paths. Comments, stray markdown and repeated patterns become precedents the agent then follows. **"Proactive models are always looking for precedent."** He tells people to watch Lauren Tan's talk on this.
2. **Context inertia.** Long-horizon agents narrow down over time. The paper *Scaling Discovery Requires Forgetting* (Shangyin Tan, Berkeley) shows they use fewer thinking tokens, make fewer edits and fixate on their own earlier work. Forgetting resets them. The "Mythos 5.2" system card names "falls in love with its own ideas on long traces" as its top failure mode.
3. **Spec-driven development is a cycle, not a one-way pipeline.**
   - *whenwords* was his library shipped with no code: a spec .md, a YAML file of 700 tests, and an install.md you paste into your coding agent. People still filed issues and PRs.
   - **"You don't know if you have a spec until you implement it,"** because writing the code raises decisions the spec didn't cover.
   - He calls this the SDD triangle: Specs → Tests → Code → back to Specs.
4. **Prompt debt.** His reference-gathering skill is now **82% fixes**:
   - 63% are fixes the agent logged itself, such as subagent timeouts, falling back from a 403 to the Wayback Machine, and wrong arXiv IDs.
   - 19% are fixes he gave it: full text only, never a summary; no synthesis unless asked; never write a source from memory.
   - Only 18% is the original instructions.
   - All of it was tuned for GLM 5.2 in a Hermes harness and **fell apart on GLM 5.3**.
   - Datadog found ~70% of tokens go on system instructions, and 20% of inference calls still go to GPT-4o, whose retirement keeps being pushed back.
5. **Keep four things for each rule: trace → spec → eval → implementation.**
   - Example, rule at line 314: "Never write a source file from model knowledge." It came from a trace where the agent made up a reference list from a book's table of contents.
   - Once you've written down *what* you want, an agent can rewrite the *how* (prompt, code, or DSPy) for each new model.
   - In his skill, many prompt rules have since moved into code.
6. **Memory design.** He showed his reconstruction of Meta's Muse memory system. It keeps dated notes as a running log, plus a **claims ledger** (quote, confidence, supersession) linked to full-text search over traces. That gives the agent a way to look up *why* a decision was made.
7. **Closing slide:**
   - Treasure your traces.
   - Don't assume artifacts encode intent.
   - Codifying intent lets you reimplement when new capabilities arrive.
   - Defining the goal is the hard part of the job.
   - Aside: Claude's web fetch tool returns a Haiku summary, not the full page text. He's annoyed by it.

## Mentioned in the talk
AgentsView (agentsview.io, by Wes McKinney): imports your agent traces into SQLite and adds a CLI · DSPy · *Scaling Discovery Requires Forgetting* (Shangyin Tan) · whenwords · Datadog State of AI Engineering · Hermes harness · GLM 5.2 / 5.3 · Meta Muse memory system · Lauren Tan's talk (desire paths).
