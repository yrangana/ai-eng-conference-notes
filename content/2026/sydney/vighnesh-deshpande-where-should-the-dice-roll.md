---
title: "Where Should the Dice Roll? Placing Non-Determinism Deliberately in Enterprise AI"
speakers: "Vighnesh Deshpande (AI Engineer, Vivanti Consulting)"
day: 1
date: 2026-12-07
time: "16:30"
duration: 18
room: "AI Engineering"
summary: "In his system non-determinism is the goal, since the agents have to produce creative product ideas. So the design question is where the randomness is allowed, not how to remove it."
topics: ["structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/vighnesh-deshpande/"
slides: "/2026/sydney/slides/vighnesh-deshpande-where-should-the-dice-roll/"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Vighnesh Deshpande", "linkedin": "https://www.linkedin.com/in/vighnesh-deshpande-834734171/"}]
---
## Summary
In his system non-determinism is the goal, since the agents have to produce creative product ideas. So the design question is where the randomness is allowed, not how to remove it. His rule is to separate what may vary from what must be constrained: **let the model roll, let rules check, let people decide**. Trust from sceptical domain experts came from the checks around the model and from seeing their feedback change the output.

## Key takeaways
1. **The ROLL / RULE / REVIEW framework** (the closing slide, one column per step):
   - **ROLL (model decides):** use it when there are many good answers and you want variety. Here that was flavour, format and name. Test it with diversity per batch.
   - **RULE (code decides):** use it when you can check against a source. Here that was ingredients, amounts and schema shape. Build schemas, lookups and a checker after the model. Test it with feasibility per idea.
   - **REVIEW (people decide):** use it when experts would argue about it. Here that was which ideas move forward. Build a review screen that shows the flags. The metric is YESes per number of ideas.
2. **Lock down what must be right in code.** The pipeline was Trends, Needs, Evidence, Ideation (brainstorm agent, then validation agent), Copywriter, Scoring. Python callbacks pick the next agent, and a fixed JSON schema is used for every agent handover. Ingredient checks are a **Python lookup by name and alias**, so `paprika extract` and `E160c` both resolve to "paprika oleoresin". The lookup returns a match, whether the ingredient is used, how much, and warnings. The first version put the whole policy document in the prompt. Schema fields are optional where data is patchy "to avoid hallucination", and each finding carries its source, so every idea can answer "why?".
3. **Separate "change it" from "tag it":**
   - *Change:* the evidence gives one exact correction (paprika 3 g proposed, limit 2 g, so set to 2 g and record the reason). The validation agent does this during the run.
   - *Tag:* the evidence only informs a judgement (rosemary is new to the range, so the idea is tagged "stretch"). A Python callback does this, with no swap and no score. Tags are new-to-world, stretch and close-in. Agree with the business early on what must never pass and what is only flagged, because deleting rosemary would kill the creativity.
4. **LLMs converge at scale, and prompt tweaks don't fix it.**
   - Only 6 of 8 formats were ever picked across hundreds of runs, and an old vs revised prompt gave roughly the same format mix.
   - He cited a NeurIPS paper in which 25 models, asked 50 times each for "a metaphor about time", gave about two clusters (river, weaver). "Turning up the sampling doesn't make the ideas different."
   - The fix was to change the inputs (trends, needs, evidence) plus a **vectorised memory bank** of past ideas. A similarity check against the last ~1000 products sends an idea back to Ideate if it is "too similar". He mentioned cost as "a dollar per 20 ideas".
5. **Domain knowledge treated as version control.**
   - The loop: workshop notes, then an interview agent (the open-source `grill-with-docs` skill by Matt Pocock), then Word docs the experts own, then GitHub (reviewed and versioned), then a product validator after every run.
   - Entries are either a **Rule** (has to be right, so the validator flags breaches) or a **Guideline** (what experts prefer, used to improve wording). Debating five ideas took 2-3 hours, which is why they started with workshop recordings.
   - Replay with fixed inputs shows experts their change working: "gourmet is flavour, premium is price" changed the wording. Nano Banana product images made it feel like a real product.
6. **Four kinds of eval, and he needed all four:**
   - About 290 deterministic tests (handovers, schemas, API calls, retries; no model involved).
   - About 70 LLM-judge yes/no checks across 7 agents (relevant, traceable to a trend, made up, a near-copy, meets the need).
   - Similarity: top-5 nearest existing products ("the sweet spot"), via embeddings and cosine similarity. It measures convergence, not quality.
   - People: yes / yes with modifications / no.
   - To test a change, change one thing, hold the other inputs fixed, and rerun that agent alone from its saved inputs. Run several batches per version.
7. **Closing takeaways:** bound what's controllable. Curate domain knowledge like version control and keep updating it. Keep asking questions with skills, and track every change. Keep deterministic things deterministic and test the non-deterministic part. A new brand just owns its own domain-knowledge document, which is synced, converted to markdown and used by the agents.


## Mentioned in the talk
`grill-with-docs` skill (Matt Pocock), Nano Banana, GitHub, Jupyter, PubMed, an LLM judge, a NeurIPS 2025 "metaphor about time" homogeneity paper (not named in the talk).
