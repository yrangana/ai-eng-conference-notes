---
title: "Shipping together in an AI native team"
speakers: "Sandra Arato (Senior Software Engineer, formerly Leonardo AI / Canva)"
day: 1
date: 2026-12-07
time: "12:30"
duration: 18
room: "Software Engineering"
summary: "When anyone can ship a prototype, the old design-to-engineering handoff disappears and non-deterministic agents stop following the plan. Her answer in three beats: hand over running prototypes rather than static artifacts, settle behavioural arguments with traces and evals rather than opinions, and ship before pricing is final while a weekly cost number steers the roadmap."
topics: ["people", "evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/sandra-arato/"
slides: "/2026/sydney/slides/sandra-arato-shipping-together-ai-native-team/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Sandra Arato", "linkedin": "https://www.linkedin.com/in/sandra-arato/"}]
---
## Summary
When anyone can ship a prototype, the old design-to-engineering handoff disappears and non-deterministic agents stop following the plan. Her answer in three beats: hand over **running prototypes** rather than static artifacts, settle behavioural arguments with **traces and evals** rather than opinions, and **ship before pricing is final** while a weekly cost number steers the roadmap.

## Key takeaways
1. **Design prototype-first.** The team had "about 80% confidence" the designs covered common cases, yet "nobody in the room could tell me what the agent would actually do." Their designer built a working prototype instead of Figma files: 7 chats covering 7 journeys, with toggles for present/future and free/paid.
2. **Layers under the prototype:** Storybook for component coverage (including error states and steering), a **design-system intent layer** (MD files beside components saying when and why to use them, so a person or coding agent picks the right one), and a **changelog with a "why"** for every change.
3. **Key learning 01:** let everyone use cross-domain tools, but have domain experts build the guardrails. Frontend engineers still reviewed the designer's PRs. Payoff: image and video generation shipped **8 days** after they aligned on a reusable prototype path.
4. **Behaviour bugs start as feelings.** A teammate noticed "the agent is taking so long... then I realise it's waiting for me to say yes." Debate: add a confirm button (UI change) or tweak the system prompt (config change). They traced the paths, ran both options through the internal eval bench, and shipped the config change. Her line: "On non-deterministic systems, investing in telemetry early and often will make or break the user experience."
5. **Ship with no price or cost model.** An engineer posted the average cost per agent turn in Slack every week. Most of the spend was in the longest conversations, so **compaction** moved up the roadmap, ahead of pricing and billing work. Framing it as a cost number is what got product to agree.
6. **Results (slide):** mean cost per turn **-46%**, p95 **-64%**, p99 **-72%**. Compaction hit the tail hardest; a model switch plus better tools and config did the rest.


## Mentioned in the talk
Leonardo AI · Canva · Storybook · Figma · Slack weekly cost post · internal eval bench · compaction
