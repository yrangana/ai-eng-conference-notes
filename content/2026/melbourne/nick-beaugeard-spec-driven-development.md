---
title: "Spec driven AI development - A Real World Perspective"
speakers: "Nick Beaugeard (Managing Director, Released Pty Ltd)"
day: 2
date: 2026-06-04
time: "12:00"
duration: 18
room: "Software Engineering"
summary: "In AI development the spec is the source of truth and the code is a build artifact, so keep and update specs instead of throwing prompts away."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/nick-beaugeard.php"
slides: "/2026/melbourne/slides/nick-beaugeard-spec-driven-development/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Nick Beaugeard", "linkedin": ""}]
---
## Summary
Nick's loop goes from spec to human-approved plan to atomic tasks to a build of code, tests and docs, with agents updating the spec as things change. He writes specs from customer meetings, and the spec doubles as a contract and as governance for whoever asks why a change was made months later. Thin specs still produce poor software, and specs need pruning.

## Key takeaways
1. **"We've all been backing up the wrong files."** Teams treat the code as the asset: they review it, version-control it and protect it.
   - But "we rewrite our prompts every time and instantly forget what they were", so the intent behind the code gets thrown away.
   - In an AI workflow the spec is the real asset, and it is also the most important piece of context an agent can be given.
2. **The "AI Groundhog Day" problem.**
   - "Build a user management screen" → wrong. "No, use our design system" → wrong. "No, support Entra ID or Okta" → wrong. "No, not like that" → rage-quit.
   - In the slide's words, most prompting is "iterative telepathy". Every "no, not like that" is a wish that the spec already existed.
   - A `design_system` folder, or a designer's HTML/CSS mock-up dropped into the repo, doesn't ground the model. The agent writes into the mock-up folder half the time.
3. **"The spec is the source of truth. The code is a build artifact."** It works like a compiler: nobody hand-edits emitted assembly. The source changes and the build reruns.
   - His test: **"If you can regenerate it, it is a build artifact."**
   - That covers source code, unit and integration tests, API references and docs, scaffolding, wiring, config, and even the infrastructure.
   - What humans must keep is the spec, the architecture decisions (ADRs), the acceptance criteria and the judgement calls behind them.
   - He admits it's not absolute: things like a carefully tuned UI animation rarely make it into a spec and still need to be kept.
4. **The loop: SPEC → PLAN → TASKS → BUILD.**
   - The spec holds intent and guarantees, written to be testable.
   - The plan covers architecture and approach and is human-approved.
   - Tasks are atomic, ordered and independently checkable. They become work items in GitHub, Notion or Azure DevOps that an agent orchestrator (for example Symphony) works through, so agents are treated like a dev team.
   - The build produces code, tests and docs together.
   - Agents must **update the spec as the build changes it** ("I learned it by getting it wrong"), and the customer must be told what changed.
   - The spec becomes a managed artifact, and with a good spec plus design system the product can be regenerated in another language.
5. **He writes two specs.** One is a human-facing requirements spec and the other a technical spec. The spec is also a contract with the customer, not just with the agents.
6. **How he builds a spec.**
   - He runs an hour-long meeting with the customer, opening with "what business problem are we trying to solve today?" and then moving into architecture choices (web, mobile…).
   - The Zoom/Teams transcript goes through his spec skill, which produces Markdown. That is converted to Word for the customer to mark up, and a few rounds later the spec is locked.
   - "I spend more time now on the spec than I actually do on running the code". He reads tests and results rather than code.
7. **Claimed payoff.**
   - Teams using spec-first workflows see **about 10 times fewer "regenerate from scratch" cycles**.
   - The full human time around a major feature in a large application (scoping, issues, tests, customer review) drops to **under eight hours**.
8. **Industry convergence.** "Eight vendors, one direction": GitHub Spec Kit, AWS Kiro, OpenSpec, BMAD-METHOD, Claude Code, Cursor rules, Tessl and Antigravity all ship some form of spec-first development.
9. **The real customer is "Future You". It's governance.**
   - "Claude added this" turns into "Why?" three months later, "Who approved this?" at six months, and "Can we change it safely?" at twelve.
   - If the only documentation is a prompt that vanished from a terminal, "you have built technical debt at AI speed."
   - Branch protections, PRs, unit tests and CI/CD are all governance, and the spec is the next piece of it.
10. **Where it still bites, and the close.**
    - Thin specs still fail ("shitty specs deliver shitty software").
    - Regenerations are non-deterministic, so pin versions and lock tests.
    - Specs rot like comments and need pruning.
    - His closing line: **"AI changed who writes the code. It doesn't change who owns the decisions."** The slide adds: "The specification is the program. Everything else compiles."

## Mentioned in the talk
GitHub Spec Kit, AWS Kiro, OpenSpec, BMAD-METHOD, Claude Code, Cursor rules, Tessl, Antigravity
Codex, Base44, ChatGPT, Symphony (agent orchestrator)
GitHub, Notion, Azure DevOps (work items), Okta, Microsoft Entra ID, Zoom/Teams transcripts
His spec skills microsite: compilingintent.com
