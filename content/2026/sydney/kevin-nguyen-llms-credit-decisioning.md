---
title: "How We Introduced LLMs into Credit Decisioning Safely"
speakers: "Kevin Nguyen (Senior Product Engineer, Skip)"
day: 2
date: 2026-12-08
time: "12:00"
duration: 18
room: "Leadership"
summary: "Skip took a home-loan assessment that was fully manual (1–2 hours per application) and automated it without letting an LLM make the final call on anything it can't prove. The design principle is to trust code and agreement between independent approaches, and route everything else to a person."
topics: ["structure", "people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/kevin-nguyen/"
slides: "/2026/sydney/slides/day2-1200-kevin-nguyen-llms-credit-decis.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Kevin Nguyen", "linkedin": "https://www.linkedin.com/in/kndwindev/"}]
---
## Summary
Skip took a home-loan assessment that was fully manual (1–2 hours per application) and automated it without letting an LLM make the final call on anything it can't prove. The design principle is to **trust code and agreement between independent approaches, and route everything else to a person**. He argues the same three parts (high-quality input, deterministic output, confidence iteration) generalise to any high-risk industry.

## Key takeaways
1. **The process being automated:** verification (declared values vs uploaded documents), then policy checks (e.g. overtime with 2-year history counts at X%, casual role under 12 months needs an employer letter, gift deposit needs a stat dec), then a serviceability calculator. The outcome is unconditional approval, conditional approval or decline. The target is 20–30 minutes per application, with human judgment only where it matters. (Slide: ~46 and 40 minutes for apps #65/#66 today, with 15 and 24 minutes as the "desired" figures. The MC later quoted "two hours to 29 minutes". Treat that as her paraphrase, not a measured result from Kevin.)
2. **High-quality input via an ensemble.** Documents are classified first. A real payslip upload turned out to be a Hungry Jack's receipt. Fields are then extracted by several approaches (in-house and vendor), each scored against a **golden set** (slide: approach B led at 93% over 120 cases). A value goes downstream only if the approaches **agree** (3/3 on the `net_pay` example). Otherwise it goes to human review.
3. **Knowing which values are wrong matters more than raw accuracy.** His line: a system that is 99% right but can't say which 1% is wrong is hard to trust. One that is right 50% of the time but flags the 50% it can't trust is usable. Where the ensemble disagreed with human labels, the human label was the one that was wrong.
4. **Deterministic output with tiered outcomes.** Every run is replayable (`input.json` to `output.json`, same input gives the same output). A deterministic check that passes is a strong PASS. As soon as an LLM is involved in a check, the best it can return is **REVIEW**, never PASS. Example: "CBA" vs "Commonwealth Bank of Australia" is judged the same by the LLM, a credit assessor confirms it, and the pair is added to a known-entity collection. The next occurrence then passes deterministically. The LLM is effectively training the deterministic layer through human confirmation.
5. **Agent-friendly CLI plus aggressive backtesting.** `rules run --application <id> --json` prints structured results. It runs in a sandboxed cloud harness so agents can safely backtest new rules and policies against all historical applications before promotion.
6. **Four failure modes, ranked.** Extraction limits (low risk, because a failed field already triggers review). **False positive** (system passes, person would fail) is "the one that matters" because it costs trust, not time. Limited data (don't promote the rule, run it in testing until there's enough data, and a human does that case manually). Imprecise specification (e.g. "recent payslip" read as ≤30 days vs ≤60 days, so a 45-day-old payslip fails or passes depending on the reading). He found this by interviewing assessors for two hours and still getting an incomplete rule list.
7. **Confidence loop in production:**
   - Rules passing backtests go to **shadow testing**, where they run live but aren't acted on.
   - Assessors give minimal feedback: agree or disagree, and why. They don't see engineering primitives. Each disagreement is classified as a "system limit" (stays with a person) or "built wrong" (fix and retest).
   - After go-live, rules get **sampling audits** every two weeks. Skip's volume has grown 3x this year, so they're moving to sampling "an x amount" per rule. A wrongly passed rule is a **P0**: he drops everything, reverts the rule, then investigates.


## Mentioned in the talk
None by name beyond Skip's own LEAP system and an unnamed set of "vendors" for document extraction. No models, frameworks or papers were cited.
