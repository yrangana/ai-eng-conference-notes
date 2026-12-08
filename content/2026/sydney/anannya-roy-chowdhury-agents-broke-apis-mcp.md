---
title: "My Agents broke APIs"
speakers: "Fixing Multi-Agent Systems with MCP — Anannya Roy Chowdhury (GenAI Developer Advocate, AWS)"
day: 1
date: 2026-12-07
time: "13:10"
duration: 18
room: "AI Engineering"
summary: "Agents fail differently from humans on APIs: a timeout, an expired token or a schema change doesn't just break a call, it triggers retries that bloat context and multiply cost. MCP helps by standardising the connection, but the real fix is a \"fail fast, fail free\" layer in the host that catches failures with cheap deterministic checks before the LLM is asked again."
topics: ["safety", "structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/anannya-roy-chowdhury/"
slides: "/2026/sydney/slides/day1-1310-anannya-roy-chowdhury-agents-b.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Anannya Roy Chowdhury", "linkedin": "https://www.linkedin.com/in/royanannya/"}, {"name": "*The start of the transcript is the tail of the previous talk, Jack Bear's \"Your website is a terrible API\"", "linkedin": ""}]
---
## Summary
Agents fail differently from humans on APIs: a timeout, an expired token or a schema change doesn't just break a call, it triggers retries that bloat context and multiply cost. MCP helps by standardising the connection, but the real fix is a **"fail fast, fail free"** layer in the host that catches failures with cheap deterministic checks *before* the LLM is asked again. Her closing line: "assume everything will fail... design so it doesn't matter."

## Key takeaways
1. **The failing baseline:** a naive REST-tool game ran 15 turns (slides say 40-turn timeline), burned almost 3 lakh (~300k) tokens, and Harry still lost. Six failures were found:
   - Echo lost: timeout after a write.
   - Cloak wore off: 401, token expired.
   - Map redrew: tool schema changed (yes/no became 1/2).
   - Context explodes: 429 / bloated tool context from too many tools.
   - Gates slammed: service restart.
   - A second path: the fallback tool wasn't equivalent.
2. **Cost model:** `tokens × agents × turns × retries × schemas × context`, with **9-100x overhead** once a failure cascades across agents (bad state, then a planner replays context, then an actor retries, then a reviewer vetoes too late and rolls back).
3. **Fail Fast, Fail Free ladder** (slide with latencies): constraint check 0.2 ms, entropy gate 0.5 ms, schema validation 0.3 ms, safety + authz 1 ms, resilience layer ~2 ms, all **$0**. Only then "the meter starts": LLM inference ~3,000 ms at ~$0.008/call, API call ~500 ms, retry ~3,500 ms. An "entropy gate" example: you can't find a cancellation/refund answer in the rebooking-policy category, so don't search it.
4. **Four concrete fixes (patterns shown as code):**
   - **Token expired:** single-flight `TokenManager`, refresh at 80% of lifetime; on 401 refresh and retry once *only if replay-safe*; on 403 stop, never widen scope; reject audience-mismatched tokens (get a target-specific one). "Availability is never a reason to weaken authorization. The model never sees a credential."
   - **Server restarted:** separate connection from task. Reconnect is stateless (any instance); a **task ledger in DynamoDB** (workflow_id, step_id, operation_id, checkpoint, attempts; outcome PENDING/UNKNOWN/COMMITTED/FAILED) restores the work. Persist intent + expected postcondition before the call, verify after.
   - **Ambiguous write:** stable `operation_id = stable_id(hunt_id, step_id)`; on timeout call `get_operation(op_id)`: COMMITTED, then resume; NOT_FOUND, then replay the same id; UNKNOWN, then stop and escalate. "Idempotency is only real if the service that owns the write enforces deduplication."
   - **Guardrails:** retry_limit 2; loop detection (A-B-A in a 3-action window); ceilings of $0.50/session, 1,024 tokens/call, 4,096/turn; all servers open-circuit means hand to a human; alerts on breaker open, refresh failures, schema changes, 429 rate, duplicate writes > 0.
5. **Trace fields:** error class, handler, retries, idempotency key, state version before/after, and `traceparent` carried in MCP `_meta`.
6. **Target architecture:** agents, then a host-side "FFFF" layer (governor + breakers, ledger + reconcile, tool catalogue + validate, durable task state), then MCP clients with schema validation, then API Gateway (OAuth 2.1, limits), then MCP server A (primary) and B (failover), with DynamoDB for state.
7. **When to use MCP:** multiple agents share tools, schemas change often, dynamic discovery, building a platform. Direct APIs for a single agent with 1-2 stable tools or one-off integrations (though she said a critical single-agent app should still use MCP). Pitch: M×N connectors become M+N. "The cheapest failure is the one you prevent."


## Mentioned in the talk
MCP (host / client / server; tools, resources, prompts), AWS Bedrock (Sonnet 4.5), Strands agents, FastAPI, DynamoDB, API Gateway with OAuth 2.1, React UI with SSE.
