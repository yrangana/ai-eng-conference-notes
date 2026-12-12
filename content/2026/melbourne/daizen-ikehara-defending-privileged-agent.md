---
title: "Are Your AI Agents Secure? Defending the Privileged Agent"
speakers: "Daizen Ikehara (Principal Developer Advocate, Auth0)"
day: 2
date: 2026-06-04
time: "16:00"
duration: 18
room: "AI Engineering"
summary: "Handing agents the user's broad OAuth token is the core risk; grant fine-grained permissions at runtime with relationship-based access control and strip them after each task."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/daizen-ikehara.php"
slides: "/2026/melbourne/slides/daizen-ikehara-defending-privileged-agent/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Daizen Ikehara", "linkedin": ""}]
---
## Summary
Passing user tokens leaves no audit trail, gives over-broad scopes, and hands everything to an attacker after a prompt injection. Ikehara uses ReBAC (as in Google Zanzibar and OpenFGA) to check relationships to specific objects inside RAG retrieval and before tool calls, so unauthorised data never reaches the model. High-risk actions such as large refunds go to a human approver with enough context to decide.

## The problem: agents inherit too much
- Agents act as **autonomous colleagues, a proxy for the user**. They reason and take actions across system boundaries (send email, write code, book a meeting).
- To do this you typically **hand the user's OAuth token to the agent**, and it calls external APIs **with the user's credentials.**
- Passing user tokens directly has three failure modes:
  1. **No audit trail or impersonation.** Agent actions are indistinguishable from user actions: "it's hard to distinguish whether user did actions or agent did actions… difficult to log and audit when it goes wrong."
  2. **Static, over-broad scopes.** Give an agent "drive.read" and it can read the whole drive. Ask it to summarise an expense report and "the agent can technically read everything… could access the financial records on your drive."
  3. **Stolen privilege on compromise.** If the platform is compromised or **prompt injection happens, the attacker inherits the agent's tokens** and reuses them for other purposes. "This is not a short-lived threat, we've been observing this for the last two years."

## OWASP framing
- **OWASP Top 10 for LLMs, #6 Excessive Agency**: unexpected LLM output turned into real harm via excessive privilege. Three types:
  - **Excessive permissions**: read and write when only read is needed.
  - **Excessive functionality**: the toolbox holds dangerous tools (for example a "super agent" with a `delete_user` tool "just in case").
  - **Excessive autonomy**: "do whatever you want without asking me". Productive but costly.
- **OWASP's newer agentic Top 10 (published about December last year)** adds:
  - **Identity and Privilege Abuse**: "uncontrolled spread of privilege" across sub-agents (sub-agents holding permissions they shouldn't) and in agent-to-agent communication.
  - The need for **independent agent identity**, so you can log and audit what the agent did, not just the user.

## The fix: dynamic authorization with ReBAC
- **RBAC** (groups, users and roles mapped to permissions) is effective at app and API level but **fails on granularity**. "drive.read" can't express "the agent can only read certain documents." Adding attributes leads to **role explosion.**
- **ReBAC (Relationship-Based Access Control)** stores **relationships between an entity and an object** instead of roles mapped to permissions. The question becomes: "does the agent have a sufficient relationship with the specific object?"
- Google uses this internally and published the **Google Zanzibar** paper.

**Authorization model (namespace), from slide:**
```
name: "doc"
relation { name: "editor" }
relation { name: "viewer" }
relation { name: "owner" }
```

**Authorization data as tuples, from slide:**
- Kim is **owner** of `doc:roadmap`
- Ben is **editor** of `doc:roadmap`
- Carl is **viewer** of `doc:slides`

**Query at runtime, from slide:**
- Is `Carl` a **viewer** of `doc:slides`? The engine answers yes or no, and access is granted or denied.

## Where you inject the check
- **Inside a RAG pipeline.** "Usually RAG retrieves data semantically. Then you can inject the ReBAC authorization decision inside this workflow."
  - Check whether the user has a viewer relationship to the retrieved docs. If not, "the data never gets to the model."
  - Authorization filters retrieval, not just the final answer.
- **Inside tool and MCP-server calls.** Before a tool or MCP server executes, check the **agent's** identity. For example, does `agent:Alice` have a `can_read` relationship to `doc:secret`?
  - "The AI agent doesn't have any permission or privilege at the beginning."
  - You grant it on the fly per call, then **strip it after the task executes** (true least-privilege).
- **Human-in-the-loop as the final deterministic safeguard.** In the approval logic, escalate high-risk operations to a human. For example, a refund over a $100 threshold needs manager approval.
  - It is implemented via **CIBA** (Client-Initiated Backchannel Authentication). The manager (Carol, Alice's manager) gets a real message to approve or deny.
- **Approval fatigue.** "First five times I watched what they're asking… after five times, I don't care."
  - So don't ask every time. Have a clear reason to ask, and include as much context as possible in the approval prompt, or it will be rubber-stamped.
  - Q&A reinforced this: humans say yes when context is too limited.

## Demo (support-ticket agent, multi-tenant SaaS)
Side by side: left has no safeguards, right has dynamic authorization.
1. **List tickets.** The no-safeguard side leaks tickets from another tenant ("I'm from Pixel Zero but I see Comfort Zero's tickets", "clearly a severity breach"). The authorized side shows only the caller's tickets. The point: don't expose unnecessary data to the model rather than relying on the model to filter.
2. **Delete ticket.** The no-safeguard side just deletes. The authorized side checks via ReBAC whether the agent can delete, and denies it.
3. **Refund $3,500.** The no-safeguard side just refunds. The authorized side traps it (over $100) and waits for human approval via CIBA.
- Why this beats "let the model guard everything": the model is **non-deterministic**, while ReBAC is **deterministic** because an explicit authorization model and data drive the decisions.

## Mentioned in the talk
- **Google Zanzibar** paper (ReBAC foundation)
- **OpenFGA**, an open-source ReBAC engine, free; the demo was built on it (a QR code linked an implementation guide for "dynamic authorization with OpenFGA")
- **OWASP Top 10 for LLMs** (#6 Excessive Agency) and the agentic Top 10 (Identity and Privilege Abuse)
- **CIBA** (backchannel approval)
- Auth0/Okta's "Auth for GenAI" offering
