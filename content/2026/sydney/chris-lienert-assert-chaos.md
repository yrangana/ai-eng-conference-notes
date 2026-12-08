---
title: "Assert Chaos"
speakers: "Chris Lienert (Senior Principal Engineer, Smart AI Connect)"
day: 2
date: 2026-12-08
time: "16:40"
duration: 18
room: "Software Engineering"
summary: "When robots write the code, volume goes up and the usual quality gates (linting, human review, coverage) are only the baseline. Borrow from hardware testing (\"what if I drop it and hit it with a hammer?\") and assert chaos: run deterministic fuzzing, simulation and fault injection from laptop to CI to UAT to production."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/chris-lienert/"
slides: "/2026/sydney/slides/day2-1640-chris-lienert-assert-chaos.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Chris Lienert", "linkedin": "https://www.linkedin.com/in/chris-lienert-194248100/"}]
---
## Summary
When robots write the code, volume goes up and the usual quality gates (linting, human review, coverage) are only the baseline. Borrow from hardware testing ("what if I drop it and hit it with a hammer?") and **assert chaos**: run deterministic fuzzing, simulation and fault injection from laptop to CI to UAT to production. Close the loop with a **triage bot**, which he says is the only agentic part of the whole system.

## Key takeaways
1. **Chaos here is deterministic, not LLM-driven.** He stressed it several times: the "chaos agent" is not agentic. It uses property tests, fuzz regressions and seeded simulations that can be replayed, so a failed nightly can be re-run locally. The tooling has been around for at least a decade.
2. **Lineage:** American Fuzzy Lop (AFL, the fuzzer, named after a rabbit; someone threw all of *War and Peace* at a text input), then Apple's 1983 "Monkey" desktop accessory (UI testing by random input), then Netflix's Chaos Monkey (retired since). Netflix reportedly sat out a major cloud outage about ten years ago because they had already rehearsed it.
3. **Layered pipeline:**
   - Local: property tests, fuzz regressions, simulations, simulation replays.
   - CI: lighter property tests plus simulation and regression seeds ("CodeBuild PR checks (chaos)"). Each run is unique, and you give it a time budget, e.g. "for five minutes run these inputs".
   - Nightly: whole-system simulation that randomly injects delays at I/O boundaries (every worker, API and database connection). It runs **10 minutes a night**, which keeps the GitHub bill down.
   - UAT: a custom chaos agent plus the product's existing client simulator (slide: five simulated supplier companies, each with 48 controls and 154 signals), running near-production data.
   - Production: an adversarial agent with its own database and a barrier stopping simulated data crossing into real data. You tune the run time and the latency range, and start small.
4. **It found real bugs.** It found bugs in their own code, and one in a Microsoft .NET framework library. Microsoft patched it within a couple of days of him noticing, so he can't claim credit. Flaky chaos failures are real findings: agents tend to dismiss them ("if I run it again it probably won't happen"), but they should still be fixed.
5. **Triage bot, his top recommendation:** Sentry alert, then Slack, then an agent that triages, opens a **fix PR** and runs a **post-mortem** (why it happened and what changes so it doesn't recur). His line: "if you get nothing else from this talk, forget the chaos. Just write a triage bot."
6. **Chaos bucket:** a failure found anywhere makes later test runs emphasise that code area. He applies it to isolated tenants, which are the biggest risk for them. He calls the result "the theory, at least, of self-healing code". Evidence is thin: the last 90 days of production Sentry showed essentially one bug (a stale-browser caching problem), with the caveat that they have few clients and little traffic.


## Mentioned in the talk
- American Fuzzy Lop (AFL), a fuzzer; Apple "Monkey" (1983); Netflix Chaos Monkey (retired).
- Sentry, Slack (free tier), GitHub, AWS CodeBuild (shown on slides), cfn-lint, ESLint/TSLint (mentioned for linting), Microsoft .NET.
- A hardware engineer's blog post (he gave the name as "Dan Liu") arguing software testing should borrow from hardware testing. He didn't give the title or URL.
