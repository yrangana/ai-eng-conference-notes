---
title: "Slop is a standards problem"
speakers: "David Lewis (Engineering Manager, Nine Entertainment)"
day: 2
date: 2026-06-04
time: "16:40"
duration: 18
room: "Software Engineering"
summary: "Slop is code that's cheap to produce but expensive to verify, and the fix is cheaper verification plus explicit standards: hard rules, measurable thresholds, rubrics and shipping criteria."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/david-lewis.php"
slides: "/2026/melbourne/slides/david-lewis-slop-standards-problem/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "David Lewis", "linkedin": ""}]
---
## Summary
Lewis sees out-of-place code, developers who can't explain their PRs, and model-written tests for model-written code at Nine. Citing the Faros AI Whiplash report, he shows early productivity gains followed by much slower reviews and more incidents. Rather than hoping tools catch up, he argues for cheaper automated verification, more rigour before review such as specs and ADRs, and tiered standards.

## The one-line thesis (his and Claude's definition)
The economics have flipped. Historically, reviewing 10 to 100 lines cost about the same effort as writing them. Now anyone can produce 10 to 1000 times the code, so **the write/verify balance is broken**, and not just for engineers.

## Why he worries (his day job, not his Claude Code alter ego)
- He is "a big adopter of Claude Code" privately (wedging the laptop open to keep agents running), but in his day job at Nine he has **big concerns**.
- Slop means bugs you don't know how to resolve, plus **architectural decisions entering your codebase that nobody agreed on**. "AI kind of decided to do that."
- **Three smells he's seeing in PRs at Nine** (all from well-meaning developers):
  1. **Out-of-place code.** A service is accessed differently than elsewhere, or styling is done differently: "it dropped in Tailwind for you, thank you very much, when you're a SASS group." It looks fine in the PR, but doesn't fit the architecture when you step back.
  2. **Comprehension gap.** Developers put up code they can't actually explain anymore.
  3. **Shallow verification.** Tests are written by the model for code written by the model. "They're just a happy pass," not what you'd write yourself.
- The feared cycle: **volume up, review quality down, codebase degrades, prompt again, more volume.** "It could happen quite quickly unless we take action."

## The data: the Faros AI "Whiplash" report
Telemetry from about **22,000 developers across about 4,000 teams**. The numbers that look great first:
- **+33%** tasks completed.
- **+66%** epics.
- **+210%** tasks involving code.

Then the hidden cost:
- **+157%** median time to first review.
- **+442%** median time to fully merge.
- **+31%** PRs going out with **no review at all**: "This is freaking Yolo Town."
- **+243%** incidents per PR.
- **+54%** bugs per developer ("the worst KPI you could offer people").
- **+480%** lead time (idea to shipped).

## His three options
1. **Pretend the imbalance isn't there.** Bank on "Claude 5 will rewrite your codebase" or a SaaS reviewer catching up. "Doesn't feel like it's quite there yet… you're really just hoping."
2. **Make verification cheaper** (faster and reliable). Use linters, unit tests and visual regression tests, and invest in automation so humans *and* AIs can verify quickly.
3. **Put pressure back at the start of the process.** Add rigor before review: well-labelled commits, the *why* on PRs, **spec-driven development** ("great talk on that earlier today"), and **ADRs in the codebase**.

## Standards, broken into tiers (his core framework)
- **Hard rules (yes/no, die-on-a-hill):** for example, a security scanner flags a vulnerability, so "that is not going anywhere near the codebase. Hard no."
- **Measurable thresholds:** API response time, and **Lighthouse scores** ("I'm a front-end developer until I die… Lighthouse aggregates a bunch of metrics for client-side performance").
- **Rubrics:** "Tanya had a great talk on rubrics yesterday." Define the standard, mark how close you are, and capture when you don't reach it at all. These are **useful for people as well as LLMs.**
- **Shipping criteria:** he was surprised that in Nine's pilots, teams **struggle to define what it takes to get to production**. It tends to be tribal knowledge.

## Mentioned in the talk
- Faros AI "Whiplash" report (about 22k devs and 4k teams): telemetry showing productivity up front and hidden work later. He also referenced a CodeRabbit report
- Claude Code (his personal heavy use)
- Lighthouse (client-side performance scoring); linters, unit tests, visual regression tests
- Tanya Dixit's rubrics talk (companion session, other track, Day 1)
- Practices: ADRs, spec-driven development, conventional and labelled commits
