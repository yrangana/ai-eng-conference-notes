---
title: "Why software factories can't be trusted (and how the Systems Engineering V-model helps)"
speakers: "Mark Johnson (CEO, Cardiobase; Chartered Professional Engineer)"
day: 1
date: 2026-12-07
time: "13:30"
duration: 18
room: "Software Engineering"
summary: "Treat the LLM as one unreliable, stochastic component and build a system that stays safe when it is wrong, rather than prompting it to be right. Mark turned the Systems Engineering V-model (specify down the left side, verify up the right) into a Jira-driven agent \"factory\" with independent adversarial verifiers and a human at the top, and it cut incidents and cycle time, at the cost of speed."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/mark-johnson/"
slides: "/2026/sydney/slides/day1-1330-mark-johnson-software-factorie.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Mark Johnson", "linkedin": "https://linkedin.com/in/thelearningceo"}]
---
## Summary
Treat the LLM as one unreliable, stochastic component and build a system that stays safe when it is wrong, rather than prompting it to be right. Mark turned the Systems Engineering V-model (specify down the left side, verify up the right) into a Jira-driven agent "factory" with independent adversarial verifiers and a human at the top, and it cut incidents and cycle time, at the cost of speed.

## Key takeaways
1. **Reframe:** "Most of AI engineering asks how do I get the model to do the right thing? A systems engineer asks how do I build a system that stays safe when the model does the wrong thing?" He dislikes "prompt engineering" (a signal can't be de-noised) and assumes errors at 100 or 10,000 runs. Analogies: traffic-signal conflict monitors that make opposing greens impossible, redundant networks, diesel failover, RAID.
2. **The V as a pipeline:**
   - Left side: intake and triage (a human adds a `claude` label in Jira, picked up within 5 minutes; lightweight vs full path), system understanding (code and wiki files, "every file it names must exist"), concept of operations (use cases with numbered edge cases, e.g. UC-E5 "user without the role is denied"), requirements and test plan, design and specs.
   - Base: build with parallel agents and TDD.
   - Right side: unit, integration and regression, UI/e2e (Playwright evidence), independent verifier, acceptance.
   - Each right-side step verifies its left-side partner. Acceptance "validates" intake.
3. **Requirements traceability matrix (RTM):** use case to requirement to design to task to test, with no orphans. "Agents love traceability." The test plan is written with the requirements, before code, and is the definition of done.
4. **Gates are typed:** deterministic gates (tests, types, schema, evidence freshness, "the scripts decide, not the agent"), adversarial agents and human gates (plan approval is a human `APPROVE-PLAN` comment, never the bot; human merge).
   - A separate cold model attacks the whole left-side definition against 11 hard gates (score 9/10, zero findings). The generator never sees the rubric.
   - A GAN-style builder/verifier pair climbs the V loop by loop.
   - A "JEV" classifier runs in shadow as a yes/no independent verifier.
5. **Concrete catch:** the coder reported "1996 of 1996 passing, ready_for_eval". The verifier ran the guarding test six times, saw it fail 4 of 6 (a `findByText` race) and rejected it on gates 2 (reliably green) and 8 (done-done). "Green, says the agent."
6. **Results:** incidents per month 11 to 4 (one from factory-built code). Only 6 of 68 tickets passed verification first time (over 90% of first "done" claims rejected, median 6 rounds). Median days from ticket to done fell from 73 to 16, with other tickets also faster. The trigger was three incidents in two days.
7. **Honest limits:** it is slow (hours of agent time and many tokens for a full V on a small change). Verifiability falls as you climb: verification (did we meet the requirement?) is cheap, but validation (did we build the right thing?) is still human work. The factory was rebuilt four times (v0 a Claude Code skill, v1 added a verifier, v2 the Jira factory, v3 one generator and one adversary because seven serial passes were slow). Next he wants a fast local "grill me" step before Jira.
8. **Take-home:** a skill that interviews you, researches your codebase and builds a V-model harness for your own intake and verification (`github.com/markjohnsoncardiobase/vmodel-harness-builder`). Acceptance PRs use Matt Pocock's pr skill (built on Dex Horthy's show-me) with a live branch instance, screenshots and before/after evidence to minimise human review time.


## Mentioned in the talk
Systems Engineering V-model, RTM, Jira, Claude Code, Playwright, Matt Pocock's skills (pr, grill-me), Dex Horthy's show-me, JEV classifier, GAN-style verifier, `vmodel-harness-builder` skill.
