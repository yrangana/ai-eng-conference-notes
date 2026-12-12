---
title: "From Zero to Production: How 15 Engineers Shipped a Production LLM Product with AI Coding Tools"
speakers: "Michael Zhang (Principal ML Engineer, MYOB)"
day: 1
date: 2026-06-03
time: "13:50"
duration: 18
room: "Software Engineering"
summary: "MYOB shipped an assistant over customers' own books by starting narrow and read-only, rolling out in gated stages and layering security throughout."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/michael-zhang.php"
slides: "/2026/melbourne/slides/michael-zhang-myob-zero-to-production/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Michael Zhang", "linkedin": ""}]
---
## Summary
Michael Zhang's small team built hero questions in one domain, with golden answers from accountants as evals and a one-config kill switch. Security came in eight layers, including an intent classifier, deterministic checks before the LLM, rate limits and pen tests before each rollout step. They filtered tools by entitlement, capped reasoning loops that overloaded a legacy API, and used AI coding heavily.

## Key takeaways

1. **The product and the constraint.** A chat and voice AI assistant *inside* the MYOB product suite. It answers a business owner's questions over **their own books** ("what is my profit last month?", "how long of a runway do I have?").
   - It is not a general bot: it refuses "what's the weather".
   - Built in **under six months by a small team, now serving tens of thousands of users behind a feature flag.**
   - Framing question: *"How do you ship an LLM into a product where being wrong is expensive?"* It is a regulated industry, and "the price of going wrong is high."

2. **Learning 1: start narrower than you think.**
   - They did not build a do-everything agent, a general copilot, write actions in v1, or full feature coverage.
   - They did build a small set of **hero questions scoped to one domain**, classified paths (**denied, general, in-domain**), only domain-relevant tools passed to the agent, **read-only with clear sourcing**, and a small set of **golden answers for eval**.
   - *"Narrow scope is what makes everything else possible. Bounded cost, bounded latency, bounded hallucination surface."*

3. **Learning 2: progressive rollout earns the right to scale.**
   - Week 1 was small (feature flag), then a broader beta, then wider once green, then GA "when the data says so."
   - Each step was gated on: error rate flat, latency flat, guardrails clean, platform sign-off, pen-test remediation closed.
   - The **kill switch is one config change, no deploy**: "we've used it". The blast radius is small by design.
   - He admitted causing an outage of about 30 minutes in the first month. The cost was small *because* only about 10 internal users were on it then.

4. **Learning 3: security is the architecture, not a feature (defense in depth, on purpose).** Eight layers:
   - (1) Scope and topic lock via an intent classifier.
   - (2) Advice boundary: information, not advice.
   - (3) **Model chosen for injection resistance.**
   - (4) Infra-level filters in **BLOCK mode, IAM-enforced**.
   - (5) Input length cap (smaller attack surface).
   - (6) **Deterministic language stack before the LLM.**
   - (7) Per-user sliding-window rate limits (cost guard).
   - (8) Output sanitisation (XSS, leakage, injection).
   - **Multiple rounds of external pen testing**, one before each cohort step ("book the test before you build, more than once"). Another kicks off this Friday.
   - A key domain guardrail: give insight but **never financial advice** (no super product recommendations, no actionable financial suggestions). It was tuned repeatedly against an eval dataset.
   - The approach is a hybrid: **off-the-shelf AWS guardrails (tuned) plus in-product self-built checks.**

5. **Learning 4: the model is probabilistic, so the approach to safety can't be.**
   - Read-only first.
   - **Eval from day one, with golden answers from real accountants and bookkeepers as the north star.** The question to them: "If your client asked you the same question, what would your answer be? And using our product, how would you get there, show us the steps?" Those expert steps became the agent workflow.
   - Layered controls (infra, agent, tool output), "not one big prompt."
   - Rule: ***"When in doubt, ask the user, not the model."***

6. **Learning 5: respect the legacy boundary and negotiate the interface.**
   - The agent (modern, graph-shaped state, cloud model) pulls source data from a legacy **Ledger Data API**, often via **MCP**.
   - **Entitlement check:** verify roles and entitlements before exposing a tool, cache aggressively, and "filter the toolset, not just the answer."
   - A failure mode: on vague "tell me more" follow-ups, the agent went into "detective mode" and hit **10 or more APIs**, causing latency and load the org wasn't ready for.
   - It was fixed in parallel by **two solutions on purpose**. The agent team limits reasoning-loop depth in their own deploy. The data-API team fixes the root cause at the gateway on their timeline. "Be a good corporate citizen."
   - Result: greatly improved P50, with P95 and P99 still being watched.

7. **Learning 6: AI-assisted coding is the actual force multiplier (for the unglamorous bits).** Across the lifecycle:
   - **Cursor** (daily IDE) and **Claude Code** (long-running refactors, ADR drafting).
   - Custom agent skills (codified review checklists), and AI code review as a first pass before a human.
   - Eval and prompt traces as first-class artefacts.
   - Concrete win, **dual-stack frontend parity**: an agent reads the source-of-truth implementation, learns the target stack's conventions and produces the port, and humans review the diff. "Days of work into hours."
   - They also used **SpecKit** to re-architect v1 (single-intent) into a **deep-agent framework** that handles multiple intents concurrently. This came from a timeboxed spike now heading to production.

8. **Learning 7: bias to action, reversible by default.** The decision matrix:
   - Reversible and low impact: just ship.
   - Reversible and high impact: ship behind a flag (flag, cohort, kill switch).
   - Irreversible and low impact: quick async doc.
   - Irreversible and high impact: write an ADR.
   - "No meeting where a video share + doc would do."
   - Timeboxed spikes: "negative finding is a good finding."
   - **Playbook handed to the next team:** narrow the scope before narrowing the model; ship behind a tested kill switch; pen test before the cohort, not after; read-only until you've earned the right; treat the existing interface like a colleague; use AI to ship AI at every layer.

## Mentioned in the talk
- MYOB AI Assistant (the product) and the MYOB stack
- Cursor, Claude Code
- SpecKit (spec-driven re-architecture)
- A "deep agent" framework with graph-shaped state
- MCP (Model Context Protocol), used to call the Ledger Data API
- AWS Guardrails (off-the-shelf, tuned) plus in-product custom checks
- Ledger Data API (internal legacy system)
- ADRs, golden-answer evals, prompt and eval traces, intent classifier
