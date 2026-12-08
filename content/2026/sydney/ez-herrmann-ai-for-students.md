---
title: "Building AI for students who can't tell you when it's wrong"
speakers: "Ez Herrmann (Technical Solution Architect, Sitback Solutions)"
day: 2
date: 2026-12-08
time: "12:30"
duration: 18
room: "Leadership"
summary: "Most AI products quietly depend on the user noticing a wrong answer. When the end recipient is a nonverbal student working years below age level, that safety net is gone, so the checks must move into code and the judgment must stay with the teacher."
topics: ["structure", "people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/ez-herrmann/"
slides: "/2026/sydney/slides/ez-herrmann-ai-for-students/"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Ez Herrmann", "linkedin": "https://www.linkedin.com/in/ezherrmann"}]
---
## Summary
Most AI products quietly depend on the user noticing a wrong answer. When the end recipient is a nonverbal student working years below age level, that safety net is gone, so the checks must move into code and the judgment must stay with the teacher. His line: "Put the checks in the code, and put the judgment with the teacher." The framing comes from medical-device reliability, where a sedated patient can't report a pump fault either.

## Key takeaways
1. **Model output is untrusted input.** IRIS runs six deterministic checks (fixed rules, no AI) and has 100% test coverage, with no test calling a real model. Three run on every generation:
   - Re-compute the timings, because "models are really bad at adding up time". The model returned 5+20+20+15=60 for a 45-minute lesson. Code now redoes the segments in 5-minute steps and keeps the model's relative proportions (5+15+15+10=45).
   - Drop any learner group the teacher never entered.
   - Never let the model write curriculum text. It cites an ID and code looks up the official text via vector-embedding RAG.
   - Three more run on refinements: apply changes to the targeted group only, fill in half-finished groups, and mint real IDs because the model can't invent them.
2. **Silent content loss.** A small refinement ("add a curriculum mapping section") made the per-group differentiations vanish with no warning. The cause was a code bug: groups weren't sent in the request, so the model treated them as deleted. Fix: send the groups. Result: 0 of 7 runs kept the groups before, 12 of 12 after, at about 830 extra tokens (about 13% of the prompt, measured on one lesson).
3. **Show what the AI changed, using diff plus self-report.** A section diff in code (like Word track changes) is combined with the model's own list of what it changed. "Neither alone is reliable": when asked, the model denied changes it had made. Either trigger shows an "Updated" pill, but only for the most recent request. He compares this to reason codes on bank credit decisions.
4. **Fail loudly and make alarms count.**
   - Each check reports ok, disabled or unavailable. "A check that failed must never look like a check that passed" (empty list versus crashed API; pump alarm versus "no blockage").
   - PII detection: an off-the-shelf name list flagged "lesson" as a surname. They switched to a sentence-level model that labelled "Core Group" an organisation at 1.00 confidence. Thresholds are now 0.9 for names and 0.8 for other categories.
   - Warnings nobody reads are "no safeguard at all", because of alarm fatigue.
5. **The domain decides what counts as harm.** On 13 Aug they added a health-term PII list (autism, ADHD). It warned teachers off the very vocabulary the tool exists to handle, so 12 days later (25 Aug) it was removed. "A condition on its own is not a privacy problem, but a condition attached to a child is." It now flags only identity data (names, contact details, addresses, government IDs).
6. **Status and limits.** IRIS is piloted in 6 schools (including St Lucy's School in NSW and Warringa Park School in Victoria), and is built for 23,000 educators. Testing shows the structure holds, times add up, curriculum wording is sourced, and changes are visible. It has not established whether students learn more, whether a tired teacher still reads the highlights, or whether alert thresholds hold at real traffic. Code proves form and people judge fit: code can't verify that a lesson suits a child, models are not "reliable witnesses to their own work", and structural drift (malformed or truncated output) is whack-a-mole. Newer models "will break in interesting new ways", so he checks regardless of model. Monitoring (principle 6) is barely started: thumbs up/down plus mood scoring of messages, with no verbatim capture.
   - Six principles: check in code; fail loudly; make alarms count; domain decides harm; show changes; watch outcomes.
   - Governance close: code can warn, roll back and highlight, but only governance can decide whether a warning is enough, approve a release and prove where the data lives, and say who is accountable when a reviewed lesson is still wrong.


## Mentioned in the talk
IRIS, eSmart (Alannah & Madeline Foundation), Microsoft Foundry, vector-embedding RAG for curriculum lookup, an off-the-shelf PII/name detector (library not named), IEP/ILP individual learning plans, syringe-pump failure research (his MEng thesis).
