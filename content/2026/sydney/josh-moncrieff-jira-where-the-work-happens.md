---
title: "Jira, Where the Work Happens: Building for Developers and Their Agents"
speakers: "Josh Moncrieff (Principal Engineer, Atlassian)"
day: 1
date: 2026-12-07
time: "16:30"
duration: 18
room: "Industry"
summary: "Josh says he likes Jira but \"doesn't like going to Jira\". His team at Atlassian is building a very early Jira plugin for the local agentic SDLC that works from inside Claude sessions and \"without sucking\"."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/josh-moncrieff/"
slides: "/2026/sydney/slides/day1-1630-josh-moncrieff-jira-where-the-.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Josh Moncrieff", "linkedin": "https://www.linkedin.com/in/joshuamoncrieff"}]
---
## Summary
Josh says he likes Jira but "doesn't like going to Jira". His team at Atlassian is building a very early Jira plugin for the local agentic SDLC that works from inside Claude sessions and "without sucking". It gives the agent templates, persisted local context, and an end-to-end claim, implement, PR and write-back loop. He stressed it is "not a product pitch" and is not unique to Jira.

## Key takeaways
1. **Format: three live demos on a half-built Snake game**, one per frustration. The plugin is an early access program (EAP), signed up for via QR code.
2. **Frustration 1, agent-written tickets are a mess to read.** A one-line requirement ("R14") becomes a structured draft ticket in an embedded UI that isn't in the main chat thread. It is edited there and published, with no trip to Jira. He optimises for the human reader, not for the agent.
3. **Templates instead of static skills.** A small library of composable section definitions lives in `.jira/templates/task.json`. Sections include Verification (names the test, lint and build commands, and whether tests come first), Out of scope, and Care needed (stop and confirm on auth, permissions, data migrations, public APIs, payments, deletion). Agent-specific guidance sits alongside the structure and is injected dynamically only when needed. This gave "semi deterministic" output and allowed structure to be verified without trusting the agent. The same approach covers work items, pull requests and work-summary write-backs.
4. **Frustration 2, a giant backlog.** Asking Claude "what have I been working on?" via MCP returns "a giant list of largely unstructured stuff". Instead the plugin keeps a locally persisted work trail (only items you touched) plus remembered decisions, and refreshes ticket details from Jira. Claude inferred a parent epic from that history without being told.
5. **Fewer MCP trips and fewer skills.** Project metadata such as work item types and fields is asked for once, then persisted and mapped, and the tool handles the mechanics and validation.
6. **Frustration 3, the work around the code.** One button runs the whole loop: read and claim the ticket, implement and test, verify, publish a PR in his defined structure, and update Jira (comment and status to review). The demo ticket was "Pause and resume with the P key", and a Bitbucket PR was opened. The live demo was shaky ("Claude assured me this was ready; Astra disagreed") but finished.
7. **Q&A:** his team now uses Jira more, because convenience competes with local artifacts. The motivating problem is that agent work is invisible unless it is shared, and an epic defined locally hides conflicts until too late. The "North Star" is shared visibility without the burden. On how this differs from self-built factories, he said it isn't really a factory and doesn't differ much from other platforms, but "optimize for humans as well as agents".


## Mentioned in the talk
Jira, Claude Code and Claude desktop app, MCP, Bitbucket, "Astra" (spoken only, unclear what it is), a custom Jira plugin (EAP).
