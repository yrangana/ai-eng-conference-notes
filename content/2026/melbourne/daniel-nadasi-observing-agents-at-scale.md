---
title: "Agent Observability: Monitoring and Understanding Agents at Internet Scale"
speakers: "Daniel Nadasi (Principal Engineer, Google)"
day: 1
date: 2026-06-03
time: "15:30"
duration: 18
room: "AI Engineering"
summary: "To watch tens of thousands of agents, Google logs at the framework once, then fills gaps at the LLM and tool endpoints."
topics: ["safety", "evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/daniel-nadasi.php"
slides: "/2026/melbourne/slides/daniel-nadasi-observing-agents-at-scale/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Daniel Nadasi", "linkedin": ""}]
---
## Summary
Daniel Nadasi says the hard part is finding every agent, not instrumenting one. Google hooks its standard agent frameworks so every run is logged automatically, then logs server-side at its own LLMs and tools, passing an agent ID through to deduplicate. The same payload of prompts, tool calls, scopes and IDs serves security, debugging and governance, though data retention and log volume remain open problems.

## Key takeaways
1. **The problem is fleet-scale, not single-agent.** The hard challenge isn't instrumenting one agent. It's "how do you set up observability so that you know what all of these agents are doing in parallel at the same time across thousands or tens of thousands of agents?"
   - Google is "absolutely lousy with agents... they're just everywhere," and those agents are "categorically doing many bad things."
   - Daniel's own entry point was **security**, but he stresses the same data serves debugging, compliance and governance, end-user transparency, and ML retraining ("closing the agentic loop").
2. **One common observability payload covers every use case.** Whatever the motivation, the same core data is retained per agent run:
   - the prompt and the chain of thought
   - the **tool calls**
   - the **permissions and scopes the agent had access to**
   - timestamps and the sequence of events
   - a canonical set of identifiers (conversation ID, agent ID)
   - Solving it once for security solves it for debugging, governance and the rest.
3. **The enumeration problem: agents that can't be found can't be observed.** Echoing Jeff's earlier talk, "an agent is essentially a loop glued to an LLM and glued to some tools."
   - In a "billion line code base" it's very hard to disentangle agentic code from general production code.
   - Anyone can click a button in an agentic dev UI, grant scopes, paste a system instruction, and ship a "fully autonomous" agent.
   - For security, gaps are fatal: "it only takes one" nefarious agent.
   - The constraint is to do this **without crushing yourself under a mountain of data** and **without onerous process**. Pointedly, no "200 question questionnaire" (a nod to Hamish Songsmith's governance talk) to register an agent.
4. **The "Well-lit Path" is the secret sauce: instrument the framework, once per framework.** Google's load-bearing advantage is uniform dev ecosystems.
   - Developers aren't free to pick arbitrary platforms or frameworks, so "for every possible software engineering problem... there's only a handful of typically recommended ways of doing it."
   - Since an agent is loop plus LLM plus tools, there are **three places to log: the loop level, the LLM level, and the tool level.**
   - At the loop level, hook the agent framework (for example **ADK**). Every time the framework is instantiated company-wide, it auto-logs the trajectory, metrics (tool-call counts, agent ID) and full traces via standard tracing, canonicalizes them, and lands them in a central data store.
   - *"The incredibly load bearing piece is that we are doing it once for each framework, not once for each team, and not once for each agent."*
   - Teams accept it because "you're gonna get it for free... automatic... easy". They get better security, observability and debugging that they never had to prioritize.
5. **"Filling the Gaps": instrument endpoints in decreasing order of fidelity.** Malicious or creative users won't use the recommended workflow, so the framework hook isn't enough.
   - Each of the three layers can be logged on the **receiving side** or the **calling side**.
   - Because Google runs its own LLMs and owns the corporate services and tools agents call, it can log **server-side** at the LLM and the tools. This is the highest-fidelity anchor.
   - The key engineering task: **pass the agent ID through from loop to tool so logs can be deduplicated**, then unify them into the same format in the data lake.
   - Without an own LLM, fall back to **calling-side endpoint anchors**: outgoing HTTP/RPC connections from production or corporate workstations.
   - Fidelity drops down the ladder, but coverage approaches "close to 100% of possible agents."
   - End state: a data lake that can detect things like the **lethal trifecta**.
6. **Controls multiply observability. Aim for 80 to 98%, not 100%. Data volume is the looming problem.** "Limiting the number of ways in which people can do things is very load bearing."
   - If a given LLM or outgoing connection type is blocked, it no longer has to be observed, or it is observed only to validate that the control holds.
   - On targets: "you will never get to a 100%, but you can get to 80% very, very easily... and you can get to 98% very, very easily" via diminishing-returns increments.
   - Caveat 1, **data protection:** "if you're logging anything by default, that's data retention," which "can be ill advised" or violate user expectations, so have the right conversations upfront.
   - Caveat 2, **data volume:** when "people are running 200 coding agents at the same time," the log space explodes.
   - Google is "just at the start of that journey... coping for now" and may return next year with the solution.

## Mentioned in the talk
Google ADK (Agent Development Kit), an example agent framework with logging hooks
Google Cloud and Google DeepMind (flagship sponsors)
Office of Cross-Google Engineering (Daniel's team)
The lethal trifecta (concept, Simon Willison's framing: untrusted content, private data and external communication) as a detectable threat
Standard distributed tracing methodologies, central data store and data lake
Referenced talks: Jeff's ("agent = loop + LLM + tools") and Hamish Songsmith's (governance, the "200-question questionnaire" anti-pattern)
Google products shown as the agent surface area: Search, YouTube, YouTube Music, Gmail, Maps, Photos, Calendar, Chrome, Drive, Cloud
Claude Code, named as an ad-hoc agent-building tool
