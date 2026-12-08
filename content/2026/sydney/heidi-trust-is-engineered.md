---
title: "Trust is engineered, not granted: why we focus on verifying before background coding agents"
speakers: "Vivek Katial & Belen Garcia Fava (Engineering Lead, Applied AI; Head of Engineering — Heidi Health)"
day: 2
date: 2026-12-08
time: "15:00"
duration: 18
room: "Software Engineering"
summary: "Code is now free; verification is the constraint. Heidi built Hubert, an internal swarm of review agents with authority to approve PRs into main without a human, and earned that authority by replaying past incidents and running shadow mode first."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/vivek-katial/"
slides: "/2026/sydney/slides/day2-1500-heidi-trust-is-engineered.jpg"
slideCount: 2
partlyFromCaptions: true
links: [{"name": "Vivek Katial", "linkedin": "https://www.linkedin.com/in/vivekkatial"}, {"name": "Belen Garcia Fava", "linkedin": "https://www.linkedin.com/in/belugarciafava"}]
---
## Summary
Code is now free; verification is the constraint. Heidi built Hubert, an internal swarm of review agents with authority to approve PRs into main without a human, and earned that authority by replaying past incidents and running shadow mode first. Trust comes from verified outcomes, not from reading every line.

## Key takeaways
1. **The pressure:** merged PRs rose 11.8x (333 in four weeks in Apr 2025 to 3,927 in Nov 2026) while engineers grew about 3x (about 30 to 100+). Human review became the backlog, and clinicians use the product live, so they couldn't trade review for speed. Heidi runs about 3M patient sessions a week.
2. **Four decisions:** (1) bet on frontier models for code generation and build no in-house coding agent; (2) own verification, since it depends on your product's behaviour; (3) earn trust before authority, with incident replays and 300 PRs in shadow mode before Hubert approved one; (4) keep humans on risky calls, as Hubert approves PRs, not releases, and a failed gate routes to a person.
3. **Results:** about 32% of weekly PRs auto-approved, 11,000+ auto-approved merges, zero SEV-1/2 incidents traced to them.
4. **Architecture:** a GitHub app webhook on PR open triggers 5 deterministic checks plus 10 adversarial agents (correctness, test quality, medical device regulation, compliance, access control, flag safety, design system, event analytics, scalability and others). A comment manager agent consolidates overlapping findings. Rule: all pass means approve, any fail means block. Temporal orchestrates; each agent runs in its own Modal sandbox with warm per-repo caches. Latency is bounded by the slowest reviewer (about 6 min), then the comment manager (about 3.5 min).
5. **Evals from known failures:** it started as a GitHub Action running the Claude Code agent SDK and a Google Sheet of 15 incident-causing PRs, mined from incident.io. A Temporal replay workflow checks out the culprit base commit, reapplies the exact PR diff in a network-isolated sandbox with side effects off, and runs the reviewer. The dataset is versioned in Databricks.
   - They score whether it blocks and whether it identifies the right failure facts.
   - Runs are repeated and consistency is measured with `pass^k` (the slide showed 4 blocks and 1 pass over 5 runs).
   - `agent_sha = model × thinking type × skill × image_sha of backend × dataset`, so every result maps to a reproducible reviewer.
6. **Eval ops:** a dashboard per gate shows precision, recall, evaluated vs current dataset version, and stale status. Test quality showed precision 0.80, recall 0.40 ("below floor, stale"). Analysis, not running evals, is the bottleneck. Evals enable cost/recall Pareto choices, such as swapping the harness for the correctness gate only. Hubert was decoupled from the Claude Code SDK, with help from Google, to run on other harnesses.
7. **Failure modes and metrics (from captions):** blocking PRs created agent fix loops. One PR went 18 review rounds, ending with 21 new tests and 18 test findings. The fix is a cap of about two reviews. Lagging metrics (DORA change lead time, failure rate, time to restore, build times) reveal "agent slop" late. Proactive measures such as guideline adherence and codebase entropy are an open R&D area. They also classify whether a human or an agent replied to Hubert's comments, since humans are more likely to say it's wrong, so the feedback signal is better.


## Mentioned in the talk
Temporal, Modal (sandboxes), Claude Code agent SDK, opencode harness, Google (harness generalisation help), Databricks (versioned eval corpus), incident.io, GitHub app and Actions, Kubernetes, SWE-bench Verified (Opus 4.5 80.9% on slide), Stack Overflow Developer Survey 2025, DORA metrics, `pass^k`.
