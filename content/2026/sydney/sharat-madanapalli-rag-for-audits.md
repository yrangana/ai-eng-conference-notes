---
title: "From Documents to Defensible Evidence: Rethinking RAG for Audits"
speakers: "Dr Sharat Madanapalli (Founder, InTune AI)"
day: 2
date: 2026-12-08
time: "13:20"
duration: 18
room: "Software Engineering"
summary: "\"RAG is neither dead nor alive. It's Schrödinger's cat.\" Don't pick a RAG pattern from the hype cycle: find your constraint, then design your RAG around it."
topics: ["structure", "evals"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/sharat-madanapalli/"
slides: "/2026/sydney/slides/day2-1320-sharat-madanapalli-rag-for-aud.jpg"
slideCount: 3
partlyFromCaptions: false
links: [{"name": "Dr Sharat Madanapalli", "linkedin": "https://linkedin.com/in/sharat910"}]
---
## Summary
"RAG is neither dead nor alive. It's Schrödinger's cat." Don't pick a RAG pattern from the hype cycle: **find your constraint, then design your RAG around it.** In audits the constraint is **trust**. Auditors' job is to distrust, so one hallucinated citation can undo the 95% that works. Earn trust with **verifiable citations**, show **evidence rather than assessments**, and **build evals and context with the experts**.

## The problem
- An audit is a **checklist of about 450 questions** plus **50+ operator documents** (manuals, letters, system exports, addenda). An auditor spends about **5 days** drafting first responses, then does on-site interviews.
- Example question: *"Does the operator's fatigue risk management process, **as accepted by CASA**, require **rest periods to be recorded** for all crew on **night operations** **since the last audit**?"* Why that's hard:
  1. **Semantic gaps:** the manual says "crew rest scheme".
  2. **Domain jargon:** what "accepted" looks like.
  3. **Multiple sources:** manuals, an acceptance letter, the rostering-system export.
  4. **Exact keywords:** "night" must match.
  5. An implicit **time filter**: "since the last audit".

## Key takeaways
1. **Lesson 1: find your constraint, then design your RAG.** Their first demo was standard RAG (chunk, embed, retrieve top-k, answer) and it failed in two ways:
   - **PDF parsing:** two-column layouts and tables get interleaved, and scanned non-English documents get mangled glyphs.
   - **Retrieval misses things:** §4.2 says "rest recorded for all flight operations" (looks compliant), but §4.3 on the *next page* excludes night operations. If §4.3 isn't retrieved, the answer is wrong.
   - **Their fix: drop retrieval for the per-question step.** All audit documents together exceed the 1M-token context, but **the documents relevant to one checklist section fit comfortably**. They **map documents to checklist sections** (ORG 1.01, FLT 2.03, SEC 3.02, MNT 4.05…) and give a **multimodal long-context model (Gemini)** every page that matters for that question. That removes parsing, chunking and search failures from the answering step.
2. **Lesson 2: earn trust with citations.** Early on, about 2% of answers cited documents that didn't exist ("Safety Manual revision 4"), and the auditors nearly walked away. It took **three versions to cite a paragraph reliably**:
   - **v1, page numbers:** 4–5 pages off. LLMs confuse printed page numbers with PDF index pages and can't count appended page images.
   - **v2, model-generated search strings matched against the PDF:** 70% found, **only 30–40% in some languages**, because of whitespace, tables, line breaks and non-English text.
   - **v3, now in production: a layout parser extracts blocks, and the agent cites block IDs via a tool.** **More than 99% of citations matched, with 4× more citations per answer.**
   - Agent output pattern: an evidence list (acceptance letter p.1; Crew Rest Scheme §4.2 p.14; roster export: "212 night duties logged, 0 rest entries recorded") → an AI draft: *not compliant*, with each claim footnoted.
3. **Then it cited too much.** An auditor saw 10 citations on one question, including a safety-manual policy statement for a maintenance question, and "frowned".
4. **Lesson 3: build evals and context with the experts.** They invested in listening in three ways:
   - **Fortnightly calls** walking through outputs together.
   - **In-product feedback** (thumbs up or down, comments like "not how an auditor would word it").
   - **Evals from real outcomes:** auditors edit the AI draft and upload their **final submitted checklist**, so every question in every audit becomes a labelled eval (AI said compliant / auditor said not compliant). Past audits are used to iterate.
5. **What the evals revealed:**
   - **Over-citing came from over-reading.** Asked which documents are relevant, the AI *always picks more*. Fix: the AI *suggests* the document-to-section mapping and **the auditor approves or rejects each one**. Optimise **total human + agent throughput**, not maximum delegation.
   - **"Similarity ≠ evidence."** They took audit guidance buried in manuals and SOPs and **injected per-question context**: *"Usually found in: crew rest scheme, roster records. Not enough on its own: a policy statement without a supporting procedure. Do not cite: the general fatigue policy in the safety manual."*
   - **"Show me the evidence, not the assessment."** Auditors didn't care whether the AI judged a question compliant. They wanted the relevant evidence so they could make the call themselves. The UI became an evidence-review screen with citations to step through, and the AI's verdict is just a labelled draft.
6. **UX matters more than the agent for adoption.** **Chat was the wrong interface** for this user group. "Apart from the word AI on some screens, you can't tell there's AI." Agents work behind the scenes on document mapping and evidence extraction; the human keeps the judgement and feels in control.
7. **Closing:** "Talk to them as much as you can… otherwise you'll sit there thinking you need a smarter model or a smarter harness, and none of it will work."


## Mentioned in the talk
Multimodal long-context models (Google Gemini, 1M context) · layout parsers (block extraction) · InTune AI **Vouch** (citation engine, waitlist, Claude MCP connector) · CASA (Civil Aviation Safety Authority) context.
