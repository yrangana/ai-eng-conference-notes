---
title: "How Canva built an Agentic Support Experience using Langfuse Observability"
speakers: "Sergey Iakovlev (Lead ML Engineer, Canva); Sahil Bahl (Senior ML Engineer, Canva)"
day: 1
date: 2026-06-03
time: "17:10"
duration: 18
room: "Software Engineering"
summary: "Canva runs its AI support on traces and layered evals: offline sets, shadow runs, narrow LLM judges, human QA and live metrics."
topics: ["evals"]
highlight: false
officialPage: ""
slides: "/2026/melbourne/slides/sergey-iakovlev-sahil-bahl-canva-support-langfuse/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Sergey Iakovlev", "linkedin": ""}, {"name": "Sahil Bahl", "linkedin": ""}]
---
## Summary
Sergey Iakovlev and Sahil Bahl describe moving from logs to traces in Langfuse, which let non-engineers tune prompts. They built async PII redaction, trace sampling and enrichment with late signals like CSAT, and plan anonymisation so production traces can become eval data. Their judges are many and narrow, calibrated against humans and watched for trends rather than single scores.

## Key takeaways

1. **PII handling is two distinct stages, and the anonymization stage is what unlocks production traces for evals.**
   - They built async PII *redaction* first (`HI [REDACTED]`), deliberately out of the runtime path: "we don't want a reduction to affect the runtime of our systems, so we had to build that pipeline ourselves."
   - It is "semi-deterministic, a deterministic component and an [LLM]-driven component."
   - On the roadmap is the bigger prize, **Data Anonymization**: the pipeline `Production trace (raw) → Redact ([REDACTED]) → Anonymise (John → Bob) → Eval dataset (safe to use)`.
   - The goal stated explicitly: "we want to go the next step where we can anonymize the data so that we can then use these traces safely... for our offline eval."
   - Redaction makes traces *safe to store*. Anonymization makes them *safe to reuse as eval data* without losing realistic structure.

2. **From logging to tracing: traces become the shared language.**
   - "Logging is designed for deterministic code... time-ordered, flat, grep-friendly" and breaks down for non-deterministic AI systems that "fail quite silently."
   - AI tracing gives "structured by causality events" with latency, cost, tokens and models as first-class citizens.
   - Takeaway #1: "Traces became the language we speak. Cross-team debugging collapsed to 'send me the trace ID.'"

3. **Langfuse prompt management lets non-engineers tune the system.** GitHub "provides rigor" but couldn't meet their need to let non-engineers tune prompts (for example French-language replies an English-speaking engineer can't tune).
   - Langfuse links traces to prompts ("we know which prompt is exactly responsible for which failure in the trace").
   - It gives a single source of truth.
   - It enables quick rollouts.

4. **Three things they had to build on top of Langfuse:**
   - **Async PII redaction**, kept out of the runtime path.
   - **Trace sampling.** "90% [of traces] are not going to be that useful," so they offload traces to a separate DB and sample (focus on automations, escalations, issues) to avoid paying to capture everything.
   - **Trace enrichment.** Attach late-arriving signals (CSAT scores, resolution, human QA) that occur *outside* the trace, sometimes "one day after the trace has been captured," via an independent async job.

5. **Layered evaluation = breadth + depth + impact.** Five layers, looped for every change:
   - **Offline evals:** a ground-truth dataset of 150 labelled tickets (escalate or autosend), shipping if accuracy meets a threshold. A non-eng PM drove improvements from 82% to 98%.
   - **Shadow runs:** new prompts run alongside live traffic with zero user impact, about 10k traces/day. This solves cold-start by seeding offline datasets.
   - **LLM-as-a-judge:** 20+ evaluators, 30k+ traces/day, always on.
   - **Human QA:** a weekly sample, where SMEs catch what judges can't.
   - **Live metrics:** CSAT, escalation rate, A/B tests, "the ultimate verdict". A 12pt CSAT drop in Week 5 was caught as an anomaly, root-caused in Langfuse, and fixed in Week 6.

6. **LLM-as-a-judge best practices.**
   - Use **many narrow judges**, one per criterion (Compliance Risk, Escalation, Response Quality, Voice & Tone) to add diversity and reduce self-bias.
   - A separate model "grades output against a rubric".
   - **Calibrate against human review** ("only as good as its alignment").
   - **Watch trends, not snapshots.** A downtrend in the Escalation Judge (79.8%, still passing the 75% threshold) is an early regression signal.
   - Roadmap **AutoEvals:** Claude Code as agent harness plus Langfuse MCP runs an unattended autocalibration loop. The steps are define dataset and scorers, run and score, agent diagnoses failures, agent commits a new prompt version.

## Mentioned in the talk
- **Langfuse** (tracing, prompt management, LLM-as-judge, datasets, MCP)
- **Claude Code** as agent harness for the AutoEvals autocalibration loop
- Langfuse MCP server
- Internal systems: "Help Assistant" (10M+ interactions/mo, latency/cost-optimized) and "AI Ticket Resolution System" (100k+ tickets/mo, reasoning/quality-optimized)
- Scale figures: 260M+ MAU (goal 1B), about 10M to 15M support requests/mo, 30k+ judge traces/day, 10k+ shadow traces/day
