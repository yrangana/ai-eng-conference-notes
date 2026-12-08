---
title: "Does This Agent Make My Context Look Big? Right-Sizing AI Architectures for Production"
speakers: "Hamish Songsmith (Head of Applied AI, Silicon Quantum Computing)"
day: 1
date: 2026-12-07
time: "16:30"
duration: 18
room: "Leadership"
summary: "Monolithic vs multi-agent isn't a matter of taste: \"let the constraints draw the boxes.\" SQC wanted agents to drive a scanning tunnelling microscope (STM) whose tip is one atom wide. Breaking the instrument costs \"tens of millions of dollars\", so an off-the-shelf do-everything agent (OpenClaw, Hermes, Claude, ChatGPT) was ruled out at the first test."
topics: ["people"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/hamish-songsmith/"
slides: "/2026/sydney/slides/hamish-songsmith-right-sizing-ai-architectures/"
slideCount: 6
partlyFromCaptions: true
links: [{"name": "Hamish Songsmith", "linkedin": "https://www.linkedin.com/in/hsongsmith"}]
---
## Summary
Monolithic vs multi-agent isn't a matter of taste: **"let the constraints draw the boxes."** SQC wanted agents to drive a **scanning tunnelling microscope (STM)** whose tip is one atom wide. Breaking the instrument costs "tens of millions of dollars", so an off-the-shelf do-everything agent (OpenClaw, Hermes, Claude, ChatGPT) was ruled out at the first test. Name your constraints out loud ("zero risk doesn't exist… you will accept risks"), enforce each at the strongest level you can afford, and size your agents to match. Multi-agent graphs fail too, just differently.

## Key takeaways
1. **Start with your constraints.** Everyone has them: "or your wife will have constraints for you at some point". In an organisation, make risk decisions *out loud*. Driving an STM is a craft (tips go blunt invisibly, things drift, vibrations interfere), which made "can the AI drive it?" hard.
2. **Five ways to enforce a constraint, weakest to strongest:**
   1. Post-train it out: expensive, still only "probably", and not possible with Claude or Codex, which pushes you towards open weights.
   2. Ask nicely in the prompt: probabilistic.
   3. **Hook the tool call:** code blocks specific calls. Deterministic.
   4. **Remove the tool:** it can't call what it doesn't have.
   5. **Remove the path:** agents are persistent and will find a CLI that reaches the instrument even if they were never told about it, so make sure no route exists.
3. **Every constraint has a price:** time to deliver, capability over time, maintainability. A monolith gives fast time-to-value but carries risk with it; splitting it up puts engineering time before value.
4. **Four problems that pushed them off the monolith:**
   - **Safety:** physical actions have no undo, so hard limits sit outside anything the agent can manipulate, in **both software and device firmware**.
   - **Cost:** "optimising for all is expensive". As one agent takes on more jobs and more eval suites, teams keep upgrading the model (Sonnet → Opus → Fable) because only the top model passes *everything*. Then the top model runs nearly every request, even ones that don't need it.
   - **Security:** "it reads the internet and it holds the controls". An agent that pulls arXiv papers and also drives the STM mixes untrusted input with actuation. **Least privilege:** whatever reads untrusted input shouldn't act on the world without a check.
   - **Traceability:** a monolith blurs perception, planning and control into one transcript, so it's hard to explain decisions for compliance. A fix in one prompt can break two other behaviours. Splitting adds *seams* where you can apply control.
5. **The agent spectrum:** monolith (every tool, every key; flexible, hard to bound) → orchestrator plus specialists → micro agents (a few tools, one narrow job; predictable and testable). "Most of the time you'll end up in the middle." Micro agents let you **run open-weights models on-prem**, so research keeps going if Anthropic or OpenAI go down. Competing with Google and IBM, not disrupting productivity matters.
6. **Version 2 architecture:**
   - **planner**: frontier model, decides what's next
   - **instrument agent**: narrow tools, typed commands
   - **human**: approves anything irreversible
   - **interlock**: plain code with hard limits, not a model
   - **STM**
   - **image checker**: a small, cheap vision model
   - The loop runs autonomously overnight. "The worst it can do is burn tokens", and that's already handled by running a small on-prem model.
7. **Graphs fail too:**
   - **Lost in handoff:** sub-agents miss the *why*.
   - **Coordination tax:** latency and glue code.
   - **Brittle plumbing:** change one schema and several agents need updating.
   - **Eval sprawl:** every agent needs its own eval set.
   - **Cascading hallucination:** in a study he cited, one agent misclicked and decided the whole computer was broken, and the other agents agreed ("you're so right").
8. **Their platform in practice:**
   - All agent triggers, human or agent, go through an **agent gateway**.
   - Instrument and control systems sit behind an **MCP proxy with per-agent access configuration**.
   - The gateway routes to **sovereign providers, local models and frontier models**.
   - That control layer is what lets people's own Claude Code agents use the STM safely.


## Mentioned in the talk
STM (scanning tunnelling microscope) · OpenClaw · Hermes · Claude / Sonnet / Opus / Fable · ChatGPT · Codex · arXiv · agent gateway · MCP proxy · open-weights on-prem models · an unnamed Sydney multi-agent study (cascading hallucination).
