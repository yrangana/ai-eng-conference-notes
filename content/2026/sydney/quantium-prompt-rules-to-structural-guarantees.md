---
title: "From Prompt Rules to Structural Guarantees: The Harness Behind a Production Analytics Agent"
speakers: "Jiggy Kakkad (Staff AI Engineer, Quantium) & Tinus Willemse (Executive Manager, AI & Data Science, Quantium)"
day: 2
date: 2026-12-08
time: "15:20"
duration: 18
room: "Software Engineering"
summary: "Prompts define behaviour but cannot enforce it. Quantium's Checkout AI (a retail analytics agent) went from a report that looked useful but had three wrong numbers to one where the model never calculates, writes or formats a number, and code checks everything else."
topics: ["evals", "code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/jiggy-kakkad/"
slides: "/2026/sydney/slides/quantium-prompt-rules-to-structural-guarantees/"
slideCount: 1
partlyFromCaptions: true
links: [{"name": "Jiggy Kakkad", "linkedin": "https://www.linkedin.com/in/jiggy/"}, {"name": "Tinus Willemse", "linkedin": "https://www.linkedin.com/in/marthinuswillemse/"}]
---
## Summary
Prompts define behaviour but cannot enforce it. Quantium's Checkout AI (a retail analytics agent) went from a report that looked useful but had three wrong numbers to one where the model never calculates, writes or formats a number, and code checks everything else. They add enforcement at three points: **before the user** (answers), **before the merge** (changes) and **before production** (builds).

## Key takeaways
1. **The failure case:** a "Snacks, last 13 weeks" report showed sales growth +8.40% (wrong reference week), crackers +12.60% (invented, "made up last year's sales") and average price +0.12% (0.1230 misread; it is 12.3%). The recommendation, "extend crackers ahead of Easter", rested on those numbers.
2. **Numbers come from tools, not the model.**
   - Every calculation runs in MCP tools or sandboxed Python and returns a **named dataset** (e.g. `d_7c41a2`). The real growth was 3.2%, not 8.4%.
   - The model sees and reasons over numbers but never writes them.
3. **Typed `<val/>` references instead of written numbers.**
   - The synthesiser writes a tag with dataset, column, `where` and format (`percent_signed`). Deterministic report-builder code looks up the cell and renders it. Crackers became +1.10%, so the recommendation looked shaky.
   - Each column declares its type, so a mismatched format (e.g. currency on a percent column) is refused with `FORMAT_MISMATCH`. After the fix the recommendation flipped to "review Snacks pricing: shoppers are paying more and buying less".
4. **Refusals are feedback, retries are bounded.**
   - The builder returns the unknown column, the available columns and "did you mean…?". Slide quotes: "A refusal has to be feedback." and "A retry has to end. Two tries, otherwise we leave it out." Tinus: better to show no number than a wrong one.
   - Architecture: Understand (6 parallel model calls) → Router (code, can refuse early) → Orchestrator → Analyst → MCP/Python → Synthesiser → Report builder (code) → final checks.
5. **Evals are the backstop, and mostly plain code.**
   - Every wrong report becomes a golden case (trace → failure case → golden case → fix). The Snacks case asserts `metrics_query` was called with `latest_weeks`/13 and lists forbidden substrings (`+8.40%`, `+12.60%`, `+0.12%`).
   - Six metric groups: understood the question (code), right data (code + judge), figures true (code + judge), report healthy (code), safe to answer/injection (code), useful (judge only).
6. **The coding harness: skills guide, gates enforce.**
   - Grew from 5–6 skills and 10–15 rules to **35 skills and 80+ rules**, including `pr-flow`, `model-upgrade-eval` (picks the model per agent node) and `sop-authoring` (numbers checked on live data). Each stage still has a named human step, e.g. "approves every PR".
   - Every change, human or agent, clears the same gates: local hooks, then a PR contract (risk, rollback, pasted test output, an accountable human), then CI, then review (depth set by changed files, eval results attached), then a merge queue.
   - Before production: merges auto-deploy to dev with a version tag, integration tests run on UAT, release promotion is manual at cutoff, and QA runs integration tests. They don't rebuild images between environments. About eight months of use.


## Mentioned in the talk
Checkout AI, MCP tools, sandboxed Python, Jira, GitHub Actions and merge queue, Dependabot, Datadog, Sonar, Anthropic's AI-native SDLC playbook (adapted), DORA metrics.
