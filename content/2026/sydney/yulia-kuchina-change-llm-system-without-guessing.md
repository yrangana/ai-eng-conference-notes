---
title: "How to Change an LLM System Without Guessing"
speakers: "Yulia Kuchina (Staff AI Engineer, Software at Scale; working with Commonwealth Bank)"
day: 1
date: 2026-12-07
time: "15:50"
duration: 18
room: "AI Engineering"
summary: "Changing a prompt or model is easy; knowing whether you made the system better is the hard part. LLM failures look fine (HTTP 200, valid JSON, schema matched, plausible answer) and are still wrong."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/yulia-kuchina/"
slides: "/2026/sydney/slides/yulia-kuchina-change-llm-system-without-guessing/"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Yulia Kuchina", "linkedin": "https://www.linkedin.com/in/yulia-kuchina/"}]
---
## Summary
Changing a prompt or model is easy; knowing whether you made the system better is the hard part. LLM failures look fine (HTTP 200, valid JSON, schema matched, plausible answer) and are still wrong. So build enough engineering around the system (provenance, a regression eval harness, a corpus fed by production corrections) that you change it on evidence, and stay clear about what the evals don't measure.

## Key takeaways
1. **Pipeline with two chances to be confidently wrong:** financial document → LLM 1 classify ("what is this?") → LLM 2 extract ("what is inside?") → legal workflow. Misclassification can hide evidence, and extraction errors can misrepresent it. "A technically successful request can still be a product failure."
2. **Provenance first ("debugging should not be archaeology"):**
   - Every result records model ID, a **prompt fingerprint/hash**, document ID, latency, cost and confidence, plus what happened next.
   - The hash is generated from the prompt text itself, so it changes automatically when the prompt changes. She didn't trust engineers to bump a version string.
3. **Production signals that seed the eval corpus:**
   - The "miscellaneous" bucket: some documents belong there, but patterns in it reveal classifier gaps or categories that need to exist.
   - **User corrections:** the model predicted A, the lawyer moved it to B. Telemetry records both. These become candidate eval examples.
4. **Eval harness is plain regression testing, with no LLM judge:** test cases (document + expected class) → runner → scorer (predicted vs expected) → **precision and recall per class** → baseline comparison → CI report.
   - Precision and recall answer different questions. Illustrative numbers: 7 of 9 labelled "investment" were right (78%), but 7 of 10 real investment documents were found (70%).
   - **Would you merge?** Overall accuracy 86% → 88%, but investment recall 74% → 61% (all other classes up 2 to 4 points). She wouldn't merge on the aggregate. Per-class recall is what changes the conversation.
   - CI was **report-only**, not a release gate. With a small corpus, precise percentages look more authoritative than they are.
5. **The corpus was harder than the eval:**
   - Synthetic and sanitised copies of documents often didn't reproduce the document the model failed on, and the manual work was slow.
   - Fix: keep sensitive documents in a controlled environment and run evals there. Version control holds only reviewed labels and fixture metadata, never the originals.
   - Flow: document + prediction A → user changes A→B → review → candidate eval example. No manual anonymising.
   - Documents get deleted, so **compare only the cases shared between runs**, or you measure corpus change instead of model change.
   - "A beautiful eval framework on top of 20 documents is still 20 documents."
6. **Citation grounding: the model finds evidence, code locates it.**
   - Asking the LLM for page coordinates gave plausible but wrong boxes, and a prior attempt had been written off as too hard.
   - Instead the model returns `{value: "$40,000", page: 3, evidence: "Current balance: $40,000"}`. Deterministic code searches the page for the exact evidence string and computes coordinates.
   - No exact match means an "unresolved citation". The system doesn't manufacture a highlight.
   - Reused elsewhere. Her recurring question: "does the model really need to do this, or can normal software do it better?"
7. **Limits and what she'd do earlier:**
   - Every check can pass (valid JSON, $40,000 found in the source, citation resolved) and the amount can still be legally irrelevant. "An eval only measures what we teach it to measure"; a green CI is no substitute for legal judgment. Sometimes the categories themselves are poorly designed.
   - Do earlier: (1) collect examples from day one ("only six useful documents" is a terrible regression-testing day); (2) make prompt and model provenance boring infrastructure; (3) measure early but don't let evals block releases until you know which failures they reliably catch. Bring domain experts in early to find what you aren't checking.
   - Close (from captions): the goal isn't an infallible model but enough evidence that "when you change something, you can tell what changed and what you haven't checked yet."


## Mentioned in the talk
No frameworks named. Practices: prompt hashing, precision/recall per class, CI regression reports, user-correction telemetry, deterministic citation matching.
