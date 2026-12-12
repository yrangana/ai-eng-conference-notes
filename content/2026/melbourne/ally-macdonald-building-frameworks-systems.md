---
title: "Building Frameworks Building Systems"
speakers: "Ally Macdonald (Staff Builder, Stile Education)"
day: 1
date: 2026-06-03
time: "12:50"
duration: 18
room: "Software Engineering"
summary: "To scale classroom interactives from a few a year to hundreds, Stile treated code as a build product of schemas and verified pipelines, then fixed the CI and merge bottlenecks around it."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/ally-macdonald.php"
slides: "/2026/melbourne/slides/ally-macdonald-building-frameworks-systems/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Ally Macdonald", "linkedin": ""}]
---
## Summary
Ally's pipelines bootstrap each interactive, explore it like a student to build a state machine, and write tests that make it accessible. The harder work was everything else: build drift, PRs not building and a merge queue that could not keep up, which he fixed with AI-assisted rewrites and a Monte Carlo simulator. About 250 interactives shipped with effectively one engineer.

## Key takeaways

1. **The scaling problem.** Post-acquisition (Curriculum Associates), Stile expanded from science into maths and had to scale interactive classroom games.
   - The target went from about 4 per year a few years ago, to 20 last year, to a promised 200 for potentially a few million students.
   - This had to happen without growing the engineering team, while also migrating the existing backlog and fixing accessibility.

2. **Reframe: encode the code as content or data, not as the artifact you care about.** *"We don't care about the code itself, but we care about being able to make them with as little effort as possible."*
   - The schema (metadata, executor, arguments, tests) is the contract and matters. "The code matters very little."
   - Built on his side project **"Lambdas at Home"**: a YAML schema to define a function runnable locally or remotely (for example a RubyWasm executor, secret args, inline test assertions), run via GPT-OSS and a flavor of Kimi K2.5.
   - With the right scaffolding, security, and automatic verification, "you're essentially defining invariants for a very specific task in a very specific context."

3. **The interactives pipeline = bootstrap + improvement.**
   - Bootstrap: run discovery (an LLM writes `bootstrap.sh`, then verify host/port and no launch errors), migrate to a monorepo (make it standalone), set up CI/deploy infra, upload assets to a CDN, and test a deploy build.
   - The Rust `run_with_evaluation(...)` loop: prompt, then checks like `healthcheck` and `find_hardcoded_paths`, then re-prompt, with 7 retries.
   - The rule: "make as few changes as possible to the target to preserve its integrity."

4. **The improvement pipeline auto-generates accessible interactives.**
   - Explore the interactive and **build a plausible state-machine representation as a "student"**: interact with the most obvious feature, repeat to a stopping condition, backtrack.
   - Then **auto-write tests from each final state**. A cheap or good model works, as it "doesn't matter, you have a definitive state."
   - Output: a fully accessible game (screen reader and keyboard support) with minimal intervention, where there was none before.

5. **The real problem was everything around the pipeline.** Three bottlenecks moved back the chain. *"It's just like, everything else."*
   - **Pie #1, minimising drift:** their homegrown Git-backed build coordinator "Armchair General" (a build graph of "products") got a new feature to generate build products on the fly via safely vibe-coded scripts. The hardest part wasn't the code: "it was talking to everyone who had a better idea... we have some really good SMEs."
   - **Yak #2, PRs not building:** he rewrote the Buildkite autoscaler ("Rasputin") in a day, plus a "Zombie Killer" for buggy agents. It got logs, tracing, metrics and observability by default. Claude ("Clawt Frost") enabled the one-day rewrite.
   - **Yak Pie #3, PRs not merging:** their custom merge-queue "Batch Brewer" wasn't scaling. He vibe-coded a simulator (integrating Git, mock Buildkite, GitHub) for **Monte Carlo simulations** of new strategies without touching production, then parallelized by grouping mutually-exclusive PRs. **90th-percentile time-to-merge dropped from 16 hours to under 3 minutes.**

6. **Don't cede good engineering practice to AI-generated code.** They shipped or migrated **250 interactives** with effectively one engineer.
   - Closing warning: *"Don't cede good engineering practices to waves of bad code"*.
   - Use AI to build and reinforce frameworks that lift the whole team.

## Mentioned in the talk
- Stile Education / Curriculum Associates
- "Lambdas at Home" (his YAML-schema function-runner side project)
- GPT-OSS, Kimi K2.5
- RubyWasm
- Rust (pipeline loop language)
- Armchair General (homegrown Git-backed build coordinator / build graph)
- Buildkite; "Rasputin" (rewritten autoscaler) and "Zombie Killer"
- Batch Brewer (homegrown merge queue) and Monte Carlo simulator
- Claude ("Clawt Frost")
- Docker, CDN
- Cognition (cognition.run, sponsor slide)
- Hiring: careers.stile.dev
