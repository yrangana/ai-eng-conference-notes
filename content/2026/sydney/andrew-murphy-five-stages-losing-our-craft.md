---
title: "The Five Stages of Losing Our Craft"
speakers: "Andrew Murphy (andrewmurphy.io)"
day: 2
date: 2026-12-08
time: "16:00"
duration: 18
room: "Leadership"
summary: "Engineers who resist AI adoption aren't being illogical. They're grieving the career and identity they thought they had, so this is an emotional problem, not a technology one."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/andrew-murphy/"
slides: "/2026/sydney/slides/day2-1600-andrew-murphy-five-stages-losi.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Andrew Murphy", "linkedin": "https://www.linkedin.com/in/andrewamurphy/"}]
---
## Summary
Engineers who resist AI adoption aren't being illogical. They're **grieving the career and identity they thought they had**, so this is an emotional problem, not a technology one. Andrew maps the Kübler-Ross five stages of grief onto the industry and argues leaders should make safe space for it. His close: "being an engineer was never about the typing."

## Key takeaways
1. **Why companies "mess up" the move to an AI SDLC.** They hand out tools, some engineers run multi-agent swarms, others resist ("it doesn't put the curly braces on the right line"), and leadership answers "Opus 5.5 is better". No better model or harness will fix it. His line: "You cannot use logic to get somebody out of a position that they didn't use logic to get into."
2. **AI is another tool, but this one changes who we are.** Slide: bare metal → VMs → Docker → Kubernetes; PSD-to-HTML → Sketch → Figma; CVS → Subversion → Git. Each follows confusion → frustration → competence → "just the way we do things", and "tools don't replace judgment". The difference is "we're not just changing what we do, we're changing who we are."
3. **Stages 1–3, each with a leader move.**
   - **Denial** ("yeah, but can it do THIS?"; the `IsEven` slide that special-cases 0 to 3 and then a TODO). Being right about quality today isn't being right about the trajectory. *Move:* have them pick the one thing AI can't do and try it properly, across harnesses and models.
   - **Anger** ("fury without direction is just a Hacker News thread"). The grievances about stolen training data are valid, but the genie isn't going back, and open-weight models trained on open data are appearing. *Move:* make them the **"slop RoboCop"**. They write the guardrails, code-review skills and deterministic tooling. Example: harness rules that block writes to a folder and return a message like "use the CLI to create the migration instead".
   - **Bargaining** ("AI for boilerplate, I write the real code") is "denial wearing glasses and a fake nose". Where will that line be in six months? He doesn't buy the "VC money dries up, token costs explode" argument. *Move:* keep a task AI can't do, and re-run it on every new model release.
4. **Stage 4, Depression ("I'm not sure where I fit anymore"), is the dangerous one.** Good engineers say "I don't want to sit and prompt Codex all day." Being stuck means shrinking and curiosity fading. It won't be posted in Slack. It shows up only in one-to-ones, and others reply "me too". He says the industry needs to talk about it, even at an AI conference.
5. **Stage 5, Acceptance: "not resignation or AI maximalism."** He calls himself an "AI realist". The slide quotes Kent Beck: "The value of 90% of my skills just dropped to $0. The leverage for the remaining 10% went up 1000x. I need to recalibrate." The 10% is what to build and why, customer needs, prioritisation, scalability and security. The identity shift: from "I am somebody who writes code" to "I am somebody who creates software to solve people's problems", owning the path from problem through planning and implementation to validation.
6. **Advice for leaders (and for engineers).**
   - Make a **safe, private space**: a separate **skeptics group** away from the multi-agent-swarm people, plus honest one-to-ones. Slide prompt: "Where are you with this honestly — what's working and what isn't?"
   - **No fake metrics.** Token maximalism just gets you compliance, and change only sticks via this process.
   - **Find your ±1.** Group people one stage apart. Same-stage groups become echo chambers, and a stage 1 person paired with a stage 5 person just bounces off. Engineers: "don't leap to Stage 5 from Stage 1"; find someone one stage ahead and ask what helped them move.
   - Close (from captions): "We are good at creating code. Yes. But we are also good at finding the right problems. We're also good at finding the right solutions."
