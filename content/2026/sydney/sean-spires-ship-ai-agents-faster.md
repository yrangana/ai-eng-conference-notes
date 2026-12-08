---
title: "Ship AI Agents Faster, from Prototype to Production"
speakers: "Sean Spires (Senior Solutions Engineer, Auth0)"
day: 1
date: 2026-12-07
time: "16:10"
duration: 18
room: "Industry"
summary: "Models are now good enough; what stalls agents between pilot and production is trust. Identity and security reviews add months."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/sean-spires/"
slides: "/2026/sydney/slides/day1-1610-sean-spires-ship-ai-agents-fas.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Sean Spires", "linkedin": ""}]
---
## Summary
Models are now good enough; what stalls agents between pilot and production is trust. Identity and security reviews add months. Treat identity as the unlock, and answer five questions (who is the agent, what did the human consent to, what is it authorised to do, what has it done, can it prove all this on every call) before security asks them.

## Key takeaways
1. **Trust, not intelligence, is the gap.** Slide: "Every company building AI agents is accidentally becoming an identity company." Claims on the slide, sourced to Gartner and Hypersense/RAND (2026): 88% of agent projects never leave pilot, and identity and security reviews add 3-5 months (often 4x the build time). His illustrative example: a $10M/yr agentic commerce initiative loses $2.5-4.2M to that delay. Treat the figures as vendor-cited.
2. **The five questions** (usable with any IdP, he stressed): who is this agent; what did the human consent to; what is it authorised to do; what has it done before; can it prove all of this on every API and tool call. The audit trail is what a regulator will ask for.
3. **Consent screens and inherited access are not enough.** A regional accounting-software customer found that a bare "let Claude read all your invoices? Yes" MCP consent would mean nobody uses it, so they wanted fine-grained permissions ("some of my systems, not all"). He disagrees with the earlier Deloitte talk's "agents inherit the user's access": "do I really want my agent to be able to do everything I can do? Probably not."
4. **Anti-pattern: the agent as an admin M2M service account** that is then scoped down in app logic. It works at first, then becomes "an impossible mess" once audit or new features arrive. His better path is to drop M2M for chat-driven agents, secure APIs with normal user access tokens and add **on-behalf-of (OBO)**. The access token says it is the user, acted on behalf of an agent, in one auditable token rather than extra headers or body fields. That customer's migration was "super quick" once the foundations were right.
5. **Auth0's three pillars** (the pitch):
   - Agent identity: agent as its own principal, plus a Token Vault (credentials stored, rotated and scoped; fetched at runtime; Gmail/Drive/Slack/GitHub/Notion/Jira connectors).
   - Agent access: user auth, OBO, Auth0 for MCP (every tool call scoped), granular authorisation, and FGA for RAG.
   - Agent assurance: human-in-the-loop via async auth, and agentic audit.
6. **Q&A, the biggest non-identity blocker:** mismatched authorisation policies. A centralised authorisation engine with no non-human identity in its schema forces teams back to M2M service accounts, which blocks the launch.
7. **Q&A, intent-based authorisation:** it can only work with a centralised fine-grained permission system (a flexible schema defining intent and the tools attached to it). He pointed to **OpenFGA** (donated by Okta; he said it is based on how Google does authorisation) and a talk on it at 13:20 tomorrow. He called it "quite early".


## Mentioned in the talk
Auth0 (Token Vault, Auth0 for MCP, async auth, FGA for RAG), OpenFGA, OBO token exchange, MCP, Claude, Muse (consumer agent app), Okta (parent company), Gartner / Hypersense / RAND (cited stats).
