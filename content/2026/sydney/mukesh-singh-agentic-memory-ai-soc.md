---
title: "Building Agentic Memory for an AI SOC: Why Our Semantic Cache Was the Wrong Answer"
speakers: "Mukesh Singh (Principal Detection and Response Engineer, Atlassian)"
day: 2
date: 2026-12-08
time: "13:00"
duration: 18
room: "Research"
summary: "Atlassian's SOC agents shared a context layer of Jira tickets plus a petabyte-scale warehouse. It grew huge and unreliable, and a semantic cache put in front of it made things worse."
topics: ["structure", "evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/mukesh-singh/"
slides: "/2026/sydney/slides/day2-1300-mukesh-singh-agentic-memory-ai.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Mukesh Singh", "linkedin": "https://www.linkedin.com/in/singh-mukesh2028/"}]
---
## Summary
Atlassian's SOC agents shared a context layer of Jira tickets plus a petabyte-scale warehouse. It grew huge and unreliable, and a semantic cache put in front of it made things worse. What worked was an "age old" structured key-value **Data Context Store**: facts only, one composite key, append-only labels and a three-state gate. His close: "a semantic cache is not a one stop solution... in our SOC, it was the wrong answer."

## Key takeaways
1. **Why the semantic cache failed.** The gaps he listed were re-run warehouse queries, about 95% of tokens re-read, "same prompt, same model, different fix", a corrected label that stayed at its original value, and a safety check that passed on empty evidence. The core flaw was the **similarity key**: "Why is detection A noisy?" and "Why is detection B noisy?" hit the same entry, so B gets A's stale answer. In a SOC, cross-contaminating one alert's context with another's risks losing true positives.
2. **What replaced it.** The Data Context Store has five tables: detection definitions, alert records, label history, agent execution history, and historical outcomes. They share one key, **tenant + detection + time window**. A single Data Ingestion Agent writes all five tables. The store sits *in front of* the old context layer, rather than fully replacing it.
3. **Four rules plus a gate.** The rules are facts only (not agent conclusions); provenance on every row; derived, never authoritative (so the data could be rebuilt by a deterministic script); and bounded slices (an "as of" date). The ingestion gate returns **PASS, FAIL or INSUFFICIENT_EVIDENCE**, replaying a proposed rule exclusion against past alerts (the slide example showed `tp_lost=1` giving FAIL). Slide line: "No evidence, no PASS."
4. **Retrieval of past cases.** Agents (tuning, detection, response and so on) never hold store credentials. They call an **MCP server with a service identity** and get task-specific slices instead of "paragraphs to paragraphs" of ticket context. Retrieval guardrails were exact-template SQL (stops an agent querying a year of petabyte data), tenant scoping, and cross-model review, where two models' outputs on the same context go to a judge model.
5. **Evals and numbers.** There were three measurements: no true-positive regression, warehouse queries, and tokens/cost, checked by an LLM judge with rules. Result 1: SQL calls fell **about 60%** on a sampled set. Result 2: replayable evals, comparing store off against store on with the same model, task and window. That lets them tell whether a regression came from the harness, the upstream data or the store.
6. **His build recipe:** pick one key, store facts only, make labels append-only (so you can go back in time), gate with three answers, and replay before you trust it.


## Mentioned in the talk
Jira, MCP server, data warehouse/security data lake (petabyte scale), LLM judge, cross-model review service. No papers cited.
