---
title: "Lessons from Amazon's AI Journey"
speakers: "Matt Taylor (Chief Technologist AI, ANZ, AWS)"
day: 1
date: 2026-12-07
time: "12:30"
duration: 18
room: "Industry"
summary: "Most AI value problems are not about models. Citing BCG's 10/20/70 rule: 10% algorithms, 20% tech and data, 70% people and process."
topics: ["people", "safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/matt-taylor/"
slides: "/2026/sydney/slides/matt-taylor-lessons-from-amazons-ai-journey/"
slideCount: 6
partlyFromCaptions: false
links: [{"name": "Matt Taylor", "linkedin": "https://www.linkedin.com/in/mattctaylor/"}]
---
## Summary
Most AI value problems are not about models. Citing BCG's 10/20/70 rule: 10% algorithms, 20% tech and data, 70% people and process. Amazon's own rollout produced an explosion of agents with little value until it fixed six things: **data, people, process, context, trust and value**. His advice: "Start with the data. Invest in your people. Then redesign the work."

## Key takeaways
1. **The base rates:** about 5% of AI initiatives reach production at scale (AWS "Be the 5%", citing MIT NANDA 2025). In Australia about 90% of digital workers use AI but only about 10% say it significantly improved organisational performance (Glean Work AI Index 2026). Martec's Law: technology changes exponentially, organisations logarithmically.
2. **What went wrong:** 352,000+ staff on Amazon Quick, 40,000+ built custom agents, **1,400+ agents and 5,100+ MCPs** within months, and only **12%** cleared security review. 200+ AI tools copied raw data, each with its own definition of revenue. "Performance and routing accuracy dropped as tools piled up."
3. **Data:** 19+ BI platforms, 40+ systems, 15,000+ datasets and five definitions of "customer" were consolidated into **about 20 governed datasets**. These were run as data products with named owners, and dashboards, tools and agents all point at them. "On coherent foundations, AI amplifies capability."
4. **Process redesign, not bolt-on:** weekly business review prep went from **1,200+ hours to about 20 per month**. People spent **5x** the normal investment on training and change management. They ran 500+ leader champions, an AI Practitioner certification for everyone, and made leaders answer "what are you doing with AI?" in every review.
5. **Trust and autonomy:** supervise through policy (the agent inherits the user's identity and data access), put guardrails and observability **outside the agent's logic** so it can't route around them, and build escalation to a human in from day one. His warning: checking every output erases the gain.
6. **Value beyond productivity:** with context-rich agents, a pilot saw **30% more opportunities** and **42% higher value per opportunity**. In the talk he said 40% and about $70M pipeline in one quarter; the slide says 42%.
7. **Local examples (slide):** BGL (agent on AgentCore running read-only SQL over 400+ curated tables, 200+ staff self-serve in Slack), Tabcorp (Kiro specs plus AI-DLC, new platform in about 7 months, 90%+ unit-test coverage), NAB (dozens of agents on one data lake, detected credential stuffing).


## Mentioned in the talk
Amazon Quick · AgentCore · Kiro · AI-DLC · MCP · BCG 10/20/70 · Martec's Law · MIT NANDA · Glean Work AI Index 2026 · AWS "Be the 5%" · BGL · Tabcorp · NAB
