---
title: "The Elephant and the Goldfish: Cutting 70% of Agent Token Costs"
speakers: "Tanya Dixit (Google, Forward Deployed Engineer)"
day: 1
date: 2026-12-07
time: "10:55"
duration: 18
room: "Keynote"
summary: "In enterprise Q&A / search agents, about 99% of tokens go on the inner search-and-read loop, not the final answer. Every loop step re-reads the whole conversation from token 0."
topics: ["routing"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/tanya-dixit/"
slides: "/2026/sydney/slides/tanya-dixit-elephant-and-goldfish-token-costs/"
slideCount: 3
partlyFromCaptions: false
links: [{"name": "Tanya Dixit", "linkedin": "https://www.linkedin.com/in/tanya-dixit-computer-vision/"}]
---
## Summary
In **enterprise Q&A / search agents**, about 99% of tokens go on the *inner search-and-read loop*, not the final answer. Every loop step re-reads the whole conversation from token 0. By turn 5 of a routine wiki chat, the prompt reaches **772k tokens** (9.8× growth). Telling the model to "be concise" barely changes the bill.
- **Elephant:** append everything. Costly.
- **Goldfish:** summarise everything aggressively. It drops facts by turn 5.
- Her answer: **think like an elephant** (keep everything, untouched, outside the prompt) and **operate like a goldfish** (keep the working context small).
- **Result:** cost per task went from **$2.42 to $1.10 (−54%) with zero accuracy loss**, or to **$0.60 (−75%) for about −4 points of accuracy**.

## The playbook: three ideas
### 1. Control the context
- **Lossy summarisation fails silently on multi-turn chats.** This is the Spotify Engineering "Shunt" pattern: a hook sends big tool outputs to a cheap worker, which returns a brief of under 500 tokens.
  - Blind 49-query test:
    - 1-turn: tied at 75% accuracy, 72% cheaper.
    - **5-turn: 56% → 40% (−16 points).**
  - Example: an SRE runbook summary silently dropped "MANDATORY: Page SRE Lead within 10 MINUTES".
- **Raw "straitjacket" containment** is Vamsi's Google pattern for coding agents: lock the raw bytes outside the prompt, then let the agent grep or pull exact line ranges. It works for questions answered from 1–2 docs. It **spiked tokens about 50% on broad questions that combine many documents**, because the agent keeps going back to re-read.
- **What worked for enterprise Q&A: a structured external vault. All four parts are deterministic, with no LLM involved:**
  1. Strip tool responses down to the fields that matter for *your* data.
  2. Store the full docs intact in an **in-memory SQLite vault** and give the agent keyword search over it.
  3. Rank how authoritative and fresh each source is, because enterprise docs go stale fast.
  4. One tool call can run several searches in a batch.
  - Result: $2.42 → $1.61, no accuracy loss.
- **Fold between turns:** after each turn, trim the bulky tool outputs from earlier turns. Result: **$1.10, zero accuracy drop.**
  - Folding *within* a turn **raised** the bill because it breaks prompt caching. Only fold *between* turns.

### 2. Control the effort
- **Routing on the query alone failed.** You can't tell from the query whether it needs the smart model.
- **Route after the search instead:** let the cheap model run the first search round, then a classifier decides whether to escalate. She used decision models plus logistic regression. **About 40% fewer tokens.**
- **Run both models when unsure:** the cheap model when confident, the deep model when confident, and **both in parallel for the 30–40% of uncertain cases**, picking the better final answer. This fixes the latency hit from escalating.
- **Cap search rounds:** **75% of tokens were going on unanswerable questions**, where the agent kept searching and never said "I can't find it". A hard cap on rounds gave a big drop.

### 3. Control the proof
- Never ship a cost cut without a **side-by-side comparison** on a **frozen dataset that's refreshed weekly**. Ideas that looked good on the dev set quietly broke in production.
- **39 ideas were tried and 37 rejected; only 2 survived.**
- Gate every prompt, config or harness change: cost goes down or stays flat, and accuracy stays flat.
