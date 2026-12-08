---
title: "Running AI Coding Agents at Scale: Adopting New Models, Controlling Cost, and Governing What Agents Do"
speakers: "Anthony Ivan (Staff AI Forward Deployed Engineer, Databricks)"
day: 1
date: 2026-12-07
time: "13:50"
duration: 18
room: "Industry"
summary: "Databricks gives coding agents to more than 12,000 staff (engineers, PMs, designers, FDEs, GTM, marketing, ops). Running that is three separate problems: cost without throttling adoption, what agents may access or do, and which models to offer."
topics: ["routing", "safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/anthony-ivan/"
slides: "/2026/sydney/slides/day1-1350-anthony-ivan-coding-agents-at-.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "🔎 Anthony Ivan", "linkedin": "https://www.linkedin.com/in/anthonyivansunardi/"}]
---
## Summary
Databricks gives coding agents to more than 12,000 staff (engineers, PMs, designers, FDEs, GTM, marketing, ops). Running that is three separate problems: cost without throttling adoption, what agents may access or do, and which models to offer. His answer to all three is to **unify telemetry first** (through a gateway), then act on the data: cut hidden waste, use two-tier budgets, gate tools by session history, and pilot new models on a subset of users.

## Key takeaways
1. **The motivating cost story:** one line of code in their internal agent tool (splitting a string on a comma) wasted about **$100k of LLM spend in a year**. The agent kept calling a tool with the wrong input type ("object has no attribute split"), re-read the schema and guessed again. Across several such tool bugs the waste was about **$1.2M/year**, plus human waiting time.
2. **Collect and analyze first.** Custom agents, LLM endpoints, SaaS AI features and agentic tools (Claude Code, Cursor, Codex) all feed one layer of standardized spans, usage and cost metrics and identity attribution. That layer feeds budgeting, adoption analysis and optimization. They use **Unity (AI) Gateway** on the Databricks platform, and he says other tooling could do the same job.
3. **Three sources of hidden waste, and the fixes:**
   - *Tool-call errors:* find them in MCP error logs, including local agent logs. Make tools accept multiple input types, and test tools against several LLMs before wide rollout.
   - *Overkill model:* e.g. Opus 5.5 used for simple sub-agent file edits that Sonnet could do. Expose spend to users where they work (a Claude Code extension shows cost at the bottom of the screen), configure sub-agents on cheaper models, and use smart routers (Unity Gateway Smart Routing).
   - *Goal/topic drift:* a session moves to an unrelated question but you keep paying for the stale context. Detect multiple distinct goals in user messages, warn the user and add guardrails. He called this the hardest to detect.
4. **Two-tier budgets** (a single cap fails: too high misses runaway loops, too low blocks work and pushes people onto personal accounts):
   - Daily limit of roughly **monthly ÷ 20 workdays**, Slack ping at about 90%, one-click bump. It catches long-running loops and resets nightly.
   - Monthly limit as "runway for planned work": **2x, 5x or unlimited manager tiers** that **auto-expire after 1, 3 or 6 months**, then you re-apply.
5. **Agent governance via Unity AI Gateway MCP policies, in three layers:**
   - MCP-server access by user, team or service principal (slide: GitHub MCP allow, Docs MCP allow, Prod DB MCP deny).
   - Subtool toggles (`read_file` and `list_prs` on; `merge_pr` and `delete_repo` off).
   - **Action-aware gating** from session history: `git_push` only after `run_tests`; block `send_email` after `read_pii`.
   - They first built it with Claude Code `PreToolUse` hooks returning allow/deny/ask. They then open-sourced **Omnigent** (launched around July), which tracks past tool actions statefully, enforces policy, and keeps central rules and audit logs across Claude Code, Cursor and custom agents.
6. **Model adoption process.** A new frontier model lands about every 5 days (the slide lists 15 releases from 14 Aug to 18 Nov), so the process has to be standard:
   - **Gateway** the model on day 1 with central routing and rate limits.
   - Release to **opt-in power users and pilot teams, about 500–1,000 people**.
   - Run about **a week and a half**, then decide on telemetry covering adoption and retention, task quality, latency and cost.
   - Judge on cost against quality (a Pareto frontier from an internal benchmark built from Gateway traces of real Databricks coding tasks), not token price alone.
7. **Metrics beyond benchmarks:**
   - *User frustration:* share of sessions with repeated asks (illustrative slide: Model A 18% vs Model B 7%).
   - *Code quality:* share of agent-assisted PRs **reverted after merge**, tracked by background git jobs (illustrative: 14% vs 5%).
   - *Economics:* cost per session for the new model against the current one.
   - Close: unify telemetry; cut waste then two-tier budget; control tools and subtools and know risky actions; pilot users, then "let the data decide".


## Mentioned in the talk
Unity AI Gateway (Smart Routing, MCP Policies), Omnigent (open source), Databricks platform, Apache Spark, Claude Code (`PreToolUse` hooks), Cursor, Codex, GitHub MCP, Slack alerts, models on the release slide (Opus 5.5, GPT-6.x, Gemini 4 family, GLM-5.3, Qwen3.8, Mistral Large 4).
