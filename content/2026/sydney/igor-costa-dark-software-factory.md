---
title: "Dark Software Factory: Why We Build Differently"
speakers: "Igor Costa (Founder/CEO, Autohand AI)"
day: 2
date: 2026-12-08
time: "12:00"
duration: 18
room: "Software Engineering"
summary: "A \"dark\" (lights-out) software factory has agents plan, write, check and land code with nobody watching, between a human setting intent and a human deciding what ships. Igor argues the hard problem is no longer writing code, since agents are \"very good at keep going and very bad at stopping\"."
topics: ["code", "routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/igor-costa/"
slides: "/2026/sydney/slides/day2-1200-igor-costa-dark-software-facto.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Igor Costa", "linkedin": ""}]
---
## Summary
A "dark" (lights-out) software factory has agents plan, write, check and land code with nobody watching, between a human setting intent and a human deciding what ships. Igor argues the hard problem is no longer writing code, since agents are "very good at keep going and very bad at stopping". His close: "build the no, not the factory", because a dark factory is judged by what it can refuse, not by what it can write.

## Key takeaways
1. **Seven levels of autonomy, picked by risk:** 1 one terminal; 2 terminal tabs; 3 an inbox of sessions (most of the room); 4 an assembly line (Autohand Desktop, mixing Gemini CLI, Codex and Autohand CLI); 5 the factory wired by events (webhooks); 6 swarms (Autohand Squad, "RSI: the loop improves, no weights changed"); 7 the dark factory (Autohand Assembly, private beta). He claims to run 307 agents in the cloud and says Autohand burns on the order of 100–200 billion tokens a day (the transcript is ambiguous on the period).
2. **Failure demo, "birthday coffee":** a cafe client emails "free coffee on your birthday, limited to 10". The agents agreed with each other, nobody had a birthday on file, so every customer got ten free coffees that day. Sycophancy plus no gatekeeper means the factory delivers what was said, not what was meant. His tip: if an agent says "you're absolutely right", kill the session and start fresh.
3. **Five stations, each with a "can it say no on its own, with a reason?" dial:** Plan (not yet), Write (yes), Check (yes, "not by the writer"), Gate (yes), Land (not yet). "Not when we trust the agent, when we trust its no." The loop sends rejected work back with a reason. Underneath every station: model routing with evals holding the team's taste, provenance (who asked, why, which agent), and cost per change that stayed merged.
4. **The gate, implemented as ZIT (open-source Git extension, v0.1.3):** the agent finishes in its own workspace; the gate checks whether anything that landed since touched the same code **function by function**; your checks run on the combined result ("a change can't weaken them"); it lands or is refused with a reason. Demo output: `rejected: stale — src/lib.rs#price read here, written by d7a928567d`, then `zit retry` rebuilds it on current. "It doesn't read your intent. Your checks carry it." He positions it as a faster alternative to Git worktrees. Evidence cited: **48 of 115 overlapping agent PR pairs conflicted** (arXiv 2607.04697, preprint, Jul 2026).
5. **"Already solved" checklist (credited to Zach Lloyd, Warp):** work intake (issues, Slack, CI failures, schedules), running it (sandbox per run, file claims, collision checks, capped retries, hidden secrets, cost limits, timeouts), **trusting it** (separate verifier, fresh checkouts, evals per skill, reasons in commits, audit trails, agent identities, policy as code, secret scanning, an owner per merge) and getting better (memory across runs, model fallbacks and A/B, self-updating docs).
6. **Still open ("investigating"):** (a) know what landed while you wrote; (b) **intent travels with the change**: the diff carries who asked, why, and within what limits, so a check can ask "is this what we asked for?" and "read the diff last"; (c) **taste via evals**: every "no" a person agrees with becomes an eval ("models come and go, the taste stays yours"); (d) counting what stays. Also unsolved: a no at every station and verifying "is this what we asked for?".
7. **Metrics outlook (his view, "not a forecast"):** lines of code (2021) and PRs landed (2026) "mean nothing today"; 2027 outcomes; 2028 cost per request (tokens, watts, headcount and impact); 2029–30 what stays in the repo. He predicts CI and compute exhaustion from agent PR volume in 2027.


## Mentioned in the talk
Autohand Code, Desktop, Squad, Assembly (private beta); ZIT / getzit.org (Git extension); Git worktrees; Codex CLI; Gemini CLI; OpenClaw; Antigravity swarms; GitHub Copilot; arXiv 2607.04697; Zach Lloyd (Warp) software factory talk; Dex Horthy's 12 rules; Anthropic Engineering blog (13 Oct 2026); Jaro-Winkler string similarity; hedge.dev (verification, as heard); Entire IO.
