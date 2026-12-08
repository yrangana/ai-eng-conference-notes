---
title: "Dependency Hell Is Back. This Time It's Your Agent's Config."
speakers: "Jack Rudenko (Chief AI Officer, 10x Labs; CTO, MadAppGang)"
day: 1
date: 2026-12-07
time: "12:50"
duration: 18
room: "Software Engineering"
summary: "Dependencies are how knowledge gets passed on. Now \"AI writes them, and AI reads them.\" In a team, everyone's private agent setup (skills, model, effort, harness, behaviour) has become an unmanaged dependency."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/jack-rudenko/"
slides: "/2026/sydney/slides/day1-1250-jack-rudenko-dependency-hell-a.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Jack Rudenko", "linkedin": ""}, {"name": "*Note", "linkedin": ""}]
---
## Context
The MC framed the problem as about 50 engineers working with agents across a dozen codebases, with their agent configs drifting apart.

## Summary
Dependencies are how knowledge gets passed on. Now "AI writes them, and AI reads them." In a team, everyone's private agent setup (skills, model, effort, harness, behaviour) has become an unmanaged dependency. That's why one developer gets faster but the team doesn't. Manage it in levels: lock what you can, measure what you can't.

## Key takeaways
1. **Why it matters:** dependencies are powerful. Cursor (sold for "$60B") is a thin layer over VS Code → Electron → Chromium → WebKit → KHTML → Qt → C++ → C → assembly. They are also fragile: 11 lines of left-pad broke builds across the industry in 2016, and the "everything" npm package (2024) made it impossible to unpublish anything on npm.
2. **"One developer is faster. The team is not":**
   - A 2026 study of 22,000 developers (he said it was by "Faras", probably Faros) found **+34% tasks per developer** (spoken as "30%").
   - He said bugs and time-to-release got *worse*.
   - His explanation: everyone uses different tools and approaches, so "they are not a team anymore".
3. **Level 01, packages:** nothing new. Lock and pin, and update as a separate procedure.
4. **Level 02, skills are housekeeping:** "More skills, worse agent." A library of **202 skills** dropped pass rate by **up to 21%** compared with a few helpful skills.
   - Measure each skill's effect and clean up.
   - He cited Boris Cherny's YC interview (transcribed as "Boris Shrey Somaiya"): on each new model release the Claude Code team strips the harness instructions and re-adds them line by line. **Opus 5.5 let them remove about 80%** of them. Redo this on every model release.
5. **Level 03, choose the model, effort and harness as one combination, measured together:**
   - **Model:** not always the smartest one. A small voice model retrained on his accent beat Whisper Flow and OpenWhisper. He showed the US$100 "vibe key" clicker (not affiliated).
   - **Effort:** more isn't always better. The slide read "Opus 5 / 70% at low, 7% at top effort", and "March / high to medium, nobody noticed".
   - **Harness:** "one session = 2 to 5 agent sessions", so saying "we use the same model" tells you little.
   - "Measure them together. Remeasure all the time."
6. **Models are biased, so use more than one:**
   - Anthropic writes the code and Anthropic reviews it: "looks good". Have OpenAI review it instead and you get more issues.
   - They use Codex as a cross-model reviewer, with "seven models review one piece of work. The superpower is that they disagree."
   - He builds on his Melbourne talk on "multimodal (multi-model) collaboration".
7. **Level 04, behaviour: "I can lock a file. I can't lock behaviour."** Bank loan-risk research (bank unnamed) on how often problem loans were predicted:

   | Who scored | Problem loans predicted |
   |---|---|
   | People | 57% |
   | AI tuned by them | 80% |
   | A newer model | 58% |

   - The newer model resisted prompt injection better and so ignored their instructions.
   - His fix is **one number, every day**, shown as a traffic light: green means "I do nothing". **Set the thresholds before the bad day comes.**


## Mentioned in the talk
npm / Yarn / pnpm / Bun, left-pad, "everything" npm package, colors.js / is-promise / is-even, Cursor, VS Code, Electron, Chromium, npx skills, Claude Code plugins, MCP, Opus 5 / 5.5, Codex, Whisper Flow, OpenWhisper, Faros 22k-developer study, dependency-hell.com (from slide QR).
