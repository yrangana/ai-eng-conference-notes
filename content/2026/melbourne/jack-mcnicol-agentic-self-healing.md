---
title: "Agentic Self-Healing in Production"
speakers: "Jack McNicol (Lead Agentic Engineer, SuperIT)"
day: 1
date: 2026-06-03
time: "16:50"
duration: 18
room: "Software Engineering"
summary: "Agents can auto-fix production errors only on a healthy codebase with strict back-pressure, and the pull request stays the guardrail they run behind."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/jack-mcnicol.php"
slides: "/2026/melbourne/slides/jack-mcnicol-agentic-self-healing/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Jack McNicol", "linkedin": ""}]
---
## Summary
SuperIT runs scheduled health checks, treats warnings as errors and tests failure states, then triggers deterministic Triage, Discovery, root-cause, Solution and Proof steps from events like Sentry alerts. Stacked review agents and a merge agent handle PRs and tag a human on architectural questions. Scheduling recurring checks instead of running them on every push kept token spend predictable.

## Key takeaways

1. **The dream and the reality.** SuperIT is a 5-person team (FastAPI/React) building "Sparky," an agent deployed to clients to solve real IT issues in production.
   - After adding telemetry and error monitoring, "we started getting a flood of errors... overwhelming the team."
   - The dream: a pipeline that picks up errors, analyzes them over the codebase, deploys a fix, and at minimum drops a PR.
   - **"Spoiler alert: I don't think we're 100% there yet."**

2. **The flow: Health Check → Agents in the Field → Agentic Test → Agent Learnings**, with a feedback loop back to Health Check.
   - Before sending agents to auto-fix, get the codebase into a **"flow state"**: up to date, with no half-finished migrations (for example MVC to DDD) that "trip up the agent."
   - Mid-migration code makes agents move through your repo badly.

3. **Read the agent sessions to find where it goes off-track.** "Where did it go off track, then find its way back?"
   - Running 3 to 4 agents, go back and see: it explored an old part of the codebase, made a wrong tool call, or your `AGENTS.md` is out of date. "Really digging into these sessions helps."
   - Sparky's session telemetry on end-user devices shows where it gets stuck. That signals when to give it a skill, more info, or a human review step.

4. **Back-pressure ("belt and suspenders") plus warnings-as-errors.** Push back where the agent falls over.
   - Use **PostTool checks, fast/strict type checks, property checks and e2e tests. Focus on failure states, not coverage.**
   - "Coverage tells you you tested every function, not *how*... does it check bad data, a 500 error?"
   - **Make every warning fail the build**: "a noisy build teaches the agent that warnings don't matter."
   - Legacy exceptions go in an ignore-log the agent clears over time.

5. **Health check runs on a schedule** (a GitHub Action). It covers:
   - Code debt.
   - **Wiki debt** (a local wiki living alongside the codebase, kept current).
   - Architecture audit (right services/repositories, drift detection).
   - Test-coverage improvement, delivered as a PR.
   - This keeps the codebase "really healthy" so agents operate at peak.

6. **Agents in the Field: three trigger types feed a Review Pipeline and then a Merge Queue.** The triggers are:
   - **Events** (Sentry, Logfire, Linear bug, Slack message).
   - **Recurring** (Dependabot, security scans).
   - **Humans.**
   - The **event workflow is a series of deterministically-connected steps: Triage → Discovery → RCA → Solution → Proof.**
   - "The agent's hypothesis is only as good as the telemetry it has."
   - Triage updates the ticket and priority. Discovery spins off sub-agents to deep-dive. Another agent does RCA, and another proposes the solution. Then the agent must produce **proof** of delivery.

7. **Scheduling over per-event firing controls token cost.** Recurring cron-actions have "lowest urgency, widest blast radius" (update all docs from the last day's PRs, security scans).
   - Real war story: turning on the cursor security checker **on every push produced "a nice big bill after a week"**.
   - Switching to a schedule gave "consistency of token spend."

8. **The PR is the guardrail: "let agents run wild behind it."** Stack reviewers, don't replace them:
   - 3rd-party agent review (they use **Greptile**, "a lot nicer" than CodeRabbit).
   - Security review (Claude Code review or Cursor BugBot).
   - Test suite.
   - Then a **1st-party Merge Agent** (their own Claude Code instance with access to their own skills). It addresses external reviewers' comments automatically and **tags a human when there's architectural disagreement or business-case nuance.**
   - Currently run locally; it will be deployed automatically as confidence grows.

9. **"Make it prove its work": validation is the bottleneck, so compress it.** Quoting Lucas Meijer's "A love letter to Pi": *"Have the agent prove its work in the format that's fastest for you to validate."*
   - Prompt the agent to state how it would prove the fix and deliver that proof (for example Claude generating Playwright videos).
   - It can then self-check, notice it didn't actually fix the issue, and redo it.

10. **The trap and the point.** "Agents multiply what you already have, foundations or debt. Skip the foundation and you get automation confidently making things worse."
    - With **"time to exploit now in hours"** ("are you ready for the mythos/malware wave?"), you need a tight, trusted change pipeline now.
    - The point: **"Stop doing the work AI is now better at, so you can do the work it can't,"** moving engineers up to architectural and product decisions.

## Mentioned in the talk
- Sentry, Logfire, Linear, Slack (event sources)
- Dependabot (recurring and security updates)
- Greptile (preferred), CodeRabbit, Cursor BugBot (3rd-party PR review agents)
- Claude Code (security review and their 1st-party merge agent), Cursor security checker, OpenAI Codex
- ast-grep and custom rules ("cheap deterministic rules first")
- Playwright (agent self-validation, generating proof videos)
- GitHub Actions, merge queues
- "A love letter to Pi" by Lucas Meijer (referenced talk on proving work)
