---
title: "The Machine That Changed the World, vAI"
speakers: "Andre Kolodochka (Solutions Engineer, Sonar)"
day: 1
date: 2026-12-07
time: "14:10"
duration: 18
room: "Industry"
summary: "Software factories are an old idea (Toyota), but AI breaks the \"human reviews it\" step: code is abundant and confidence is scarce. He argues you must engineer confidence with a four-part formula, Code Confidence = Intent × Guiderails × Verification × Evidence, where a zero in any term gives zero."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/andre-kolodochka/"
slides: "/2026/sydney/slides/andre-kolodochka-machine-that-changed-the-world/"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Andre Kolodochka", "linkedin": "https://www.linkedin.com/in/andrek/"}]
---
## Summary
Software factories are an old idea (Toyota), but AI breaks the "human reviews it" step: code is abundant and confidence is scarce. He argues you must engineer confidence with a four-part formula, **Code Confidence = Intent × Guiderails × Verification × Evidence**, where a zero in any term gives zero. Sonar's products map to each term.

## Key takeaways
1. **Toyota analogy:** 1980s "build, then fix" vs 1990s "ship it right". The five principles are quality first, fix systems not symptoms, design for manufacture, solve problems as they occur, and let anyone stop the line. Agile, Kanban, error budgets and CI all descend from this, but they assume human review.
2. **Volume without throughput** (NBER Working Paper 35275, Demirer, Musolff & Yang, slide): async agents give lines of code +2450%, files touched +400%, commits +240%, PRs +170%, repos +80% but releases only +30%. His point is that human in the loop doesn't scale (he spoke of 2000%).
3. **Cognitive surrender** (Shaw & Nave, Wharton 2026): people followed AI advice 93% of the time when it was right and 80% of the time when it was wrong. Adoption: 5% of orgs run autonomous agent factories today, 34% expect to in a year, 39% in financial services (Sonar State of Code survey, n=1,026; FS n=106).
4. **Large codebases hurt agents:** pass rates on code-translation tasks are 91% under 10k LOC, 67% at 10–50k, and 15% above 50k (RepoMod-Bench). There is a 30x variance in token use on the same task (Bai et al.). Errors compound: METR's 50% time horizon is now many hours, but the 80%-success horizon is far shorter.
5. **LLM judges are unreliable:** 7–17% of verdicts change on identical replication (PayPal AI, arXiv 2610.12083) and 7–34% flip under one scripted challenge (Meta, arXiv 2608.12645). Exploit speed is rising: critical CVEs attacked per 10,000 published reached 536 in 2025 (zerodayclock.com). He quoted Satya Nadella: wrap non-deterministic models in "strong, deterministic system design".
6. **The formula:** Intent (specs, standards, security rules, evals/quality profiles), **Guiderails** ("not guardrails": they nudge the agent to stay on the road), Verification, Evidence ("what helps you sleep at night"). The pipeline slide shows specs and evals feeding a coding agent, in-loop verification, PR flow agent, parallel code review and verification, a fix agent, then a quality gate before test/build/deploy.
7. **Verification is two-sided:** deterministic (syntax, SCA, data/control flow, taint, architecture, secrets) plus agentic (intent, business logic, authz, token/OTP misuse, deep semantics, performance). Vendor claims: Sonar Vortex gives up to 36% lower token use and 92% fewer issues in committed code. Evidence means generated reports against PCI DSS and OWASP Top 10.


## Mentioned in the talk
SonarQube, Sonar Vortex, NBER WP 35275, Shaw & Nave (Wharton 2026), RepoMod-Bench, Bai et al. token-consumption paper, METR time horizons, PayPal AI and Meta LLM-judge papers, zerodayclock.com, Juice Shop, Claude Mythos, Satya Nadella quote.
