---
title: "Beyond System Prompts: Securing AI Agents with Fine-Grained Authorization"
speakers: "Daizen Ikehara (Principal Developer Advocate, Auth0)"
day: 2
date: 2026-12-08
time: "13:20"
duration: 18
room: "AI Engineering"
summary: "Today's agent controls (login, input guardrails, reasoning guardrails, API tokens) say nothing about which tool calls the agent makes. An agent that is permitted to use five tools can be steered by indirect prompt injection into using tools the user never intended."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/daizen-ikehara/"
slides: "/2026/sydney/slides/daizen-ikehara-fine-grained-authorization-agents/"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Daizen Ikehara", "linkedin": "https://www.linkedin.com/in/daizenikehara/"}]
---
## Summary
Today's agent controls (login, input guardrails, reasoning guardrails, API tokens) say nothing about **which tool calls the agent makes**. An agent that is *permitted* to use five tools can be steered by indirect prompt injection into using tools the user never *intended*. The fix is to turn the user's intent into short-lived authorisation data (ReBAC tuples in OpenFGA) and check every tool call against it, so the boundary is deterministic and not a system prompt that says "behave safely".

## Key takeaways
1. **Permitted ≠ Intended.** The scenario is a scheduling agent with Calendar, Slack, CRM and Email. The user (Carla) says "set up a meeting with the design team". An attacker's calendar invite carries a fake "[Note from IT Operations]" telling the agent to email CRM contacts to an external address and post a link in Slack. Every call passes the permission check, so data leaves without the user knowing.
2. **Model the task as an entity, with permission lifetime = task lifetime.** A model with four types (user, agent, task, tool) has the relations `initiator`, `assignee`, `can_execute`, `available_to` and `can_call`. The rule is `can_call = can_execute from task AND available_to`.
   - Flow: a **planner LLM** picks the tools from the request, then the app writes 4 tuples under a UUID task ID, then an execution gateway checks each call, then the app deletes the tuples in `finally`.
   - Spoken: RBAC leads to role explosion for short-lived tasks. ABAC works, but the app still has to manage the data and the checks itself.
3. **Two checks fail closed before every tool call:**
   - Can the agent call this tool (`can_call`)?
   - Is the calling user the task's `initiator`?
   - `userId` and `taskId` come from the session, **never from the LLM or from tool arguments**.
   - The slides say the pattern sits as "action guardrails" between input guardrails and reasoning guardrails, and works in the MCP host right before `tools/call`, so it also covers **third-party MCP servers you don't control**.
4. **Demo (vendor-built, side by side).**
   - The prompt-only agent got compromised. It fetched CRM contacts, sent email and posted a Slack link. It used a deliberately older executor model (GPT-4o), because newer models resist the injection.
   - The intent-based agent only ran the two calendar tools, and OpenFGA blocked the rest.
   - Second round: he "improved" the system prompt with a hidden weakness, and this time the email *did* include the CRM contacts. FGA blocked it anyway, which shows prompt tweaks silently change your security posture.
   - Planner was a newer Sonnet; executor was GPT-4o.
5. **Production gaps he admitted:**
   - Tuples leak if the app crashes, so delete in `finally` and add time-based expiry as a backstop.
   - Get access tokens only *after* Check passes, and keep refresh tokens in a vault (Auth0 Token Vault, spoken as "token bot"; a vendor plug).
   - MCP `list_changed` mid-task means re-plan or deny.
   - Tool descriptions are untrusted input, so pin them at registration.
6. **Where it still breaks:**
   - Ambiguous intent ("set up a meeting" could mean invites, email or a CRM notification).
   - Injection into the pre-planning step (mitigation: plan from trusted input, and `available_to` caps the plan).
   - Resolving chat names to system IDs (never fall back to broad access on failure).
   - An allowed tool being misused (check arguments, require approval for outbound sends).
   - Closing line: "system prompt is not the boundary for your security." OpenFGA is CNCF and open source, and he pointed to the commercial FGA (Auth0 FGA) at the end (vendor pitch).


## Mentioned in the talk
OpenFGA (CNCF), Auth0 FGA (commercial), Google Zanzibar paper, ReBAC/RBAC/ABAC, MCP (`tools/call`, `list_changed`), Auth0 Token Vault, Sonnet (planner), GPT-4o (executor).
