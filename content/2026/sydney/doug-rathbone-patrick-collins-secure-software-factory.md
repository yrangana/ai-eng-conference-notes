---
title: "Inside Dovetail's Secure Software Factory: risk-tiered code review when everyone ships"
speakers: "Doug Rathbone (VP of Engineering, Dovetail) & Patrick Collins (CEO & Co-Founder, Dam Secure)"
day: 1
date: 2026-12-07
time: "13:10"
duration: 18
room: "Industry"
summary: "AI coding agents tripled Dovetail's PR volume, and human review became the bottleneck. They fixed it in two steps: first risk-tiered review, then auto-approval (the \"Fastlane\" bot) for low-risk PRs."
topics: ["safety", "code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/doug-rathbone/"
slides: "/2026/sydney/slides/doug-rathbone-patrick-collins-secure-software-factory/"
slideCount: 6
partlyFromCaptions: false
links: [{"name": "Doug Rathbone", "linkedin": "https://www.linkedin.com/in/dougrathbone/"}, {"name": "Patrick Collins", "linkedin": "https://www.linkedin.com/in/patrickcollins1/"}]
---
## Summary
AI coding agents tripled Dovetail's PR volume, and human review became the bottleneck. They fixed it in two steps: first **risk-tiered review**, then **auto-approval** (the "Fastlane" bot) for low-risk PRs. The second step only works because a security harness (Dam Secure) was bolted on to supply the missing *trust*. Their argument is that SOC 2 asks for consistent controls, not a human reading every line, and that "trust has to be engineered, not prompted."

## Key takeaways
1. **The problem, in numbers:** PRs merged per week rose **3x** between January and June 2026 (Datadog data). About **1 in 4** PRs are now opened by agents (self-healing bots). Time spent reviewing **doubled**, which Doug put at roughly **$1M a year in headcount cost**. Dovetail has also inverted its product cycle to "demo the memo": prototype first, then iterate in the open, which produces many small PRs. Industry figures cited: agents start 40%+ of GitHub PRs (up from 17% in March), and time-to-merge rose 49% after teams adopted agents.
2. **Risk tiering:** a custom Claude review bot, built with custom prompts and evals, rates each PR's blast radius.
   - **Low risk:** the author gives it a once-over and ships it (LGTM).
   - **High risk:** the author walks the change through with a reviewer.
   - **Always high:** permissions, payments and infrastructure.
   - They ran the bot for a couple of months to build confidence before changing team policy. Monthly review time fell from **10 hrs (June) to 3 hrs (October), a 70% cut**. The volume is creeping back up again from November.
3. **Reframing SOC 2:** it asks for changes to be *authorised, tested, reviewed (matched to risk) and evidenced*. It never says "a human must read every line". Doug's point was that even before AI you could auto-approve against a consistent rubric such as static analysis. Three things still had to be true before they would auto-approve: trust that changes are safe, low false positives, and historical proof.
4. **Why the first security bot failed:** Claude Security Review was "mixed, or just noise". Engineers replied with comments like "these are local test scripts and this is fine." Patrick's numbers for a one-prompt harness (Opus 5.5 plus "scan for OWASP Top 10", no verifier): it finds **1 in 4** real vulnerabilities (SAST finds 1 in 10) at **4x the cost**, with a false-positive rate **3x too high** and no severity or owner on findings. Full-scan runs were quoted at about 3 hours and $200.
5. **Dam Secure's harness, built up step by step:**
   - **Verifier:** a *different* model tries to disprove each finding, then writes a **unit test per finding** ("prove it"), then assigns a CVSS severity with an SLA. The disprove step alone gives about 15% fewer findings.
   - **Multi-repo context:** repos are grouped per app and scanned in a hardened sandbox.
   - **Ten specialist sub-agents** per PR: access control, auth and sessions, injection and code execution, business logic, files/URLs/parsers, crypto and secrets, security config, AI and agent security, failure handling and logging, dependency scans.
   - **Per-language, per-agent model routing:** 13 models benchmarked with recall from 15% to 70%, scored on cost, time, effectiveness and false positives. Their example: a .NET access-control check and a TypeScript secrets scan would use different models.
   - **Owner routing:** service catalogs (Datadog, Port, Backstage), CODEOWNERS and git history, with autofix by Codex or Claude Code.
   - **A "Security Knowledge" store** (cloud context, threat model, crown jewels, design docs, dismissal facts, runtime logs) grows with every fix and dismissal. Cloud context alone gave **18% fewer urgent findings**. The full stack gave **44% fewer Highs and Criticals**.
   - **Reported recall:** Dam Secure 70%, DIY prompts 25%, rule-based SAST 15%.
6. **Fastlane (auto-approve), three gates:** the PR is rated low risk, has no open security findings, and does not touch payments or infra. If all three pass, the PR is auto-approved. It has run side by side with manual review for a couple of months, and they plan to roll it out and become one of the first SOC 2-tested Australian companies doing AI auto-approvals. Slides claim **about 40% of PRs** reach auto-approve safety.
7. **Outcomes and the surrounding agent loop:** velocity is 3x, ops load is down about 80% (self-healing agents mean fewer pages), and security trust is the highest it has been. The loop has nine to ten agents and one human gate: Pit Stop (dependency patching), Sentinel (post-merge security sweep), Tempo (consistency audits), DB Patrol (slow queries), Blink (slow pages) and Sentrypede (Sentry bugs). Their closing lessons: software is cheap, so review is the bottleneck; automation is a trust and safety problem, not a compliance problem; trust is engineered, not prompted.


## Mentioned in the talk
Claude Code Review / Security Review bot, Claude Opus 5.5, Dam Secure, Fastlane, Pit Stop, Sentinel, Tempo, DB Patrol, Blink, Sentrypede, Datadog, Port, Backstage, CODEOWNERS, Codex, Snyk, Semgrep, SOC 2, CVSS, GitHub Octoverse 2026, Chen & Stratton (Harvard 2026), Microsoft Threat Intelligence (Oct 2026).
