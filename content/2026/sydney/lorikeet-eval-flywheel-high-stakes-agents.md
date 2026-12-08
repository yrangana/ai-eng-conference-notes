---
title: "From vibes to a systematic eval flywheel: evals for high-stakes AI agents"
speakers: "Donna Zhou & Rok Stular (Software Engineers, Lorikeet)"
day: 1
date: 2026-12-07
time: "16:10"
duration: 18
room: "AI Engineering"
summary: "Evals are a real flywheel, not a self-improving AI loop. The first turns are manual and hard, every eval makes the next easier, and it stops when you stop turning it."
topics: ["evals"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/donna-zhou/"
slides: "/2026/sydney/slides/day1-1610-lorikeet-eval-flywheel-high-st.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Donna Zhou", "linkedin": "https://linkedin.com/in/donnazhou"}, {"name": "Rok Stular", "linkedin": "https://www.linkedin.com/in/rok-stular/"}]
---
## Summary
Evals are a **real** flywheel, not a self-improving AI loop. The first turns are manual and hard, every eval makes the next easier, and **it stops when you stop turning it**. Donna covered **live evals** (scaling human judgement to production conversations). Rok covered **heavy offline evals** (for changes too big to A/B test on customers). Close: "Evals point you in the right direction, but they don't bring you certainty."

## Key takeaways: live evals (Donna)
1. **Start by reading conversations by hand, lots of them** ("100\*", meaning until the next one teaches you nothing new). Note good or bad, what went wrong, and what it should have done; they used a small vibe-coded tracking app. **Grade from the *first* problem in a conversation**, because later problems usually follow from it. Bring in domain experts (their forward-deployed engineers) and walk customers through conversations.
2. **Then use AI to group the failures and rank them** by business importance and frequency. Build a live grader for whatever ranks top. Their first was ticket analysis.
3. **A live grader is a small script mixing deterministic checks and LLM-as-judge.**
   - Example checks: a fair number of *unique* tickets sampled (Coach once sampled "100 tickets" that were the same ticket 100 times), a sensible date range, live vs simulated tickets chosen correctly.
   - When judging the outcome needs too much business context, **grade data quality as the proxy**.
   - **Pass/fail** keeps it simple.
   - They run on **Braintrust**; even Claude Code locally is a fine start.
4. **Grade the grader:** hand-label a fair sample *without peeking*, then compute:
   - **True positive rate** = both passed / you passed.
   - **True negative rate** = both failed / you failed.
   - **Under 50% on either is worse than a coin flip.** The right threshold depends on whether false positives or false negatives cost your business more.
   - Live evals are too noisy to **gate CI** on.
5. **Keep turning:** the live evals caught a big drop caused by a tool-call change that accidentally included simulated tickets by default. It was easy to spot and fix. They still hand-grade daily, just less.

## Key takeaways: heavy offline evals (Rok)
6. **Some changes are too big to test on customers**, e.g. a new harness. In an offline eval:
   - **The agent: as close to production as possible.** Same code path, model, reasoning settings, system prompt, context plugins, tools and skills, and full database access.
   - **The account: synthetic, with *planted bugs*** taken from manual grading and real production failures. **Don't just ask Claude to plant the bugs**; the results are mediocre.
   - **The grade: what it *did*, not what it *said*.** Check actual database changes, tools called, time and cost per step. Example: testing an SQL read/write tool approach, Coach was "fully positive" about every config change, but **40% of the changes actually broke the account**.
7. **Grading rules:**
   - **Never grade with the agent that built the change**; it scores its own work higher.
   - **Strip the narration and reasoning**, because graders can tell models apart (e.g. by how many sentences start "Let me…") and favour one.
   - **Grade blind:** random IDs, revealed after the last grade. Graders get read-only database access and an **answer key** with 4 levels: **right / partially right / wrong / harmful**. Always include *harmful*.
8. **A stronger model or more reasoning isn't automatically better:**
   - **Same harness, three models:** the model they built for scored **1.8**; a weaker model at about 0.25× cost scored **1.4**; a **stronger model at about 12× cost also scored 1.4**.
   - Reasoning: **low reasoning was best**, none and high were OK, and **extra-high was by far the worst**.
   - "Agent quality is about **80% harness, 20% model**." Expect harness work every time you change models.
9. **What went wrong despite all this (recovered from captions):**
   - A full harness redesign, including a model swap, looked great offline: **about 1/10 the cost, better quality, no harmful outcomes, about 2.4× faster**.
   - In production it lasted **11 hours** before the New York team rolled it back. With real heavy accounts it was **1.7× *slower***, taking 2.5× the steps to dig through orders of magnitude more data. Users cancelled turns, thinking it had broken.
   - Causes: synthetic accounts that were **too small**, and a time-saving shortcut in the evals (skipping Coach's verification simulations) that turned out to be **18% of real production time**.
   - Lesson: get even closer to production, with bigger synthetic accounts and no eval shortcuts.


## Mentioned in the talk
Braintrust · Claude Code · LLM-as-judge · answer keys (right / partial / wrong / harmful) · Lorikeet Coach.
