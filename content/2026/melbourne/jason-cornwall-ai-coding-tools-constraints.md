---
title: "Why AI coding tools might not make the slightest difference"
speakers: "Jason Cornwall (Head of Engineering Enablement, SEEK)"
day: 1
date: 2026-06-03
time: "13:10"
duration: 18
room: "Software Engineering"
summary: "AI coding tools barely move delivery when coding is not the bottleneck; SEEK got more from fixing build waits and coordination than from faster typing."
topics: ["code", "people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/jason-cornwall.php"
slides: "/2026/melbourne/slides/jason-cornwall-ai-coding-tools-constraints/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Jason Cornwall", "linkedin": ""}]
---
## Summary
Jason Cornwall applies the theory of constraints: coding is around 15% of engineering time, so faster coding alone adds little. SEEK's tool cost per engineer climbed toward $200 a month while measured uplift stayed modest. Using DX to find real gaps, they cut build waits, used AI to speed up project kickoffs, and gave one team AI to localise 40 repos, gaining about 20% PR throughput.

## Key takeaways

1. **Cost is climbing fast; throughput uplift is not.** Adoption and cost trajectory at SEEK (about 500 or more engineers):
   - 2024: GitHub Copilot (GPT-4 Turbo), about 40% adoption, $19 per user per month.
   - 2025: Cursor (Claude 3.5 Sonnet), about 60%, $65 per user per month.
   - 2026: Claude Code (Opus 4.6), about 80%, about $200 per user per month.
   - Meanwhile a DX longitudinal study of PR throughput found only **about 5 to 15% productivity uplift** over the year.
   - *"It's not clear that we're getting more throughput out of the entire system."*

2. **Theory of constraints is the lens.** *"Every system has exactly one constraint."*
   - Speeding up a non-bottleneck stage does nothing for system throughput "because you have not increased the throughput of the bottleneck."
   - When coding *is* your constraint (for example weekend side-projects), "AI's effect is large and obvious". That is rarely true at a large org.

3. **Coding is a small slice of the work.**
   - Per a Microsoft "Time Warp" study (numbers aggregated and representative): Coding 15%, Collaboration 20%, Design 10%, L&D 20%, Quality Assurance 20%, Other 15%.
   - *"If coding is 15% of your time, even if it's making you 10× faster at coding, you might still just be 10% more productive overall."*
   - **"Coding != Implementation != Engineering."**

4. **The non-coding activities share one trait: failure avoidance.**
   - Orgs build heavy review and coordination pipelines (architecture review, security, legal, change advisory, release approval) for good reason.
   - Example: Knight Capital, 2012, which bankrupted itself in 45 minutes via a bad deploy, with $440M out the door.
   - These fat-tail-avoidance steps involve heavy coordination and "should" slow down the 10× dream.

5. **You can't read your constraint off a diagram: guess, intervene, measure, repeat.**
   - Ask 20 leaders for their top 3 things blocking shipping and you'll triangulate quickly.
   - SEEK uses **DX** as their engineering intelligence platform (PR throughput as a proxy, measured not targeted; industry-comparison gaps).
   - Their biggest gaps: **Build & Test Experience at -24, Cross-team Collaboration at -15, Decision Making at -12.**
   - DX claims about **10 hours per engineer per DXI point per year** saved. For example, 600 engineers times 5 points is 30,000 hours, about $3M of productivity regained.

6. **Three real interventions, mostly *not* AI as the main game.**
   - **Build wait time** (biggest gap, most-voted): warm pool, predictive agent scaling and caching brought median build wait **down 15%**, and it dropped from #1 to #4 most-voted. "A lot of traditional engineering". AI helped optimize pipelines but wasn't the main game.
   - **AI-assisted project inception** (decision-making, -12 gap): AI-drafted initiative kickoffs (AWS "unicorn gyms") get you to 80% of an integration plan. "Initiatives kicked off in days not weeks."
   - **Scaled localisation** (a new language across about 40 repos and thousands of translation files): they gave it to one team with AI tooling instead of coordinating dozens. It was near-complete in weeks not months, for a few thousand dollars in tokens. "An example of something that would not have happened without AI."
   - **FY26 results:** +3 DXI points, 18,000 hours per year reclaimed, about $1.5M per year, and about a 20% PR throughput increase.
   - Closing: *"Use AI as an **ingredient**, not as the recipe... Don't expect weekend results."*

## Mentioned in the talk
- GitHub Copilot (GPT-4 Turbo), Cursor (Claude 3.5 Sonnet), Claude Code (Claude Opus 4.6)
- DX, an engineering intelligence platform; DXI (Developer Experience Index); "productivity drivers"
- Microsoft "Time Warp" study
- Theory of Constraints (Goldratt, implied)
- Knight Capital (2012 case study)
- AWS "unicorn gyms" (AI-assisted initiative kickoffs)
- Sonar (sponsor slide)
- Resources: jecornwall.com/ai-engineer
