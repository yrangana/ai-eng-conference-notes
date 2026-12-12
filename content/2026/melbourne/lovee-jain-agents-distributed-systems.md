---
title: "AI Agents Are Distributed Systems"
speakers: "Lovee Jain (Senior Software Engineer | Google Developer Expert | AWS Community Builder)"
day: 2
date: 2026-06-04
time: "16:40"
duration: 18
room: "AI Engineering"
summary: "Once an agent calls several tools across deployment models and protocols, it is a distributed system, and it fails the way distributed systems do."
topics: []
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/lovee-jain.php"
slides: "/2026/melbourne/slides/lovee-jain-agents-distributed-systems/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Lovee Jain", "linkedin": ""}]
---
## Summary
Jain built a postcard agent on four MCP servers and then wrapped it behind an orchestrator via A2A. The failures she hit were classic ones: upstream dependency drift with cryptic errors, errors attributed to the wrong component, partial failures without idempotency, and four separate auth contexts to manage. Her advice is to treat these as old distributed-systems problems, starting with versioned tool contracts.

## The one-line thesis
The questions that separate a demo from a product are the old distributed-systems questions: **scalability, latency, availability, fault tolerance.** "These are the questions that determine whether you have a feature or infrastructure."

## How it started: the demo that lied
- She built a chatbot, and it charmed her ("brilliant choice" about her lactose-free vanilla latte). She deployed it in a few commands. "I was flying."
- Next day: "it forgot me. No memory, no session. It was like meeting a stranger who had my phone number, but not my name."
- Her reflex as a developer was to ask what kind of problem this was, and that question is the whole talk.

## The system she actually built
A "postcard agent" emails a postcard for a US location with a poetic weather summary. She built it with **Google Agent Development Kit (ADK)**, calling **four MCP servers**:
1. **Weather MCP** (her own) takes lat/long.
2. **Google Maps remote MCP** supplies the lat/long.
3. **Google GenMedia "Imagen Go" experimental MCP** renders the postcard image.
4. **Third-party Agentmail MCP** sends the email.

- Three remote servers (weather, Maps, GenMedia) are called via HTTPS. Agentmail runs alongside the agent over stdio.
- **Why MCP over a CLI?** Cost would be lower with a CLI, but she wanted **composable, independently deployable tools, managed by different teams with different SLAs.** "For those watching the 'MCP is dead' videos, I wouldn't agree just yet."
- A subtle pattern she flags for debugging: **a sub-agent can respond directly to the user, while a function or tool always relays its result back through the agent.** "The outcome on screen looks similar, but underneath the flow is different, and it matters when you're debugging."

## Then she evolved it into infrastructure
- She wrapped the postcard agent behind an **orchestrator agent via the Agent-to-Agent (A2A) protocol**, so the orchestrator discovers and calls it. "A call: an agent is calling an agent. My control plane has a control plane."
- She exposed the orchestrator as an **API endpoint**, which makes it front-end-agnostic. "This became a back-end primitive… and that's infrastructure. When infrastructure breaks, it doesn't look very pretty."

## The failure modes nobody shows in a demo
- **"It fails successfully."** She asked it to email a postcard and got "I'm unable to send the email, the recipient is blocked."
  - It was a successful error that tells you nothing. Was it Gmail settings, the Agentmail sending domain, a spam filter or a policy change? Nothing in the logs either.
  - "Something upstream changes, something you cannot control, something you do not own, and the agent fails silently or cryptically."
  - If MCP had a spec change, the same thing would happen to her tools. This is dependency drift in a distributed system. Fix: **version your tool contracts.**
- **Misattributed errors.** She asked for an image and got "maximum token limit exceeded." It took her a **day** to realise it wasn't the Imagen MCP failing. It was the **agent's own model maxing out tokens while rendering the image**.
- **Partial failures and no idempotency.** She pointed it at a storage bucket. It recreated and stored the image but **never returned the URL.**
  - Her questions: "If image generation fails halfway, do you retry from the start? What if the email sends but the bucket write hasn't finished? Does the user get a broken attachment? Where does the state live? Who owns the failure?"
  - "This is idempotency, distributed transactions. We solved this years ago in engineering, and yet here we are again, solving it with a language model in the middle."
- **Authentication is the most underestimated problem.** Four MCP servers mean **four auth contexts** (API keys, OAuth, Agentmail's own token flow).
  - "Now I have a secrets-management problem, a rotation problem of which credential just expired, a debugging problem. And when auth fails, the agent's error is rarely 'auth failed on tool X.'"

## Mentioned in the talk
- **Google Agent Development Kit (ADK)**, the agent framework she built on
- **MCP** (Model Context Protocol): 4 servers, remote (HTTPS) and local (stdio)
- **Agent-to-Agent (A2A) protocol**: orchestrator to sub-agent discovery and calls
- **Google Maps remote MCP server**, **Google GenMedia "Imagen Go" experimental MCP**, **Agentmail MCP** (third-party email)
