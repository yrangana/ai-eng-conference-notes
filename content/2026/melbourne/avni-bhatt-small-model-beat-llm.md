---
title: "When a Small Language Model Beat Our LLM in Production"
speakers: "Avni Bhatt (Sr Enterprise Architect)"
day: 2
date: 2026-06-04
time: "12:20"
duration: 18
room: "AI Engineering"
summary: "For repetitive, fixed-format work like freight document extraction, a fine-tuned small model with a locked schema beat a frontier LLM on cost, speed and consistency."
topics: ["routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/avni-bhatt.php"
slides: "/2026/melbourne/slides/avni-bhatt-small-model-beat-llm/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Avni Bhatt", "linkedin": ""}]
---
## Summary
Avni Bhatt's team started with the best LLM, then hit per-document cost, backlogs and output that broke the JSON contract. They fine-tuned a small model on labelled history, locked the schema so bad output escalates, and cascade-routed true edge cases to the LLM. A small model fits when the task, answer shape and volume are steady and labels exist; at low volume, just use the big model.

## Key takeaways
1. **Hiring a Michelin-star chef to make tea.**
   - If you ask an expert chef only for tea, they'll do it but "by the habit" add foam, flowers and a fancy spoon. The LLM "adds sometimes its own creative layer".
   - In a "deterministic, very focused, very boring, repetitive use case," that creativity "is another definition of a wrong output."
   - Her slide: "In production, a 'creative answer' when all you wanted was a 'simple one' is just another word for WRONG."

2. **LLM vs SLM framing.**
   - The LLM is the "world-famous chef": it can cook anything but is slow, expensive and sometimes surprising.
   - The SLM is the "steady tea-cook": capable, but in production you give it one clear job.
   - Size comparison from the slides: hundreds of billions of parameters vs a few billion, which is small enough for one machine and sometimes a phone.

3. **The case: freight-forwarding documents.**
   - Each shipment produces bills of lading, customs forms and packing lists. Staff had to pull the same handful of fields from every document into tidy data. The goal was to have AI do the extraction while humans only reviewed it.
   - The team "naturally gravitated towards the latest and best LLM". It needed no training on these standard-format documents, the demo was up within a couple of weeks, and it was easy to justify ("It's the best one").

4. **Three problems that only appeared in production** ("A demo is one document, on a good day... Production is thousands of documents, at two in the morning"):
   - **Money**: a few cents per document across thousands of shipments a day.
   - **Speed**: a few seconds per document turned into a backlog, because the pipeline also propagates values downstream.
   - **Surprises**: despite guardrails, the LLM "sometimes used to silently slip". It broke the expected JSON contract with commentary or justifications, and identical documents sometimes got different answers. The client questioned whether to go back to manual processing.

5. **The fix: "Small in Front, Big in Reserve."** There were three parts:
   - They fine-tuned a small model on the client's standard format and labelled history.
   - They locked the output schema, so a non-compliant SLM output escalates instead of improvising.
   - They cascade-routed real edge cases to the LLM (for example documents from a newly added country with different formatting).

   About 98% of documents now go through the SLM. Results slide: **10x cheaper, 10x faster, errors about 1 in 20.**

6. **Four signs it's a "tea job" rather than a five-course meal:**
   1. The same task, over and over.
   2. The same answer shape every time, so not creative work. Document processing qualifies, a customer case-resolution agent may not.
   3. You have labelled examples or can produce them.
   4. High, predictable volume.

   Volume is the deciding factor: "Three cups of tea a day? Just use the big model."

7. **Second case: employee sentiment, "model goes to the data."**
   - Customer sentiment data (reviews, tickets, surveys) can usually go to cloud analysis. Employee sentiment is high-risk: the power imbalance means "consent is insufficient," and nobody wants staff feeling there's a constant CCTV on them.
   - They ran a small model locally on edge devices over the signals employees opted to share, and sent only computed scores to the cloud, never raw input or free-form text.
   - The benefits were transparency and employee control, lower cost, and speed, since they handled scores rather than terabytes of data.

8. **When the SLM is the wrong choice.**
   - "Biggest, by default" was "never an architecture decision, it was a habit". But the big model still wins on real reasoning and messy, varied inputs.
   - Without labelled data you can't train the tea-cook.
   - At low volume the effort doesn't pay off.

## Mentioned in the talk
- Patterns: fine-tuned small language model, locked JSON output schema, cascade routing and escalation to an LLM, on-device (edge) inference with score-only upload
- The specific models used were not named. She offered to discuss the technical architecture one-on-one.
