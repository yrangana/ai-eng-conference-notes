---
title: "Engineering without reading code"
speakers: "Ben Taylor (Product Engineering Team Lead, Stile Education)"
day: 2
date: 2026-06-04
time: "13:00"
duration: 18
room: "Software Engineering"
summary: "When non-engineers vibe-code the product, engineering has to move from reading code to building the system (agents, critic bots, sandboxing) that makes everything they ship good enough."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/ben-taylor.php"
slides: "/2026/melbourne/slides/ben-taylor-engineering-without-reading-code/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Ben Taylor", "linkedin": ""}]
---
## Summary
Stile's science writers went from two interactives a year to about 50 by building them with a custom coding agent. That moved the bottleneck to engineers finishing their work, so the team built accessibility and design tools, review bots, automated rewrites and iframe sandboxing. Taylor argues that monitoring AI output causes vigilance decrement, and that full automation, Waymo rather than Tesla, is the safer goal.

## Key takeaways
1. **The setting: "interactives".** Stile builds a science curriculum platform. Its interactives are "small interactive website[s] that help students play with concepts" live.
   - Examples: a frisbee projectile sim, a peppered-moth natural-selection hunt, a guitar-string pitch sim.
   - Traditionally each one needed a science writer, an illustrator and at least one engineer, plus lots of back-and-forth to get the fun, the science and the pedagogy right.
   - They were expensive, and engineering time usually went to platform features instead.
   - **2024: two interactives built.**

2. **Vibe coding removed the person-to-person bottleneck.**
   - In 2025 science writers (not engineers) vibe-coded interactives directly. The guitar-string sim was one.
   - They iterated on fun, accuracy and pedagogy without going through an engineer.
   - **2025: 50 built.** 2026: about 50 shipped so far, with 100 expected.

3. **"Bottlenecks move."** Once writers were unlocked, **review and deployment** became the bottleneck.
   - Writers couldn't deploy, follow the design system, test accessibility, extract i18n strings or review for engineering quality, so engineers did the last mile.
   - "Finishing off someone else's half-finished work never feels good", even when you call it "productionizing".
   - The goal became **"get Engineering out of the loop"** without lowering quality: "do engineering work, so that we didn't have to do other engineering work."

4. **Engineering vs coding.**
   - "Claude is way better than me at coding" (more languages, more libraries, faster, can take in a codebase in seconds), "but it's not better at engineering than me, yet."
   - In the audience sorting game, trade-offs, security and accessibility landed under engineering. Error handling, inheritance, DRY, promises and readability landed under coding. He thinks readability matters less as models improve.
   - For his whole career, "you do the Engineering by doing the Coding": you found the security, UX and async-ordering issues while loading the code into your head.
   - If you no longer write the code, the engineering has to happen some other way.

5. **What they built instead of reading code:**
   1. A coding agent for writers (the "Interactive Builder") with manual-testing, accessibility and design tools. It has automated a11y audits, size and zoom controls, a spec co-written with the AI, and automatic design-system application. "Building a custom agent is actually really easy."
   2. A pipeline that ingests interactives (described in Ally Macdonald's talk the day before).
   3. **Critics**: review bots that automatically critique ingested code.
   4. Automated rewrites to Stile's specifications, which helps with i18n and lets them improve interactives over time.
   5. Sandboxing via headers and iframes, so an interactive can't compromise user credentials.

6. **Result.** Engineering effort per interactive went from **days to hours to minutes**.
   - "Instead of making each interactive high quality, we built a system that makes all interactives high quality."
   - The same approach is now heading to the rest of engineering, because "software engineers are becoming vibe coders. I know I am."

7. **Vigilance decrement.**
   - Engineers using Claude Code move from doing the work to monitoring it, and humans who monitor a system miss more than active participants.
   - Wrong assumptions about external systems, bad error propagation, patterns copied from outdated code and emergent security threats are things "you're not going to catch… in a PR."

8. **"The solution is more AI": Waymo, not Tesla.**
   - Tesla-style partial automation keeps the human as backup: idle most of the time, then suddenly responsible at the worst moment and unprepared.
   - Waymo-style full automation has no human backup, so the system must operate safely, and engineers move to building and improving the system.
   - Stile's interactives pipeline is built so it can switch to full automation.
   - The next step is "all of engineering", and he pointed to Daniel's talk *Fully Automated Luxury Gay Space Engineering*.

## Q&A
- **Trust:** interactives are a relatively safe place to start, because they're just HTML/CSS/JS in a sandboxed iframe. "Drawing the rest of the owl", the rest of engineering, is the scary part.
- **Are engineers fully out of the loop?** Not yet. Someone still clicks "next" through a manual process, and they are themselves subject to vigilance decrement. His route to full automation: walk a manual process until you trust it, then automate each step, ending in full auto-merge.
- **Design quality:** later interactives look more spartan because writers "can just build". Illustration is becoming a layer on top, which is still being worked on.
- **Hiring:** their decade-old practical task was one-shot by Opus 4.5 (with two test failures) around the start of 2026. They've made it harder and now ask candidates to record a video explaining what they built.
- **Subtle or temporal bugs:** a black-box science review couldn't catch, for example, code that breaks after a certain date. That is what code review is for, but he isn't seeing more bugs in AI-written code than in human-written code.

## Mentioned in the talk
- Stile (Interactive Builder, critics, ingestion pipeline), careers.stile.dev
- Claude and Claude Code, Opus 4.5
- Tesla vs Waymo (partial vs full automation analogy), "vigilance decrement" research
- Related talks: Ally Macdonald (Day 1, Stile ingestion pipeline), Daniel's "Fully Automated Luxury Gay Space Engineering"
