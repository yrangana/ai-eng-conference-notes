---
title: "Running 100K+ Concurrent Agents: It's Never the Prompt"
speakers: "Harry Nguyen (AI Engineer, insightfactory.ai)"
day: 2
date: 2026-12-08
time: "15:00"
duration: 18
room: "AI Engineering"
summary: "A demo and a production agent system differ only in traffic. At 100K concurrent agents the failures are infrastructure failures (blocked event loops, connection setup, retry storms, exhausted DB connections), not prompt failures."
topics: ["routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/harry-nguyen/"
slides: "/2026/sydney/slides/day2-1500-harry-nguyen-100k-concurrent-a.jpg"
slideCount: 2
partlyFromCaptions: true
links: [{"name": "Harry Nguyen", "linkedin": "https://www.linkedin.com/in/quangdangnguyen/"}]
---
## Summary
A demo and a production agent system differ only in traffic. At 100K concurrent agents the failures are infrastructure failures (blocked event loops, connection setup, retry storms, exhausted DB connections), not prompt failures. The fix is a boring, well-known shape: queue, autoscaled workers, pooled HTTP, a transaction pooler in front of Postgres, and OpenTelemetry everywhere.

## Key takeaways
1. **Async all the way down.** Agents mostly wait on HTTP (LLM or tool RPC). One sync call (`requests.post` inside `async def`, sync DB query, file I/O or sleep) holds the single event-loop thread and stalls every other agent. Check SDKs wrap async properly "under the hood".
2. **Pool HTTP connections.** Every new connection pays DNS, then TCP, then TLS before a token leaves. Reuse a client-side pool; he said it noticeably sped up the whole system.
3. **Four timeouts, not one:** `connect ≤ TTFT ≤ inter-chunk ≤ total`.
   - connect: fail fast on a dead route.
   - TTFT: set per model, as bigger models prefill and decode longer.
   - inter-chunk: his favourite trick; a stalled stream signals a provider fault, but leave slack for tool calls and long reasoning pauses so healthy responses aren't retried.
   - total: a hard backstop, mostly UX.
4. **Classify errors before retrying.** 400/401/403/404: never retry. 429: wait, honour `Retry-After` plus jitter. 5xx, resets, timeouts: exponential backoff with jitter, otherwise thousands of agents retry in lockstep.
5. **Postgres is the bottleneck.** Each DB connection costs RAM on the DB VM, so keep connections few. Put a transaction pooler (PgBouncer) in front: many clients, few connections (slide: 50 requests over 5 connections). Scale reads with replicas (his example: ChatGPT serves 800M users with 50 read replicas on Azure Postgres) and watch replication lag. Hot take: don't cache first. Fix the design (N+1, duplicate work, batching), tune the DB (indexes, pools), and only then cache, because invalidation becomes your problem.
6. **Queue turns spikes into visible backlog.** Without one, an API fans out to 1,000 agents and DB slots, HTTP pool and RAM die together. Autoscale workers (KEDA or cloud equivalents) on queue depth or arrival vs service rate: scale up fast, scale down lazily with a stabilisation window.
7. **Observability.** One trace ID from ingress to provider (spans such as `queue.wait`, `worker.run`, `llm.chat`, `tool.search`, `db.checkpoint`), same ID in every log line, via OpenTelemetry. He also runs an SRE agent with TraceQL/PromQL/LogQL access that posts to Slack when something is wrong before he debugs by hand.


## Mentioned in the talk
PgBouncer, Postgres (Azure, ChatGPT read-replica example), Kubernetes, KEDA, OpenTelemetry, TraceQL / PromQL / LogQL, Slack.
