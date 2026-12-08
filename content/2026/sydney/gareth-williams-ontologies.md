---
title: "Ontologies: AI's Operating Manual For Your Business"
speakers: "Gareth Williams (Principal AI Engineer, Wesfarmers AI Accelerator)"
day: 1
date: 2026-12-07
time: "12:30"
duration: 18
room: "AI Engineering"
summary: "Every business \"casts a shadow\": its rules are scattered across prompts, people, processes, wikis, spreadsheets, the data warehouse and app code. Prose is open to interpretation, and LLMs selectively forget rules buried in long prompts."
topics: ["structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/gareth-williams/"
slides: "/2026/sydney/slides/day1-1230-gareth-williams-ontologies.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Gareth Williams", "linkedin": "https://www.linkedin.com/in/gareth-williams-solutions-consultant/"}]
---
## Summary
Every business "casts a shadow": its rules are scattered across prompts, people, processes, wikis, spreadsheets, the data warehouse and app code. **Prose is open to interpretation**, and LLMs selectively forget rules buried in long prompts. The fix is to write the business down **once** as a queryable **ontology** that agents, software factories and new starters all consult at runtime.

## Key takeaways
1. **The failure he demoed:** "Put door NYC-0099 on the floor tonight, use whoever's free." The agent was *confidently wrong*: it picked a comedian whose certification had expired and a door past its 180-day service limit. Both rules existed in documents but weren't applied. Real-world parallels:
   - Replit/SaaStr 2025: the agent deleted production data during a code freeze.
   - Air Canada 2024: the chatbot invented a bereavement-discount policy and a court held the airline liable.
2. **One rule, hundreds of prompts.** Change the service interval and three agents end up with three different versions of it ("90 days", "180 days", "six months"). You need a **single source of truth** for rules, otherwise prompt debt piles up (echoing Drew's keynote).
3. **Accuracy evidence** (data.world 2024, plus a 2026 insurance benchmark using dbt Labs and Sonnet 4.6, 11 questions × 20 runs):
   - **64.5%** with SQL over the raw schema.
   - **90%** with an ontology added.
   - **About 98%** with a semantic layer too (spoken; the slide showed 90% for "three added data models").
4. **Five terms people mix up:**
   - Glossary: agreed words.
   - Taxonomy: words in a hierarchy.
   - Semantic layer: metrics defined once.
   - **Ontology:** types, relationships and rules, *independent of the data*.
   - **Knowledge graph:** the ontology applied to the data.
   - His line: "we're doing a lot of *graphs of knowledge*, not many *knowledge graphs*", because the rules aren't stored as a separate, queryable artifact.
5. **The standards stack, all around since about 2004, so LLMs already know it well:**
   - RDF/Turtle as the foundation, plus SKOS for the glossary.
   - Business, process and compliance models, mapped right down to individual schema fields (e.g. "this field is PCI-scoped").
   - **R2RML** maps database rows into the graph.
   - **SHACL** for rules and validation.
   - **ODRL** for policies, e.g. "this agent must escalate to a human when X".
   - **PROV** for provenance.
   - **SPARQL** for queries; an LLM can write the SPARQL for you.
   - **A reasoner** infers new facts mathematically (e.g. inheritance, or child→father→grandfather) without an LLM.
6. **The agent prompt shrinks to a state machine:** query the ontology → plan → check the plan against the ontology → act (escalating to a human where ODRL says to) → review with the queried rules in context. With this, the demo agent catches the expired certificate and the overdue door, and replans.
7. **Getting started:** appoint a steward or owner to resolve conflicts. **Start with one domain, one team, one process.** Interview subject-matter experts and reuse what you already have: the org chart, regulations, C4 models, glossaries. Reasoners and LLM inference then help it grow.
