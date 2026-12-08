---
title: "Don't Stop, Won't Stop: Automated Verification of Long-Running Agentic Loops"
speakers: "AJ Fisher (VP Digital Science, Tetratherix)"
day: 1
date: 2026-12-07
time: "13:50"
duration: 18
room: "Software Engineering"
summary: "Coding agents are like a new capable engineer every day, with none of the shared history that a human team keeps. To let them run long unattended, you have to engineer the surrounding system so that the humans, the process and the agents all change together."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/aj-fisher/"
slides: "/2026/sydney/slides/day1-1350-aj-fisher-verification-long-ru.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "AJ Fisher", "linkedin": "https://www.linkedin.com/in/andrewfisher/"}]
---
## Summary
Coding agents are like a new capable engineer every day, with none of the shared history that a human team keeps. To let them run long unattended, you have to engineer the surrounding system so that the humans, the process and the agents all change together. The goal is a "trust factory" rather than a software factory: agents are transient and fallible, and the rules, evidence checks and stop conditions persist.

## Key takeaways
1. **Phase 0, the ordinary loop** (intent → build → CI/tests → human assesses). The first bottleneck is review. Code arrives faster than humans can review it, and passing tests don't prove the right thing was built. The agent can only correct from the feedback it gets, which is mostly CI.
2. **Phase 1, independent critique.** Add review agents (security, QA, UX, adversarial) whose findings loop back to the builder. Example from an internal timesheet app: a review agent found that a manager could approve a week without seeing who had entered the hours or why. The coding agent fixed it and added a test with no human involved. New failure modes: reviewers contradict each other, invent work from assumptions that don't apply, and produce bloated PRs with long threads.
3. **Phase 2, a common definition of good.** Shared "accepted context" that builder and reviewers all reference: intended behaviour, acceptance criteria, architectural decision logs, and system invariants. The agent must show it checked the change against them. Example: a reviewer suggested showing managers more notes history, which would have let a former manager read private notes added after the employee moved teams. It was rejected, and the privacy rule was kept and documented (ADR 0015) and tested. This stopped the problem from recurring. Effort moves to intent: what to achieve, what must stay true, and what comes back for clarification.
4. **Phase 3, external enforcement.** PR descriptions claiming "no invariants affected" are only taken on faith. So the repo enforces the gate: required checks and reviews must be complete, every finding fixed or explained, and **reviews expire**. A clean review on commit A doesn't count after commit B ("no current evidence, no handoff"). This lets larger work units, across several PRs, be handed back.
5. **Costs that remain:** verification is complicated and expensive in tokens and compute, and agents "grow their own bureaucracies" of rules and paperwork. His example stack, surfaced about ten days earlier, was **20 PRs, 21,775 lines added, 26 review rounds**. Output has outrun per-PR review tools.
6. **Design the system to stop.** Test failures and routine review findings should be retried. A contradiction in requirements or a proposed change to an invariant should route to a human (Clarify, then guidance back to Build). "More retries don't settle decision authority." An agent that asks when its authority runs out "is behaving exactly as we want it to."
7. **Getting started:**
   - Find a point where a human nudges the agent.
   - Add the smallest reliable check for it, and define what the agent may do versus what comes back to you.
   - Run it in parallel with your existing process and study the false positives.
   - Update human and agent responsibilities together, because unclear ownership is a new failure mode.
   - He also plugged an Anthropic product launched about a week earlier that automates review and approval (transcribed as "ClaudeChip"), and said it still doesn't replace engineering the context and authority.
   - For stack-level review he is building an open-source tool, **Wayline** (github.com/ajfisher/wayline), which surfaces what changed, what's consequential, which claims have evidence, and where the risk is. It's very early stage.


## Mentioned in the talk
Ralph loop, GitHub PR reviews and CI, ADRs (ADR 0015), an Anthropic review product (as transcribed), Wayline (open source), review agents (security, QA, UX, adversarial).
