---
title: "Query Before Mutation: Guardrail Patterns for Agents That Touch Production Infrastructure"
speakers: "Jeffrey Aven (Maintainer, StackQL Studios)"
day: 2
date: 2026-12-08
time: "12:40"
duration: 18
room: "AI Engineering"
summary: "Terraform-style plan/apply assumed a human reading the plan and a single writer on a human timescale. With agents as operators, that check disappears and drift becomes the default state, not an exception."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/jeffrey-aven/"
slides: "/2026/sydney/slides/day2-1240-jeffrey-aven-query-before-muta.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Jeffrey Aven", "linkedin": "https://www.linkedin.com/in/jeffreyaven/"}]
---
## Summary
Terraform-style plan/apply assumed a human reading the plan and a single writer on a human timescale. With agents as operators, that check disappears and **drift becomes the default state, not an exception**. His answer is to move from infrastructure-as-code to **"infrastructure as context"**: agents query live reality before every change, assert idempotent intent, and act inside deterministic policy gates.

## Key takeaways
1. **The loop is query → reason → propose → act**, with progressive trust: policy gates and human gates first, autonomy later. It is an always-on workload pointed at a live estate. He stressed "not a chatbot, not a copilot".
2. **Eight requirements (slide list):** query before mutation; idempotent assertions; bi-temporal view; agents as event sources; bi-plane access; policy gates; scoped credentials; recovery paths.
3. **Query before mutation:** "A state file shows what a tool wrote last run. The cloud API shows what actually exists." The agent reads live state on every decision, diffs it against intent, and mutates only if there is drift.
4. **Idempotent assertions and a bi-temporal view.** Agents retry and resume by default, so every call asserts the desired state and a retry is a no-op. Keep "what is / what was / what should be" as separate queryable views (he linked this to Fowler-style event sourcing).
5. **Policy gates replace review cycles.** The gates were budget ceiling, region lock, change rate limit and resource count cap. He pushed **IBAC (intent-based access control)** alongside RBAC/ABAC, and mixed probabilistic and deterministic guardrails: "don't rely on either exclusively". Also tool modes (`safe`, `read_only`) instead of YOLO.
6. **Scoped credentials: "The model proposes. It never holds the key."** Keys stay in the StackQL MCP server process and are scoped to one zone. The model gets one statement it may make, the policy checks it field for field, and "the credential is the backstop if the policy is wrong."
7. **Recovery paths: "Blocked is a decision; failed is an event."** A failed write (e.g. a 429) is re-read and re-asserted. A blocked write is never retried or rephrased: the agent reports the exact statement and stops. Tools should say what is retryable.
8. **Every tool call and mutation is an event** (OpenTelemetry to a collector, an append-only log feeding audit, replay, metrics and reconcile), so "what happened and why are the same record".
9. **Demo:** four StackQL MCP servers (GATE read_only; IAC and SRE `safe`; FINOPS `read_only`) over Cloudflare, AWS and GitHub. All agents share one contract (CONTRACT/ESTATE/INTENT.md, sha256-pinned) and one `gate.ts`. Every write ends as `APPLIED`, `ALREADY SO`, `HELD for a person` or `REFUSED`. The model was `gpt-6-luna` on the OpenAI Agents SDK, and he showed a human elicitation gate before remediation.
10. **Close:** static state was an artefact of slow infrastructure. Agents need safe access to the control plane and the data plane. "Treat cloud APIs as your data layer, not your deployment target."


## Mentioned in the talk
StackQL / StackQL MCP server, Terraform, Pulumi, OpenAI Agents SDK (Responses API), OpenTelemetry, Cloudflare, AWS, GitHub, Martin Fowler's event sourcing, IBAC/RBAC/ABAC, the Agentic AI Foundation (StackQL is a member).
