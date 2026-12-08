---
title: "Learning to Route: RL, but Not as You Know It"
speakers: "Ben Yi (AI engineer & product leader; ex-Intuit QuickBooks)"
day: 2
date: 2026-12-08
time: "15:40"
duration: 18
room: "Software Engineering"
summary: "Routing a query to one of 76 skills with one big LLM router prompt is slow, inconsistent, brittle and opaque. A tiny learned router distilled from the LLM's correct answers was 17 points more accurate and about 400× faster."
topics: ["routing"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/ben-yi/"
slides: "/2026/sydney/slides/day2-1540-ben-yi-learning-to-route.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Ben Yi", "linkedin": "https://www.linkedin.com/in/benyi/"}]
---
## Summary
Routing a query to one of 76 skills with **one big LLM router prompt** is slow, inconsistent, brittle and opaque. A **tiny learned router** distilled from the LLM's *correct* answers was **17 points more accurate and about 400× faster**. Five fancier reinforcement-learning methods gave **no further gain**. The remaining errors came from **genuinely ambiguous skill pairs** and **broken skills**, especially stale help-article RAG, which "no amount of clever routing will fix". Takeaways: **distillation gets you most of the way**, and **fix the underlying skills**. "Boring basics like clean data and good-quality code might beat the shiny new thing."

## Key takeaways
1. **What's wrong with the LLM router** (a giant prompt listing 76 skills, each with about 3 pages of instructions and examples, plus the user query and user data):
   - **Slow:** 4.4 s before any skill runs.
   - **Uncertain:** the same query gives the same answer only about 90% of the time.
   - **Brittle:** a small prompt change scrambles results ("fix one, break ten").
   - **Opaque:** no confidence signal, so even a terrible best guess gets served to the customer.
2. **Setup: a tiny dual-encoder.**
   - Query tower: bge-small embedding (384) → linear to 256 → L2-normalise.
   - Skill tower: the 76 skill descriptions → bge-small → linear to 256.
   - Policy: a softmax neural net (or plain cosine similarity), about **200K parameters** in total.
   - Framed as RL: state = query, action = 1 of 76 skills, reward = an LLM judge's score plus a golden set.
3. **The baseline that won: behavioural cloning (distillation).**
   - Data: 16,000 simulated eval queries from the daily test sets, **filtered to the cases where the LLM router was correct**.
   - Result: **+17 percentage points more accurate than the LLM router**, and **11 ms vs 4.4 s** (on an M1 with no GPU, and no network hop, so not a strict like-for-like comparison).
4. **Five RL methods all performed the same as behavioural cloning.** The leftover about 12% of errors weren't a learning-algorithm problem.
5. **Root cause 1: ambiguous skill pairs.** "Top 10 customers by spend last month" could defensibly go to the *report* skill (aggregate by dimension) or the *retrieval* skill (pre-aggregated lists). Fine-tuning on 5,000 simulated disambiguation pairs lifted that pair from **69.5% → 73.1%**, but **11% of unrelated queries then started wrongly using those skills**. Net loss, dead end.
6. **Root cause 2: broken skills.** Ranked by correctness, skills ranged from under 50% to about 100%. The highest-volume skill, **help and how-to (RAG over help articles), was only about 65% correct, because the articles were out of date**: engineers shipped features without telling support. This spun off a separate project to update the whole help library. "You can pick the right skill and still get the wrong answer."
   - Caveat: the golden set deliberately over-weights edge cases, so production quality is better than these numbers.
7. **Dec 2026 update: decision models** now cover most of this: low latency, **a confidence score** (so you can fall back when nothing is confident), and reportedly accurate tool selection. He hasn't benchmarked them on this dataset. **Still open:**
   - Broken skills still need fixing.
   - You still need a fallback skill or route when no option is confident.
   - **Raw decision-model confidence isn't calibrated**, so calibrate it yourself.
8. **His "most important AI engineering skill" for Dec 2026** (his self-described unpopular opinion): not prompt, context, memory or harness, but **observe the symptoms → diagnose the root cause → curate the right tools → test experiments to learn whether it worked.**


## Mentioned in the talk
QuickBooks / Intuit · bge-small embeddings · dual-encoder, behavioural cloning and five RL methods (from Stanford Online RL courses) · LLM-as-judge rewards · decision models (Dec 2026).
