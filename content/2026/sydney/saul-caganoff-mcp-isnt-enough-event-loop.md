---
title: "MCP Isn't Enough: Why Agents Needed an Event Loop, Not Just an API"
speakers: "Saul Caganoff (Managing Director, Engineering, Deloitte Australia)"
day: 1
date: 2026-12-07
time: "15:30"
duration: 18
room: "Industry"
summary: "Bolting MCP onto a REST API gives agents request/reply (query and update), which covers maybe half of enterprise workloads. The other half is \"something happened, now respond\", and polling over MCP wastes network, context window and tokens."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/saul-caganoff/"
slides: "/2026/sydney/slides/day1-1530-saul-caganoff-mcp-isnt-enough-.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Saul Caganoff", "linkedin": "https://www.linkedin.com/in/scaganoff/"}]
---
## Summary
Bolting MCP onto a REST API gives agents request/reply (query and update), which covers maybe half of enterprise workloads. The other half is "something happened, now respond", and polling over MCP wastes network, context window and tokens. Agents need an **event architecture** alongside MCP, with a control at each stage of Boyd's OODA loop.

## Key takeaways
1. **What they built (Atlas):**
   - First step: an MCP wrapper over the existing REST API, next to the web UI. Agents could create and query entities, a "big win".
   - Second step: every change in the app is published to an **event bus** using the **outbox pattern**. The event is written in the same DB transaction as the change, which gives reliable publication.
   - Any source of change (UI click, REST call, an agent calling an MCP tool) emits an event. The bus can be Kafka or a message queue.
   - Result: two integration paths. **MCP for request/reply, event bus for sense-and-respond.** Slide: "No polling. No wasted inference. No missed deltas."
2. **Why polling is worse for agents:** an MCP poll ("has anything happened since 5 seconds ago?") lands in the context window, so you pay network, context and tokens for responses that are mostly "nothing". No benchmark numbers were given.
3. **Industry gap:**
   - MCP support in enterprise platforms is "near-universal (but new)".
   - Event publication is uneven: some vendors give Kafka streams, others webhooks, and there is **no standard for events** (HTTP standardises request/reply, nothing does for events). Without it you integrate each one yourself.
   - Many vendors are adding embedded agents that sit inside their own event loop, so "headless is not the full answer". He expects a future split between deterministic integration (APIs plus event streams) and agentic integration over **A2A** (agent to agent). A2A support was shown as a question mark.
4. **OODA as the model** (Col. John Boyd, fighter-pilot strategist; the fastest loop wins the dogfight). One control per stage:
   - **Observe:** subscribe to event types, don't poll.
   - **Orient:** identity and lineage (next point).
   - **Decide:** gate before you reason (point 6).
   - **Act:** the agent's own permissions (point 7).
5. **Orient: identity and lineage prevent short-circuits.** When he first hooked an agent up, it saw "customer record created" and didn't realise it was the result of its own action, like a bird attacking its reflection. Events must carry lineage (who made the request, in what circumstances) and the agent needs its own identity. He pointed to SPIFFE and workload identity standards. With MCP request/reply, the agent borrows the user's identity and permissions. An autonomous, event-triggered agent has none to borrow.
6. **Decide: not every event deserves an LLM turn.**
   - Sending each event to a frontier model is expensive. Put a cheap **"System 1" router** (rule, deterministic check or small, fast classifier) in front.
   - It routes to one of: the agent (System 2, the LLM), a workflow (automated action), a human (notify or approve), or drops the event into background context.
   - He noted a new class of small, fast classifiers recently gaining attention for this.
7. **Act: agents get their own permissions.**
   - Tune them to the expected actions, enforced at a gateway.
   - Never inherit the triggering user's permissions or reuse their stored token.
   - Hand off for approval or to a human when more is needed.
   - His point: "an event has no live caller, so there is no one to delegate permissions". Delegating a user's authority is settled; the authority of an event-triggered agent is still open.
8. **Agent-ready checklist (closing slide):**
   - Do your apps publish events?
   - Can your agent frameworks be triggered by events (Kafka, not just webhooks or cron)? "Not many can."
   - Is there a fast decisioning gate?
   - Does each agent have an identity?
   - Are permissions tuned and gateway-enforced?
   - Can an agent delegate authority?


## Mentioned in the talk
MCP, A2A, Kafka / message queues / webhooks, outbox pattern, event sourcing, SPIFFE and workload identity, Boyd's OODA loop, Kahneman's *Thinking, Fast and Slow*, Atlas (Deloitte integration governance product).
