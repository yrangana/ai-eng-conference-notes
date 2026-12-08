---
title: "One harness for every coding agent: swap models and runtimes without rewriting"
speakers: "Ananya Roy (Staff AI Architect, Databricks)"
day: 1
date: 2026-12-07
time: "13:10"
duration: 18
room: "Software Engineering"
summary: "Claude Code, Codex, Cursor and the rest each ship their own \"body\" (loop, tools, memory, skills, MCP, guardrails, UI), and your setup gets locked inside one of them. Lift the control plane (history, rules, sandboxes, sharing, routing, UI) into a meta harness above the agent harnesses, so the harness is the part you swap and the layer above is the part you keep."
topics: ["code", "safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/ananya-roy/"
slides: "/2026/sydney/slides/day1-1310-ananya-roy-one-harness-every-c.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Ananya Roy", "linkedin": "https://www.linkedin.com/in/ananya-roy-87705133/"}, {"name": "*The first part of the transcript is the tail of the previous talk in this room, Jack Rudenko's \"Dependency hell is back\"", "linkedin": ""}]
---
## Summary
Claude Code, Codex, Cursor and the rest each ship their own "body" (loop, tools, memory, skills, MCP, guardrails, UI), and your setup gets locked inside one of them. Lift the control plane (history, rules, sandboxes, sharing, routing, UI) into a **meta harness** above the agent harnesses, so the harness is the part you swap and the layer above is the part you keep. She presents it as "a pattern, not a product", with **Omnigent** (open source) as one way to try it.

## Key takeaways
1. **Sam's bad Tuesday (the framing story)**, ending in: 1h 40m moving setup between harnesses, 1 bug shipped that one review missed, 2h of Claude Code idle while the laptop slept, **0 rules actually enforced**.
   - Moving house: rename CLAUDE.md to AGENTS.md, re-add 6 MCP servers one at a time, port 12 skills, paste context by hand. He gave up and went back.
   - Claude Code wrote 612 lines and 12 tests, then reviewed itself ("looks good"). Thursday: expired login tokens accepted in production. "Same blind spot, twice."
   - Session died when the laptop slept at 60% done; sharing meant three screenshots in Slack.
   - A README prompt injection plus a new package led to a push to main despite a system prompt saying "Never push to main". "Nothing enforced it."
2. **Harness anatomy:** model plus agent loop, tools, context/memory (CLAUDE.md, history), skills + MCP, guardrails, and an interface. Combine / Control / Collaborate is the pitch.
3. **Omnigent architecture:** interfaces (terminal, native apps, REST API, web, mobile) sit on a **server** (history, policies, catalog, MCPs, skills, artefacts) at `localhost:6767`, or a self-hosted team server, or a managed service (Databricks). A **host/runner** with sandbox and reliability executes on your laptop or a cloud VM (Modal, Daytona, Databricks). A common API fronts the harnesses (Claude Code, Codex, Cursor, Pi, "+14") and custom YAML agents (Claude Agent SDK, OpenAI Agents, Ollama, vLLM).
4. **One tool call end to end:** UI message is saved by the server, the runner hands it to the harness, the harness asks to run a shell command, the **policy engine returns allow / ask / deny** (ask can go to your phone), then it runs in the sandbox and the result goes to every screen and to history.
5. **Combine:** `omni claude` then `omni codex` carries the same sessions and rules ("1 min" vs 1h 40m); "Clone Session → Codex" brings the whole conversation. A **Polly** feature forks a session so a *different vendor's* model reviews each change and leaves the merge to you. In the demo scenario, Codex found the token-expiry bug that Claude missed.
6. **Collaborate:** share a session read-only (live messages, commands, diffs) or edit / `omni attach` (can approve actions on your machine, so trust matters). Run on a cloud VM so closing the lid doesn't stop it.
7. **Opening segment (the tail of Jack Rudenko's talk) is not hers**; her own aside: training videos don't change team tool use, only one-to-one pairing works.


## Mentioned in the talk
Omnigent (open source meta harness), Polly, Claude Code, Codex, Cursor, Pi, OpenCode, Kiro, Gemini CLI, Copilot, Goose, Devin, Aider, Cline, Amp, Kimi, Qwen Code; Modal, Daytona, Databricks; Claude Agent SDK, OpenAI Agents, Ollama, vLLM; CLAUDE.md / AGENTS.md; MCP.
