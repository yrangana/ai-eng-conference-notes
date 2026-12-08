---
title: "Tools Before Autonomy: What 800,000 Tool Calls Taught Us About Agentic Evals"
speakers: "Dean Soste (Senior ML Engineer, Canva)"
day: 1
date: 2026-12-07
time: "15:30"
duration: 18
room: "AI Engineering"
summary: "Canva set out (June 2026) to build an autonomous agent that finds and fixes AI-quality bugs. The prototype found, reproduced and fixed 3 production bugs in one session for $8.87."
topics: ["evals"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/dean-soste/"
slides: "/2026/sydney/slides/day1-1530-dean-soste-tools-before-autono.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Dean Soste", "linkedin": "https://au.linkedin.com/in/dean-soste"}]
---
## Summary
Canva set out (June 2026) to build an **autonomous agent that finds and fixes AI-quality bugs**. The prototype found, reproduced and fixed 3 production bugs in one session for **$8.87**. **They didn't ship the agent.** They shipped the **tools** to everyone instead. The value is in **evidence**: tools that let agents (and humans) navigate traces, feedback, prompts, content, experiments and code. "Start with evidence, then tools, then the agent; automate only what proves useful."

## Key takeaways
1. **Three problems in evaluating AI at scale:**
   - How do you know *what* to review without reviewing everything?
   - How do you find the *real* problem across prompts, frontend, backend, content and experiments, when no single person knows every part?
   - How do you fix it *without silent regressions*? Non-deterministic regressions don't turn tests red; they quietly lower quality.
   - Big problems get a team. **"Death by a thousand small potatoes"** is where agents help.
2. **Trust comes from receipts.** An agent's fix is trustworthy when it comes with:
   - a real production trace showing the bad outcome;
   - an offline reproduction;
   - an offline fix;
   - evidence of no regressions.
   - Without those it's a **"slop grenade"**.
3. **Map your evidence graph.** Nodes: traces, support tickets, scores and feedback, prompts, content, experiments and feature flags, code.
   - **Traces point to everything**, which makes them the hub.
   - **Almost everything points to code**, which is where a fix happens or the cause is ruled out.
   - It took deliberate work to make traces the central hub. In **Langfuse** they attach scores (including user feedback), deterministic evals, log levels, tags, prompt and model versions, and experiment metadata.
4. **Tool design principle: "minimal sufficient context."** Every problem has a minimum amount of context it needs (pushing tokens up), and **tokens compete for attention** (pushing tokens down). Their `get_trace` tool shows the pattern:
   - **`fields`:** the agent picks which fields it reads, so it can skim.
   - **`response_size`:** "protects agents from Harry Potter novels", i.e. stops a huge response from wrecking the context.
   - **Response:** JSON `data` (structured and truncated, with nested values collapsed), **deduplicated `defs`**, and **`next_steps`**, which point to related tools and sources. That's progressive disclosure: the important connections in the evidence graph are spelled out for the agent.
5. **Adoption:** launched to about 100 people in June. Everyone was using it within about 2 months, and tool calls grew **2–10× per month**. Trace links shared in Slack climbed sharply.
6. **The biggest win was simply *finding examples* of problems,** not root-cause analysis. Even when the agent's reasoning was wrong, verifiable examples were the value. Second win: **agentic end-to-end tests**. Agents ran whole datasets through feature branches and posted the results and traces in the PR body. That raised trust and made agents more likely to get a PR right first time.
7. **Limits they found:**
   - Agents **ignore evidence they can't access**. Before the experiments connector, they ignored feature flags; afterwards they surfaced stale and conflicting flags.
   - They **conclude too early** when the next step isn't obvious. Fixes: more `next_steps` pointers, plus encouragement.
   - **Cheap, non-reasoning models give rubbish** agentic evals.
   - Agents are **bad at judging real-world impact** unless you define what matters.
8. **Closing case study (recovered from the live captions):**
   - Claude plotted volume against CSAT per workflow and spotted one workflow with low CSAT.
   - It correlated negative feedback with **warning logs on *later* turns**.
   - Root cause: the assistant passed user strings as if they were print-order IDs, a backend service panicked, and users got a placeholder with no feedback buttons. They then took out their frustration by down-voting the *previous* message.
   - Reproduced in prod and fixed the same day. "Writing the fix was the easy part."

## Takeaways slide
1. **Start with the tools, not the agent**, and with the evidence before the tools. If agents can't find it, they assume it doesn't exist.
2. **Test the tools with people on real problems.** "Empowering others beats a slop factory."
3. **Observe how agents use the tools.** They run a separate Langfuse project just for tool-call traces, and improve the tools like any other part of the system.
4. **Automate only what proves useful.** Once stakeholders trust it, automation follows naturally.


## Mentioned in the talk
Langfuse · internal MCP layer (tools: `get_trace` with `fields` / `response_size` / `next_steps`; aggregate and plot tools; experiments connector) · Claude · CSAT · feature flags.
