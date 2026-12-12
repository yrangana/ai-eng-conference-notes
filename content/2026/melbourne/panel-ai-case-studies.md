---
title: "Panel: Case Studies"
speakers: "AJ Fisher (Technologist & Writer, ajfisher.me); Theo Adis (AI Systems Architect | Financial Operating Systems, Accelerate Funding Group); Balram Singh (AI architect, Publicis Sapient); Inga Pflaumer (Consulting CTO)"
day: 1
date: 2026-06-03
time: "17:00"
duration: 25
room: "Leadership"
summary: "Guardrails and senior judgment are what let non-engineers and juniors build safely with AI; AI does not turn a junior into a senior."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/aj-fisher.php"
slides: "/2026/melbourne/slides/panel-ai-case-studies/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "AJ Fisher", "linkedin": ""}, {"name": "Theo Adis", "linkedin": ""}, {"name": "Balram Singh", "linkedin": ""}, {"name": "Inga Pflaumer", "linkedin": ""}]
---
## Summary
Panellists from fintech, a ride-hailing startup and consulting agreed that leaders should set up guardrails and base architecture so others can build. Inga Pflaumer stressed spotting when AI is wrong, a skill non-technical people lack, and building only what users need. The panel warned that replacing seniors with AI-equipped juniors loses knowledge, and urged capturing expertise as skills and guardrails.

## Key takeaways
1. **Same pressure across three domains.** Fisher framed the panel around regulated financial workflows (Adis), a live transport marketplace (Singh) and founders moving faster than tech teams (Pflaumer). Once AI is in users' hands, "the question moves from can we build it to what do we need to do so that it can actually work."
2. **Constraints.** Singh: "the only thing we, senior leaders, have to do is set up guardrails" so that everyone, designers included, can build. Adis: "encompass the constraints. Love the constraints."
   - Working from Telstra and IBM-style large-systems discipline, Adis deliberately designs for stricter regulation than exists today so his brokers are "ahead of the game."
   - His first fintech front end cost $30,000 out of pocket.
   - With Cursor, an enhancement takes about 20 minutes, and his current one-person build "hasn't even gone past a thousand dollars yet."
3. **Start from what people actually need (Pflaumer).** "How much compliance do you need to move buttons?"
   - Align the business need with what the person wants to do. "You don't have to build the full house if they're going to use one room in it."
   - Before building every protection layer, ask why someone would need 75 new endpoints just to move buttons.
   - Fisher described this as tech shifting from "push mode" to "pull mode": the business says, "I wanna do this. You make it work."
4. **Guardrails are what make citizen builders viable (Singh's client story).** A client with no tech team had a designer build an entire SaaS redesign with Cursor.
   - The demo looked great, but the code "was completely missed because there was no guardrails."
   - Once the organisation set up a base architecture and system design, the same designer could build pages with no developer.
5. **The senior skill is knowing "when AI bullshits me" (Pflaumer).** That's the skill non-technical people lack, and "it's unfair to expect them to know this." Her example: Claude proposes something, and she knows "that is not how event driven architecture" works.
6. **Juniors, knowledge loss and brain drain.**
   - Fisher cited lab research (he thought it was Anthropic) showing that people with postgraduate education have deeper, longer conversations with AI assistants.
   - Pflaumer: software engineering is "situational", so teach juniors to start from their constraints ("We have a deal with Netlify. We don't have a deal with Vercel").
   - "A junior with AI is not a senior… if you give your junior AI and access to a senior, situation changes dramatically." Another person with AI does not cover the key-person redundancy risk.
   - Adis: "You can't replace five seniors with five juniors with AI. That's what everyone's trying to do."
   - Retiring experts' knowledge is disappearing, and skills and guardrails are one way to capture it.
7. **Human plus data (Singh).** AI works with "human and the data." His client example:
   - A year-long accessibility audit was turned into guardrails so the same issues can't be pushed again.
   - A year of Jira bug data was mined for mistake patterns to improve process.
8. **The shape of engineering organisations.**
   - **Singh:** smaller teams deliver more, so build more ideas rather than cutting jobs. Drop self-imposed boundaries (front end vs back end vs technologist) and "think in terms of business."
   - **Pflaumer**, by her own description "controversial": "If you don't think your people are brilliant, fire them." If you're the smartest person in the room, "leave the room." If people aren't thriving, "that's on you". You hired them, so you can't blame headcount for business problems: "If you're sitting there and you're thinking, I can make thousands of people redundant. Why do you have them?"
   - **Fisher** closed by comparing this moment to the dot-com bust, the GFC and the pandemic: leaders are "in the seat" and it's their job to navigate the change.

## Mentioned in the talk
- Cursor, ChatGPT, Claude
- Adis named his own LLM assistant after the robot from *Get Smart*
- Netlify, Vercel (Pflaumer's constraint example)
- Jira (bug-pattern mining)
- Telstra, IBM (Adis's background)
- Google (frequent micro-releases cited)
- Anthropic research on how education level shapes AI-assistant usage (as recalled by Fisher)
