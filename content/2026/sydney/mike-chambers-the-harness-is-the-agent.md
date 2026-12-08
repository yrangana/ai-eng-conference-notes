---
title: "The Harness Is the Agent"
speakers: "Mike Chambers (AWS, Senior DevEx Engineer)"
day: 1
date: 2026-12-07
time: "10:15"
duration: 18
room: "Keynote"
summary: "He calls 2025 \"the year of agents\" and 2026 \"the year of harnesses\". His formula: model + harness = agent."
topics: ["routing", "sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/mike-chambers/"
slides: "/2026/sydney/slides/day1-1015-mike-chambers-the-harness-is-t.jpg"
slideCount: 3
partlyFromCaptions: false
links: [{"name": "Mike Chambers", "linkedin": "https://linkedin.com/in/mikegchambers"}]
---
## Summary
He calls 2025 "the year of agents" and 2026 "the year of harnesses". His formula: **model + harness = agent**. The harness is everything except the model: the loop, prompt, skills (markdown with progressive disclosure), tools and memory. He claims the loop is "kinda solved" for about 80% of use cases. What's left for you is supplying your own tools, skills and memory, often as a single JSON config.

## Key takeaways
1. **AgentCore "managed harness".** You send a JSON config of skills, tools and memory, and it deploys a production agent. The other parts can be used on their own:
   - **Memory:** stores conversation events and extracts long-term memories in the background for later semantic search.
   - **Gateway:** a managed MCP server in front of databases and Lambda functions, with agent-aware policies.
   - **Optimization:** evals, A/B testing and recommendations, plus CloudWatch "Omni" for agent performance.
   - The `agentcore` CLI (`agentcore create` and deploy) handles infrastructure as code.
2. **Strands (open source) is the base underneath.**
   - The Harness SDK comes in Python, TypeScript, and now **Rust**.
   - `/harness` claims frontier-level performance with **28% lower token cost** on coding tasks; the research is in a blog post.
   - **Box** is a sandbox for any agent, including Claude Code. Its policies take into account what the agent did earlier, not just the current request.
   - Strands also has evals and "Stash".
3. **Small decision models.** *strands-decider-2b* is a 2B-parameter "system one" model for fast, cheap answers to narrow questions about documents and state.
   - It is fully open source: weights, training data and code.
   - AWS says it **saves millions internally**; the slide was titled "Amazon saves millions by replacing Sonnet 4.6 with Strands Decider".
   - The community has built larger versions too, up to 30B, with a v2 out.
4. **Amazon Ergo**, an open-weight frontier model launched at re:Invent last week:
   - 1.1T parameters (MoE, 55B active), 1M context, up to 128K output, about 400 tokens/s on Bedrock.
   - **About US$1 per million input tokens.**
   - Runs on Trainium 3 chips.


## Tools and products named
Amazon Bedrock AgentCore (managed harness, Memory, Gateway, Policy, Optimization) · CloudWatch Omni · `agentcore` CLI · Strands Agents SDK (Py/TS/Rust) · Strands /harness · Strands Box (sandbox) · Strands Decider 2B · Amazon Ergo · Trainium 3 · OpenClaw.
