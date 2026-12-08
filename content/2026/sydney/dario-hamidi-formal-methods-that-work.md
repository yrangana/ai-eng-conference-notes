---
title: "Make No Mistakes: Formal Methods That Actually Work"
speakers: "Dario Hamidi (Co-founder, Amp)"
day: 1
date: 2026-12-07
time: "14:10"
duration: 18
room: "Software Engineering"
summary: "Agents write more code than anyone can read, so you must verify behaviour instead of reading diffs. Formal-methods tools (Lean, TLA+) give you a model that is separate from the system and can drift from it."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/dario-hamidi/"
slides: "/2026/sydney/slides/day1-1410-dario-hamidi-formal-methods-th.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Dario Hamidi", "linkedin": "https://www.linkedin.com/in/dariohamidi"}]
---
## Summary
Agents write more code than anyone can read, so you must verify behaviour instead of reading diffs. Formal-methods tools (Lean, TLA+) give you a model that is separate from the system and can drift from it. His answer is to make the model the code: write the risky lifecycle as **statecharts (XState)**, run it against fakes in a **seeded simulator**, and assert invariants as property tests. The one thing you can't delegate is knowing what you want to be true.

## Key takeaways
1. **Amp's operating stats:** about 99% of the product is written by AI (the 1% is "human taste"), with about 245 commits and 130 deploys a day. They don't use pull requests, and "nothing has exploded". His rule is to stop doing the old thing faster and rethink from zero, because "agents write more code than you will ever read".
2. **Formal methods used to cost a PhD, now they cost a prompt.** But "you have to know what you want to be true". Otherwise you can prove something that is true and irrelevant (e.g. that Claude Code "runs a state machine"). His litmus test for a formal description: can you press a button and see every service that a given service talks to? "Nobody has that button."
3. **"Ceci n'est pas une pipe":** Lean, TLA+ and similar are models, not the system. If you generate code from the model (Lean) the problem goes away, but most people don't. Otherwise you have two artefacts that drift apart. Slide: "a whole zoo" of 22 tools (Lean 4, TLA+, Alloy, Dafny, Z3, Hypothesis, fast-check, Antithesis, Jepsen, Quint, Stateright and so on).
4. **Case study: replacing Amp's billing system in 7 days.**
   - **Before:** per-orb webhooks and API calls, a 90 GiB Postgres events table, and a worker that merges and reorders events. Events arrived out of order and webhooks weren't retried.
   - **After:** the sandbox provider's new single event stream, an append-only BigQuery log, one charge pass reading from a cursor, and charge plus cursor committed together.
   - **Timeline:** model on 30 Sep, simulation viewer 1 Oct, real adapters 2 Oct, shadow charges 3 Oct, compare and explain every difference with ADRs 4–5 Oct, switch everyone 6 Oct, old system off 7 Oct. He says he wouldn't have believed it was possible without statecharts.
5. **Bugs the simulator found before production:**
   - An agent hid a bug by making the fake BigQuery behave "correctly".
   - A lock stayed taken forever if you flipped the active billing process at the wrong moment, so nobody got billed.
   - The JS date parser dropped nanosecond precision, which broke event ordering. Their own parser rejected 29 Feb.
   - A cheaper dedupe query caused 42 double charges; the safe query cost $235 a day; the fix was safe and about $1.
   - The old system never billed checkpoints.
6. **Statecharts, not plain state machines.** A plain `settlePayment` machine is 7 states / 9 transitions; add retries and "pause while network is down" and it becomes 28 states / 75 transitions. Hierarchical statecharts (1980s, Harel) avoid that blow-up. The code is the diagram, so they can't drift. Statecharts orchestrate control flow (Postgres, BigQuery, k8s pods); they don't hold data. XState code is about twice as long as plain TS, but agents write it happily. SCXML ("HTML for your control flow") is a 2015 standard.
7. **Recipe he gave:** pick the lifecycle that scares you; model it as XState with all IO behind ports; fake the world with fault-injecting fakes and a seeded simulator; turn invariants into property tests; run in shadow against the old code and switch when every difference is explained. Adopt one machine at a time, unlike TLA+ or Lean. The same simulator UI wired to production gives a live view with diagrams derived from the code.
8. **Q&A (raw captions):**
   - He uses no formal-verification tools ("statecharts are better"). Get started with Stately's published skills (stately.ai, David Khourshid).
   - Specs cover only what the system needs, i.e. the messages it sends, not the whole API surface.
   - "Don't review the code. If you have to review the code, you're doing it wrong," given a simulation plus property tests.
   - Team alignment: they talk to each other, and Amp is multiplayer, so you can ask it what a colleague is doing. He believes the model used was "Opus of some form" (unsure).


## Mentioned in the talk
Amp (orbs, boxes, "Sandkasten" billing), XState / Stately (skills), SCXML, Lean 4, TLA+, Alloy, Dafny, Z3, QuickCheck, Hypothesis, fast-check, Antithesis, Jepsen, Quint, Stateright, Postgres, BigQuery, Kubernetes, sandbox provider e2b.
