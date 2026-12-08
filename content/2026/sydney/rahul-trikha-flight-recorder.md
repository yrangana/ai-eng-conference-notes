---
title: "Give Every Agent a Flight Recorder"
speakers: "Rahul Trikha (Principal AI Engineer, Zendesk)"
day: 2
date: 2026-12-08
time: "15:40"
duration: 18
room: "AI Engineering"
summary: "Agents \"don't fail loudly, they fail plausibly\", and they are non-deterministic, so the only reliable evidence of what happened is a stored trace of every execution. Capture the trace once (as OpenTelemetry spans) and it supports debugging, replay, CI regression gates, LLM-as-judge, audit, and cost and fleet analytics."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/rahul-trikha/"
slides: "/2026/sydney/slides/day2-1540-rahul-trikha-flight-recorder.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Rahul Trikha", "linkedin": "https://www.linkedin.com/in/rahult/"}]
---
## Summary
Agents "don't fail loudly, they fail plausibly", and they are non-deterministic, so the only reliable evidence of what happened is a stored trace of every execution. Capture the trace once (as OpenTelemetry spans) and it supports debugging, replay, CI regression gates, LLM-as-judge, audit, and cost and fleet analytics. His line: "If you don't store it, you can't use it."

## Key takeaways
1. **The worked example, Maya's refund:** a customer asked for $89. `issue_refund` timed out, but the payment had already gone through. The agent retried and refunded $178. The trace waterfall showed the duplicate call, and the evaluators on the slide (policy, amount match, safe retry) all failed.
2. **Everything is a trace.** An LLM call (prompt, model, tokens), tool call (args, result, side effect), decision, human handoff, payment (receipt, idempotency key) and reply are all spans on one trace. The slide hub-and-spoke showed eight platform concerns meeting there: models and routing, tools and MCP, durable execution, guardrails, context and memory, multi-tenancy, evals and releases, cost and quotas.
3. **Replay, then gate in CI.** The team added a guard (stop after a refund timeout) and replayed the recorded trace, timeouts included, against the fix. Then they saved the trace as a golden case in an immutable dataset (`refunds-golden`) with a `no_duplicate_refund` evaluator. In the slide's example, prompt v16 replayed over 412 traces and 1648 eval jobs, and the gate was BLOCKED on 3 regressions (no_duplicate_refund 1.00 to 0.00, amount match 0.99 to 0.83, tool trajectory 0.97 to 0.71). A cheaper model with weak tool calling would trip the same gate. The CI scope is metadata and scores only; raw payloads stay put.
4. **Don't sample.** "We can't just say I'm going to store 15% of my logs because the Datadog or New Relic budget is too high." The same input can give different outcomes, so sampling may miss the run that matters.
5. **Zendesk's pipeline:** agent worker, OTel (gRPC/HTTP), collector (shape and batch), ClickHouse as the hot span store (30–40 days, then S3), then a regional API, then an observability UI that stitches views across regions. Data stays inside each regional cluster for sovereignty. They use the GenAI OTel semantic conventions, which OpenAI, Anthropic, Strands, Pydantic and LangChain SDKs support. "Ten lines" of instrumentation set `operation.type`, `service.name`, `account.id` and `execution.id`, plus resource context (tenant, team, product). He said Zendesk runs millions of executions a week; the slide said per month.
6. **The judge is an agent too, and its trace is stored.** The LLM-as-judge example scored a reply 5 times against a pinned rubric (`grounded_reply@v3`), mean 2.0/5 against a pass mark of 4, and split verdicts go to a human. To calibrate the judge, golden cases are compared with human labels. Judge v3 agreed 100%. A cheaper judge v4 agreed only 40% against an 86% floor, so it was blocked: "a judge change is a release too." External, internal and coding agents share one trace contract (identity, context, inputs/outputs, errors, evaluations), with parent spans for execution and span links for related work.
7. **Trust at scale:** scope evidence by team and tenant, separate metadata from raw content, and surface "cannot verify" as its own result (1.8% on the fleet slide). Fleet metrics on the slide, illustrative: 2.4M executions, 99% resolution, p95 7.4s, $0.021 per resolution, 0.6% tool error rate. Close: store every execution, turn evidence into gates, and ask tomorrow's questions of the same trace.


## Mentioned in the talk
OpenTelemetry (GenAI semantic conventions, OTel Collector), ClickHouse, S3, Datadog, New Relic, OpenAI, Anthropic, Strands, Pydantic, LangChain SDK instrumentation.
