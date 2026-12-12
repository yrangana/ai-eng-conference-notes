---
title: "Everything Is a Factory"
speakers: "Geoff Huntley (Founder, Latent Patterns)"
day: 1
date: 2026-06-03
time: "10:20"
duration: 20
room: "Keynote"
summary: "Writing software is now cheap enough that deciding what to build and removing waste from your processes matter more than the AI itself."
topics: []
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/geoff-huntley.php"
slides: "/2026/melbourne/slides/geoff-huntley-everything-is-a-factory/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Geoff Huntley", "linkedin": ""}]
---
## Summary
Geoff Huntley argues software creation has been commoditised, so execution is easy and choosing what to build is scarce. The agent loop is simple enough to build from scratch, and understanding it is what sets engineers apart. He says clearing waste and setting single sources of truth accelerates more than AI does, and that AI needs deliberate practice, like a musical instrument.

## Key takeaways
1. **"Software development now costs less than minimum wage."**
   - Software creation is commoditised the way phone cameras commoditised photography. Anyone can do it, but that doesn't make them an engineer.
   - The skill that used to be gatekept (controlling computers) is now universal: Cursor meetups full of PMs and designers, a Lord-of-the-Rings tour guide "token maxing", PewDiePie running property-based testing "better than most engineers in this room."
2. **The agent loop is trivially simple, so build one.**
   - He showed the whole thing on screen (saved in `notes/snippets.md`, ghuntley.com/agent): `while True: input → llm.complete → tool call → loop`.
   - His message: engineers who understand agents under the hood (tool calls, harnesses), rather than just consuming them, are the ones getting promoted.
3. **"Removing waste from your systems and processes is a bigger accelerator than AI itself."**
   - Examples: a banking client with one git repo per UI component, and truth split across Jira, Google Docs and wikis.
   - **Establish single sources of truth before scaling AI.**
   - His interview question for engineering managers: "What has AI broken in your systems? Where was the waste? What did you do?"
4. **Ideas and execution have inverted.**
   - Execution is commoditised ("I go handbag shopping for features: screenshot a competitor's marketing page, feed it to my coding agent").
   - Deciding *what* to build is now the scarce skill.
5. **IDEs are dead as authoring tools.**
   - They are now "diff review tools", and work moves to cloud-based agent workflows.
   - Long-running agent tasks (his "Ralph loops") went from novelty 12 months ago to mainstream (Codex grind mode, Cursor background agents).
6. **Treat AI like a musical instrument, not a calculator.**
   - It requires deliberate, intentional practice.
   - Companies "forcing guitars into corporate and begging people to play" fail, while individuals who practise get disproportionate returns.

## Notable moments
- Gave the unit-economics talk at Atlassian about a week before their layoffs ("oops")
- Asked the room "how many of you have 100+ agents running right now?" and nobody did
- Warning on societal backlash: AI eroding job identity ("I'm a Golang dev with 10 years experience", and none of it matters) is hitting every white-collar field, not just software
