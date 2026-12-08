---
title: "The Guess Never Becomes a Fact: Provenance-Governed, Model-Free Memory for LLMs"
speakers: "Asha Soman (AI Software Engineer, TensorPRO)"
day: 1
date: 2026-12-07
time: "13:50"
duration: 18
room: "AI Engineering"
summary: "Persistent memory has a failure mode beyond bad retrieval. An assistant's own unsupported guess gets stored, then comes back in a later session as if it were a fact (\"a hallucination that has acquired a memory\")."
topics: ["structure", "evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/asha-soman/"
slides: "/2026/sydney/slides/day1-1350-asha-soman-provenance-governed.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Asha Soman", "linkedin": "https://www.linkedin.com/in/aasha-soman/"}]
---
## Summary
Persistent memory has a failure mode beyond bad retrieval. An assistant's own unsupported guess gets stored, then comes back in a later session as if it were a fact ("a hallucination that has acquired a memory"). Her fix is to make **provenance structural**. Every memory record carries its origin, AI-generated guesses are held back from factual context, and retrieval is a fixed policy rather than an LLM.

## Key takeaways
1. **Relevant is not the same as trusted.** Her example: an assistant guesses "customer is on the Enterprise plan", and a week later retrieval surfaces it confidently. Retrieval is working as designed, but the record's origin was never recorded. Slide: "Where did this information come from, and what gives it the authority to be treated as fact?"
2. **Memory is separate infrastructure from the model.** The app owns the conversation and the LLM call (Claude, GPT or local). EDN is called through APIs: request → returns a **SIP** (session initiation package) → the app calls its model with prompt plus SIP → the app saves the exchange back. Lifecycle: **retrieve, capture, classify, govern**. You can swap models without rebuilding memory.
3. **"Model-free" retrieval.** No LLM is used in retrieval. A predefined policy runs: query → apply origin rules → assemble the SIP → model receives context. Every record in the SIP carries its provenance. Grounded sources are the user, a document-supported fact, or something derived from supplied evidence. Ungrounded AI assumptions are not admitted as factual memory. She notes that AI-derived is not automatically wrong: AI derived from a document differs from AI assuming without evidence.
4. **Demo: Acme contract.** The user says "contract runs 24 months" and the AI adds "likely renews in March". Plain memory stores March as a fact. EDN labels it AI-generated and holds it back. Next day, "when does Acme renew?" gets a confident "March" from plain memory. EDN sticks to what the user said and asks for the start date.
5. **Eval numbers** (LongMemEval, Claude Haiku 4.5, 500 questions, "CONFIRM-1 sealed study", same model with and without EDN):
   - Full-history baseline **45.5%** vs EDN **85.4%** (+39.9 pp).
   - About **9.7x fewer input tokens** (she said "10 times").
   - Her line: better memory means "the right context", not more context.
6. **Ablations** (June 2026 configuration):
   - Removing **round-level memory** (storing the whole user plus assistant exchange as one record) costs **-22.5 pp**.
   - Removing **MMR** diversity re-ranking costs only -0.7 pp, which is not statistically significant.
   - Takeaway: preserving relationships between stored items mattered more than a smarter retriever.
7. **Stated trade-off:** EDN sits at the "control" end of a control-vs-flexibility spectrum. You gain controlled factual context, reproducible retrieval, and traceability and auditability. You lose flexible interpretation and adaptive retrieval. "The right architecture depends on the cost of getting memory wrong." She also admitted that knowing the source doesn't guarantee a right answer.


## Mentioned in the talk
EDN memory engine (TensorPRO), LongMemEval, MMR (maximal marginal relevance), SIP (session initiation package), Claude, GPT.
