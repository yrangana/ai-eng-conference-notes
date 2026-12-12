---
title: "Your Agent Doesn't Like Your APIs"
speakers: "Mike Chambers (Senior Developer Advocate AI, AWS)"
day: 1
date: 2026-06-03
time: "16:30"
duration: 18
room: "Software Engineering"
summary: "Agents waste huge numbers of tokens on granular REST APIs, so tools for agents should be designed around outcomes, like a UI for the agent."
topics: ["routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/mike-chambers.php"
slides: "/2026/melbourne/slides/mike-chambers-agents-dont-like-apis/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Mike Chambers", "linkedin": ""}]
---
## Summary
Mike's live demo answered the same invoice question with about 15,000 tokens through one tool per endpoint and about 50 through outcome-shaped tools. His four principles: outcomes over operations, flat typed arguments, error messages that tell the agent what to do next, and ruthless curation of tool count and response size. For large legacy tool sets, an MCP gateway with semantic tool lookup helps.

## Key takeaways
1. **"Agents we use" vs "agents we build": token-maxxing only makes sense for the former.**
   - For coding assistants and TUIs that people use ("agents we use"), burning tokens to rip through data is fine.
   - But "when we're making agents for other people to use," shipping to "100,000, 200,000 people," token waste is "awful."
   - His thesis: **stop token-maxxing, start outcome-maxxing.**
2. **Live demo of the cost gap.** He pointed an agent at a "perfectly reasonable" REST API (`Acme Accounting`, 12+ granular GET endpoints with opaque IDs) and asked for the "status of the latest invoice for alice@acme.com".
   - The tool-per-API mapping burned **about 15,000 tokens**.
   - The refactored outcome-oriented version answered the identical question in **about 50 tokens**, a reduction of about 300 times.
3. **Agents are not humans, but they want to be. Tools are the agent's UI.**
   - Humans don't hit raw APIs. They use dashboards and UIs.
   - The LLM under the agent was "trained on natural language... so it thinks and behaves sort of like us" and wants to work with data the same way.
   - "The tools that we provide it are essentially the agent's UI."
4. **Four principles for agent-facing tool design:**
   - **#1 Outcomes, Not Operations.** Replace 12 granular tools (`list_customers`, `get_invoice_status`...) with about 5 **coarse-grained, workflow-driven** tools (`get_latest_invoice_status(email)`, `find_overdue_invoices(...)`). Bundle multiple API calls behind one outcome.
   - **#2 Flatten Arguments.** No nested `dict` the agent has to guess. Use clear, typed, constrained, annotated args (`email: str`, `status: Literal["all","draft","sent","paid","overdue"]`, `limit: int = 20`). Every guess costs tokens.
   - **#3 Instructions Are Context.** Error messages should guide the agent.
     - `BAD: raise HTTPException(404, "Not found")`
     - `GOOD: "No customer found with email 'alice@acme.com'. Check the email and try again."`
     - `GREAT: "...Use search_invoices_by_amount() to search by amount range instead."`
     - "It's going to read all of this stuff, and it's going to use this to figure out where to go next."
   - **#4 Curate Ruthlessly.** AWS Prescriptive Guidance targets: **<50 tools per server** (split if more), **<8 params per tool**, **<10KB response size**, naming `domain_noun_verb`. Don't dump all data into context. Tell the agent "the data you want is in this location, go get it" when it wants it.
5. **MCP is the production path. Gateways add scale and semantic tool discovery.**
   - For cloud-scale deployment he would use **MCP behind an MCP gateway with authentication**, and he plugged **Amazon Bedrock AgentCore Gateway** (a fully managed MCP gateway).
   - Key Q&A point: when hundreds of legacy tools genuinely can't be refactored, AgentCore Gateway offers **semantic tool lookup**. This is a tool-discovery layer between the agent and the tools, so the agent retrieves only the relevant ones.
6. **Q&A: the tools-vs-arguments tradeoff is a balance.**
   - Challenged that fewer tools with more args just shifts the burden to the LLM picking arguments, he agreed it's a balance.
   - Well-specified, constrained args stay "well within the bounds of what an LLM can manage inside the agentic loop," but 50 params is a smell.
   - Fastest way to wrap APIs: use a coding agent to help, but first do the business analysis on what outcomes are actually wanted.

## Mentioned in the talk
MCP (Model Context Protocol), MCP Lambda handler (his open-source library, about 25 to 30k downloads per month)
Strands Agents SDK (open source, `strandsagents.com`), used for the demos
Amazon Bedrock AgentCore: Gateway (managed MCP gateway, semantic tool lookup), Identity, Memory, Policy, Runtime, Observability, Evaluations
Kiro CLI / IDE (the "agent we use" in the demo)
AWS Prescriptive Guidance (the <50-tools rule)
