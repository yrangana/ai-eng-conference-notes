---
title: "How I Use Amp"
speakers: "Thorsten Ball (Co-founder, Amp)"
day: 1
date: 2026-12-07
time: "13:30"
duration: 18
room: "Industry"
summary: "Software is now cheap and fast to build, so 30 to 50 years of process built around the opposite assumption (PRs, mandatory review, local dev, careful model rationing) should be rethought from first principles. His rule is to use the best model, run agents async in the cloud, give them every way to observe reality, and demand proof instead of reading all the code."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/thorsten-ball/"
slides: "/2026/sydney/slides/day1-1330-thorsten-ball-how-i-use-amp.jpg"
slideCount: 3
partlyFromCaptions: false
links: [{"name": "Thorsten Ball", "linkedin": "https://www.linkedin.com/in/thorsten-ball-3142b652/"}]
---
## Summary
Software is now cheap and fast to build, so 30 to 50 years of process built around the opposite assumption (PRs, mandatory review, local dev, careful model rationing) should be rethought from first principles. His rule is to use the best model, run agents async in the cloud, give them every way to observe reality, and demand proof instead of reading all the code.

## Key takeaways
1. **Amp's own numbers (slides):** 21 people, "99% built with AI", no mandatory PRs, departments, PRDs or quarterly goals. About 245 commits/day (about 8x per person), about 130 deploys/day, 7.5 minutes to live. Incidents fell from 14 in August to 3 in November (2 Amp, 1 Google, 0 full outages). Self-reported and vendor-sourced.
2. **Strong claims:** "the craft of code is dead" (types, patterns, formatting), and the accumulating-slop theory "might have been true six months ago" but isn't with the latest models. He cites Yaron Minsky (March 2026) on a "deflationary era": it may be cheaper to wait and build later. If a bug fix drops from 3 hours to 3 minutes, he asks whether you should adjust your risk appetite.
3. **Prompt for what, not how:** examples from his threads: "Make the bytecode compiler and VM AS FAST AS YOU CAN. Measure first. Do not stop until it's 2x faster." and "Remove the e2b boxes... GCP only is the future." Skills packs and effort-level fiddling are "fidget toys" that you can't prove do anything.
4. **Model choice:** always the latest and greatest (Opus 5.5 and Gemini 4 Neon at the time). His argument is that cheap models take about 10 attempts for the same total price and you have to keep checking them ("would you hire a generalist that's 50% cheaper and randomly 20% dumber?"). Skip manual context management and just use compaction.
5. **Cloud, async by default:**
   - Orbs are cloud agent machines (full Unix boxes). The demo: a 4m20s iPhone video plus a 15,496-row CSV dropped into a fresh orb, which compiled whisper.cpp, transcribed it, extracted 65 frames and shipped a workout app in a portal.
   - Boxes are always-on VMs, often with a remote MCP server on them.
   - Automations wake agents on schedules, webhooks or CI ("check the logs in 2 hrs", roll out and monitor error rate).
   - One chat "space" dispatches parallel bug-fix agents: "most bugs never touch my laptop."
6. **Seeing like an agent:** tool calls stopped hallucination, so let the agent run the app e2e and read prod logs (read-only kubectl, "modulo sensitive data"). Example: "ship it now and watch the rollout", with 170/170 pods checked.
7. **Review by proof:**
   - He reviews only "load-bearing" code (2 to 3 files): does it work, does he understand it at the "arrows in a diagram" level, was it tested e2e, can he change it in a month.
   - He prompts "give me irrefutable proof", asking for a recorded before/after video or an 8x8 test matrix.
   - He has an AGENTS.md rule, "this is not evidence".
   - For iteration he has agents build 10 variations plus a compare page instead of back-and-forth.


## Mentioned in the talk
Amp, orbs, boxes, automations, whisper.cpp, ffmpeg, kubectl, MCP, AGENTS.md, Opus 5.5, Gemini 4 Neon, Yaron Minsky's "deflation" quote, Azure (Windows Server 2025 VM for testing).
