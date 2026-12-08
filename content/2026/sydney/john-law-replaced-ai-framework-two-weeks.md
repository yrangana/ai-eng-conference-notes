---
title: "We Replaced Our AI Framework in Two Weeks"
speakers: "John Law (Principal Engineer, Accesso)"
day: 2
date: 2026-12-08
time: "12:40"
duration: 18
room: "Software Engineering"
summary: "Accesso outgrew the open-source AI framework (Java, never named) that served as the agent harness for its production conversational agent. In August one engineer replaced it with an in-house framework in about two weeks, using coding agents."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/john-law/"
slides: "/2026/sydney/slides/day2-1240-john-law-replaced-ai-framework.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "John Law", "linkedin": ""}]
---
## Summary
Accesso outgrew the open-source AI framework (Java, never named) that served as the agent harness for its production conversational agent. In August one engineer replaced it with an in-house framework in about two weeks, using coding agents. His view is that coding agents have shifted build-versus-buy toward build for anything core to your product. Humans still own the design, and the team has to work harder to keep shared understanding.

## Key takeaways
1. **Why they left:** they needed pause-for-human-input and faster new-model support. Contributing upstream meant waiting for releases, and their own fork was still "boxed in by their architecture". They considered frameworks in other languages (Python) but expected the same constraints. They already had 1+ year of agent experience, the agent is core to the product, and coding agents made owning it affordable.
2. **Timeline:** work started Tue 11 Aug, merged to main Thu 20 Aug, production cutover Mon 24 Aug (13 days). Bug-fixing took the following week. The result is about 40,000 lines of code.
3. **Process:** ideas extracted to markdown with Matt Pocock's skills (grill-me, wayfinder), a task graph by dependency, parallel sub-agents, then review passes. Two models reviewed the same design: **Opus suggested a lease for crash recovery, while OpenAI ("Sol" on the slide) pointed out their existing DBOS durable-execution stack already covered it**. Parallel sub-agents sharing one directory broke builds, so build and lint had to run sequentially between stages.
4. **Core design: an append-only event log instead of one row per turn.** The old framework stored the whole agent turn in one message row, which needed locks and hacks for parallel tool calls and waiting on a human. Events are User Message, Turn Start, Assistant Message, Tool Call Result and Turn End, and nothing is edited in place.
5. **What the log buys:**
   - **Retry from the failed step:** a 504/429 mid-turn retries only the model call, so the tool result is kept and not re-run (the old framework restarted from the user message). Server restarts resume the same way.
   - **Human-in-the-loop:** a tool call requesting user input ends the turn, no events are appended while it waits, and the answer comes back as a tool result. This is the general pattern for client-side tool calls.
   - **Skill activation as an event**, pinned across context compaction.
6. **Projected views:** one log is projected into a UI view (AI SDK style, tool call as a single part with input and output) and a model view (Anthropic Messages: tool_use plus a separate tool_result). This decouples execution history from the consumers.
7. **Migration and testing:** the API response stayed the same, so migrated conversations were parity-tested byte for byte against historical responses, plus a regression suite (same prompt, same tool calls, compaction triggers). **Bug that escaped:** in the model view the tool result landed in the wrong place on some historical conversations, because the validator only checked the event existed. Lessons: "coding agents are great at generating tests, not great tests". Define invariants for the projected model view and use historical data to find coverage gaps.
8. **Agents over-scope:** they proposed a run registry and sub-agent framework (needed: one writer per conversation plus a tool call), and zero-downtime dual writes (needed: a 15-minute maintenance window, since users are back-office admins).
9. **Team:** nobody reviews 40k lines. A fully AI-generated overview was "100% slop", so he wrote the outline and Claude filled in details. Teammates quiz Claude about the code and the team runs workshops.
10. **3.5 months later:** gains are new models on day 1 (was days to weeks), fixing harness bugs themselves, and features in their own shape. The cost is **"no free updates"**, e.g. code mode and mid-turn steering are now their own work.


## Mentioned in the talk
Open-source Java AI framework (unnamed) replaced by an in-house framework, DBOS (durable execution), Claude Code and Opus, OpenAI models, Matt Pocock's skills (grill-me, wayfinder), Vercel AI SDK message shape, Anthropic Messages API.
