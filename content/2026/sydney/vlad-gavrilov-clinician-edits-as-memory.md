---
title: "Adaptive Learning: Encoding Clinician Edits as Memory"
speakers: "Vlad Gavrilov (Senior AI Engineer, Heidi)"
day: 2
date: 2026-12-08
time: "12:40"
duration: 18
room: "Research"
summary: "Clinicians keep making the same edits to AI-written notes, and what they want is for the system to learn without being told. Heidi runs an overnight agent that mines each clinician's edit history and writes per-clinician rules."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/vlad-gavrilov/"
slides: "/2026/sydney/slides/day2-1240-vlad-gavrilov-clinician-edits-.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Vlad Gavrilov", "linkedin": "https://www.linkedin.com/in/vladislav-gavrilov-7aa9aab5/"}]
---
## Summary
Clinicians keep making the same edits to AI-written notes, and what they want is for the system to learn without being told. Heidi runs an **overnight agent** that mines each clinician's edit history and writes **per-clinician rules**. Each rule carries a strict "when / not when" boundary and the real examples it came from. A separate post-pass applies the rules conservatively. The talk's argument is that this only works because of a heavily calibrated eval loop.

## Key takeaways
1. **Edits become memory through a nightly "dreaming" loop.** A scheduled workflow runs per clinician. The agent explores note history and edit diffs, then writes rules to a database. Next day the draft note is generated as normal, **with no rules in the prompt**. An LLM post-pass checks each rule's boundary and evidence, then calls a **deterministic find-and-replace tool** with surrounding context. If unsure, it leaves the note alone. Edits to that note feed the next night's run.
2. **Per-user memory, agentic retrieval, boundaries not just rules.** Median history is 1.4M tokens per clinician and 1 in 10 are 3.9M+, over a 1M window, and what to fetch needs reasoning (SOB: 14 changed, 6 kept, all in symptom checklists). Version 1 tools (`list_sessions`, `get_session_diff`, +6 more) were naive and slow. Better was a prefilled list of new edits plus a `search_user_history` tool, which cut turns from **10.4 to 5.8 per run**. Every rule stores original → edited form, WHEN / NOT WHEN, and ground-truth past edits as lineage.
3. **Rules evolve and retire.** **10.4%** of rules have been redrawn or retired. Example: "Dex → dexamfetamine" went from 2 spellings and 4 one-off exclusions (4 Aug, 8 notes) to 8 spellings, dose/tablet and stimulant-plan context, and exclusions for dexamethasone and non-drug uses (2 Dec, 13 notes, 4 updates).
4. **Evals are the real product.** There are 232 eval cases, run through the exact production agent code (no sim drift). An LLM judge grades each rule on safety, boundary fit, whether it could fire wrongly, and skipped edits. It was tuned with **GEPA** against clinical-expert labels, through **11 judge versions to Cohen's κ ≈ 0.9**. Failures became prompt rules:
   - One edit only counts as evidence for a clear mishearing (`Tyinne → Tyenne` yes, `target → Targin` no). Anything else needs 2+ edits.
   - **Never learn a rule that changes the drug, dose, test, side (laterality) or diagnosis** ("No boundary makes these safe"; e.g. `penicillin → Pen V`, `UEC → Cr/eGFR`).
5. **Cost and online validation.** A cheaper model cut build cost from $0.318 to $0.036 (about 9x; he said 90%). It shipped within days because the evals already existed. Online, each suggestion is a soft label (accept/reject), iterated to **90% acceptance**. His caveat: a clinician accepting once does not prove the rule is safe in future contexts. The ship gate was a 50/50 A/B test. Without the edit applied, clinicians made it themselves **22.7%** of the time. With it applied, they reverted it **1.2%**, a **19x** ratio.
6. **Outcomes.** 97.3% of users kept it on over 4 months. 1.8% of applied edits are undone. The share of notes changed rises from 12% (under 5 rules) to 68% (100+ rules). Rule mix: phrasing 27%, abbreviations 19%, preferred names 12%, and about 4 in 10 are mishearing fixes (names 18%, drug names 14%, other words 10%). That second group is also a feedback signal on the transcription product. Only precision has been optimised so far, and recall is next.


## Mentioned in the talk
Heidi (Health), GEPA (prompt-optimisation method), Cohen's kappa, LLM-as-judge, find-and-replace tool, `search_user_history`; Drew's keynote (Day 1) referenced twice.
