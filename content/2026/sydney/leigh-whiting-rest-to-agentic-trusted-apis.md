---
title: "From REST to Agentic: Trusted APIs in the age of AI"
speakers: "Leigh Whiting (Principal Engineer, Atlassian)"
day: 1
date: 2026-12-07
time: "16:00"
duration: 18
room: "Leadership"
summary: "Trust grows with API usage, and a vendor shouldn't throw it away when agents arrive. Put MCP in front of the existing API as a new trust boundary, so agents inherit the same permissions, performance and data-sovereignty contracts."
topics: ["safety", "people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/leigh-whiting/"
slides: "/2026/sydney/slides/day1-1600-leigh-whiting-rest-to-agentic-.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Leigh Whiting", "linkedin": "https://www.linkedin.com/in/leigh-whiting-47177ba7/"}]
---
## Summary
Trust grows with API usage, and a vendor shouldn't throw it away when agents arrive. Put MCP in front of the existing API as a **new trust boundary**, so agents inherit the same permissions, performance and data-sovereignty contracts. Then consolidate and optimise *behind* that boundary, guided by how agents actually use it. Machine-native systems like Teamwork Graph end up in the same loop.

## Key takeaways
1. **Humans and agents use APIs in opposite ways.**
   - Humans: guided by the UI, predictable paths, small digestible payloads, and everything "ends at a pair of eyes" (boards, dashboards).
   - Agents: goal-driven, unpredictable call paths, highly parallel, fatter payloads, and they list and search to explore.
   - A human-built REST API is therefore a poor fit for agents as it stands.
2. **The options for migrating an existing API, as he judged them:**
   - **Build new:** trust is not inherited. Customers must trust the agent *and* a new implementation.
   - **One MCP tool per endpoint:** trust is inherited, but the tool bloat is unworkable. Cloudflare counted about 2,500 endpoints, which would take 1.17M tokens to expose, more than any context window.
   - **Intent sidecar** (an agent beside the API that turns intent into calls): Atlassian declined, because Anthropic and others already build that harness.
   - **Code-execution sandbox** (an agent writes code against a typed SDK): rejected. Enterprise customers refuse to run vendor binaries, and Jira has no strongly typed SDK. He did note that code makes data-mapping deterministic and maths reliable.
   - **Federated GraphQL gateway:** Atlassian already has a large GraphQL service, but it has the same surface-size problem and is verbose, so the context bloats anyway.
3. **What Atlassian chose, in four steps:**
   - **Wrap:** an agent-friendly MCP meta-interface in front of the existing REST. It is *not* a 1:1 tool mapping. An agent gets no more power than a human already has, under the same security and data controls.
   - **Adopt and observe:** customers come to trust the MCP boundary.
   - **Consolidate and optimise behind it:** build new agent-shaped APIs where the usage data justifies it.
   - **Repeat continuously:** usage patterns shift again with each new frontier model.
4. **Tool-bloat controls, "in Atlassian MCP v2":**
   - **Tool search:** deferred loading, with the agent discovering tools on demand.
   - **Progressive disclosure:** argument and response detail only when needed.
   - **Tool grouping:** for example, the Confluence create/edit tools load without the hundreds of Jira, Bitbucket and JSM tools.
5. **He was honest about the drawbacks.** The MCP layer gives a boundary you can iterate on quickly, but it still leans on capability designed for humans (resource-based rather than goal-based). Agent goals and REST endpoints can fail to line up, which shows up as underperformance.
6. **Let usage drive the consolidation:**
   - Sequential tool use, with the same chain of calls every time, becomes one call.
   - Search done only to inform a request becomes one aggregated endpoint.
   - Worked example: creating a Jira work item. Custom work types, per-type fields, mandatory fields and custom values mean an agent needs a lot of discovery first. Atlassian is moving towards a single "pre-work" endpoint that returns all the create-time metadata at once.
7. **Teamwork Graph:**
   - A common ontology of nodes and edges across Atlassian and third-party tools. He said it holds about 250B objects, and you can try it at teamworkgraph.com.
   - Its purpose is cross-product context retrieval in the cloud, so your LLM doesn't solve the graph problem on every run by stitching together separate MCP servers.
   - Only about 10% of the room had heard of it, which he used to show that trust must be earned when you build new.
   - It puts MCP in front of an agent-first API as a trust boundary, the same pattern as Jira.


## Mentioned in the talk
Jira, Atlassian MCP v2, Teamwork Graph (teamworkgraph.com), Confluence, Bitbucket, Jira Service Management, GraphQL, Cloudflare's endpoint-and-token analysis (white paper), Claude/Anthropic (as the intent-harness builders), Grokbot (MC anecdote).
