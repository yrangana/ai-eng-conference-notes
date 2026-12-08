---
title: "The Contradictions of Building AI Products and Teams"
speakers: "Sherif Mansour (Head of AI & Product Craft, Atlassian)"
day: 2
date: 2026-12-08
time: "13:00"
duration: 18
room: "Software Engineering"
summary: "Every confident claim about deploying AI has an equally confident opposite, and the useful answer sits in the contradiction. He works through three pairs from Atlassian's experience: chat vs dedicated UI, bolt-on vs reimagined workflows, and the AI builder vs a diverse team."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/sherif-mansour/"
slides: "/2026/sydney/slides/sherif-mansour-contradictions-ai-products-teams/"
slideCount: 6
partlyFromCaptions: true
links: [{"name": "Sherif Mansour", "linkedin": ""}]
---
## Summary
Every confident claim about deploying AI has an equally confident opposite, and the useful answer sits in the contradiction. He works through three pairs from Atlassian's experience: chat vs dedicated UI, bolt-on vs reimagined workflows, and the AI builder vs a diverse team. He is a product-management lead, not an engineer, and the talk is about product and team practice rather than code.

## Key takeaways
1. **Chat as the discovery engine.** Chat is the "universal interface" (like the DOS prompt, under which dedicated UIs got built). Atlassian shipped chat in about 20 products and tens of millions of users use it. They watch what people do in chat and productise the common cases. Slide patterns:
   - Automate the prompt (a "single button").
   - Upgrade the interaction (a dedicated experience).
   - Design the hand-off (chat, then a dedicated UI, then chat).
   His example was grouping whiteboard sticky notes by theme, and turning selected ideas into Jira tickets.
2. **The loop feeds agents too.** Each productised capability is also exposed as a tool or skill for agents (Rovo, Claude and others), so the same loop improves the product for humans and for agents. "Chat is the infinite use case." They track 250–300+ shipped AI features in a Jira board.
3. **Bolt-on is a valid first step.** He uses the kitchen-renovation analogy: live in the space before you redesign it. Atlassian added agents to existing Jira workflows (agent in a column or automation loop, assign work to agents, @mention them in Confluence), and also built reimagined products such as customer service. Customers' hand-built agents were then productised, and the out-of-the-box triage agent came from that.
4. **Principle: "Everything we build for humans, we build for agents."** The slide lists nine shared problems: access to tools, context, accountability, clear goals, awareness of what others are doing, permission to act, planning work, communicating status, and hand-offs. If agent and human experiences diverge, ask why. Principles are guidelines, and he says it held "nine times out of ten".
5. **AI builders: tried, partly reversed.** Atlassian staffed squads with PMs and designers writing code with engineers, on both brownfield and zero-to-one work. Velocity went up. After a few months, teams lacked direction and PMs and designers went back to traditional roles, now enabling others with AI. Quote: "throughput wasn't our problem. Direction was our problem." PMs and designers became the new bottleneck on either side of code. Next steps: make "AI builder" a career-path choice, not an expectation, and move PM and design from creators to enablers. AI builders do suit zero-to-one work and product engineers.
6. **Juniors still matter.** He gave the three standard arguments against hiring juniors (quality control, efficiency ratio, AI as the junior), then added that the top adoption barrier leaders report is a workforce that hasn't changed how it works. Newer staff, with nothing to unlearn, adopt AI fastest. Atlassian flipped its hiring pipeline from few juniors, few seniors and many mids to more juniors and seniors. Juniors find it harder to spot slop, so pair them with seniors (he cited a research report on Atlassian and its customers, not named in the talk).


## Mentioned in the talk
Atlassian Rovo (chat, agents, Rovo Dev), Jira, Confluence (whiteboards), Jira automation, GitHub Copilot for Jira, Claude, Figma, Microsoft Teams, MCP registries, Scratch. He mentioned an internal blog post on the AI-builder experiment, since re-shared externally. No title or URL was given.
