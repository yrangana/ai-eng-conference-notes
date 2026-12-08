---
title: "Lessons from Economics for the Human / Agent Software Workforce"
speakers: "Daniel Nadasi (Principal Engineer, Google Developer Infrastructure)"
day: 1
date: 2026-12-07
time: "12:30"
duration: 18
room: "Leadership"
summary: "AI hasn't removed software work. Teams have more of it, which is what economics predicts when productivity gains make something cheaper and demand overshoots (Jevons paradox / demand elasticity)."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/daniel-nadasi/"
slides: "/2026/sydney/slides/day1-1230-daniel-nadasi-economics-human-.jpg"
slideCount: 2
partlyFromCaptions: true
links: [{"name": "Daniel Nadasi", "linkedin": "https://linkedin.com/in/nadasi"}]
---
## Summary
AI hasn't removed software work. Teams have more of it, which is what economics predicts when productivity gains make something cheaper and demand overshoots (Jevons paradox / demand elasticity). He argues you can measure this in your own org, and that the useful leadership question is how work is divided between humans and agents, not whether engineers disappear.

## Key takeaways
1. **The power-loom precedent:** Edmund Cartwright's 1785 mechanised loom (v1 was dragged by a bull). Over the 1830s–1900:
   - Weaver productivity rose about **50x**.
   - A yard of cotton cloth became **98% cheaper**.
   - Weaving jobs in the US still rose **4x**, because cheap cloth turned a luxury into everyday goods (pants, shirts, sheets, curtains).
   - He cautions this isn't universal.
2. **Room poll:** most hands went up for "your team has more work than it knows what to do with". He says the workload has got worse since AI arrived.
3. **Tech debt as an economic object:** it has *interest* (hacks around hacks, now agents hacking around hacks) and *inflation*.
   - Inflation here means the engineers' ability to pay debt down gets cheaper as tools improve.
   - Google could measure it historically through large-scale code cleanups. AI "lights a fire under" it.
   - Leaders already say "we don't need to worry about debt accrued previously; models and harnesses will pay it down cheaply in a year". He flags that accruing new debt now is still an issue.
4. **Division of labour returns:** the only hypothesis needed is that humans and agents are better at different things.
   - Agents thrive on a precise goal, e.g. "make this service 10% more CPU efficient".
   - Humans do the hazy work: what good looks like, whether this should be built at all, abstract trade-offs with no single metric.
5. **How to measure it:** assign each task (ticket, CL, unit of work) a time-agnostic difficulty, then track the agent vs human share (e.g. 70/30) over time. A bigger surface area smooths the statistics.
   - His finding: agent work shoots up, **and human-attributable work also goes up**.
   - He offered to explain the method after the talk and didn't give it on stage.
6. **Conclusion so far:** software engineering isn't doomed and demand for engineers continues. The closing slide asks "What is the human bottleneck?" and shows a long queue of robots waiting on one human. The detail isn't in the transcript.


## Mentioned in the talk
Jevons paradox / demand elasticity; Edmund Cartwright's power loom; Google internal code-cleanup tooling (unnamed). No specific AI products were named in the captured portion.



## Ending (recovered from the start of the next Leadership archive, `leadership--1300-sovereignty-...md`)
His closing message: if aggregate demand for software engineers grows, the industry is in a good spot. Three things to work on:
1. **Training judgment.** Juniors have always learned judgment by breaking things at a safe scale. How do they build it when AI does the day-to-day coding? He doesn't know, but thinks everyone should think about it.
2. **Hiring** for the ability to learn and to develop judgment. For senior roles, hire for proven judgment over specific technical skills.
3. **Operationalising in large organisations:** choose the right metrics. "Pretty sure you don't use token count." That sets up the wrong incentives (see Fawaz Ahmad's 13:30 talk).
