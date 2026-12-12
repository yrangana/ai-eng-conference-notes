---
title: "Why Your Coding Agent Forgets Everything"
speakers: "Igor Costa (CEO, Autohand AI)"
day: 1
date: 2026-06-03
time: "10:40"
duration: 20
room: "Keynote"
summary: "Bigger context windows do not give coding agents memory; they need distinct semantic, procedural, episodic and reflective memory, and plain files beat vector databases for storing it."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/igor-costa.php"
slides: "/2026/melbourne/slides/igor-costa-coding-agent-forgets/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Igor Costa", "linkedin": ""}]
---
## Summary
Costa, who reviewed about 75 papers, says agents still lose the thread 10 to 15 messages in, and often ignore AGENTS.md-style rules. He separates four memory types, argues files on local disk are fastest for agent memory, and describes a spawn model where long-running agents pass inherited traits to child agents. He also argues for open, distributed intelligence rather than a few vendors.

## Key takeaways

1. **Context is not memory, and the industry conflates them.**
   - Context windows grew from 4K (Copilot 2021) to 1M, then plateaued on benchmarks.
   - Adding more context doesn't fix forgetting. Agents still lose the thread 10 to 15 messages into a session.

2. **Four memory types matter for coding agents** (he reviewed about 75 papers):
   - *Semantic:* AGENTS.md-style rules of engagement. **"7 out of 10 times, agents don't follow what you write there"**. This is a model limitation, not a prompt problem.
   - *Procedural:* skills, and the collective accumulation of experiences to improve models ("the most social experimentation ever"). Gains between new models are now marginal.
   - *Episodic:* time-aware memory. It is hardest in multi-agent teams: different opinions lead to no consensus, then drift, then collapse. "If you've seen this, shut down your session, you're lost".
   - *Reflective:* adapting from what happened in-session. 3 to 5 startups are chasing this.
   - Unsolved: **memory correctness** (paper coming) and memory as a first-class training signal.

3. **Files beat vector DBs for agent memory.**
   - "Nothing is faster than file reading on your SSD. If someone's trying to sell you a KV or vector database [for agent memory], you're basically adopting SAP. I've benchmarked this."

4. **The "Agent Spawn" paper (his).**
   - It is a genetic-inheritance model for long-horizon agents (48-plus-hour runs).
   - Don't load everything into context. Load the task at hand, reflect, then spawn a child agent with inherited traits and a different opinion.
   - It targets the multi-agent consensus and drift problem.

5. **"Intelligence should be distributed, not concentrated in four players."**
   - AutoHand's open-source coding CLI has about 300K downloads and about 150K daily users.
   - It comes with the "Commander" ADE (agentic development environment), which has collective, shared memory across users.
   - The cost to train your own model has dropped from about $500K to about $500: "own your AI, own the whole stack."

## Mentioned in the talk
- AutoHand CLI (open source), Commander (ADE), "Agent Spawn" paper (unpublished)
- Conductor (Charlie), about 30 to 40 ADEs now exist as a category
