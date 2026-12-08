---
title: "Less is More: Optimising Search for Agents"
speakers: "Ryan Ahern (Forward Deployed Engineer, Exa)"
day: 1
date: 2026-12-07
time: "14:10"
duration: 18
room: "AI Engineering"
summary: "Search gives agents more tasks they can do (fresh data the weights don't have), lets them succeed more often (better context), and does it at lower cost (fewer tokens and fewer turns). \"Less is more\": push as much work as possible out of the model and into the retrieval layer, so the agent reasons less at runtime."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/ryan-ahern/"
slides: "/2026/sydney/slides/day1-1410-ryan-ahern-exa-optimising-sear.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Ryan Ahern", "linkedin": ""}]
---
## Summary
Search gives agents **more tasks** they can do (fresh data the weights don't have), lets them **succeed more often** (better context), and does it at **lower cost** (fewer tokens and fewer turns). "Less is more": push as much work as possible out of the model and into the retrieval layer, so the agent reasons less at runtime.

## Key takeaways
1. **More tasks:** a model alone can't answer "find good coffee near my hotel, with hours and distance"; it hedges. With search it can. Exa's index includes **200M+ places, 400M+ people, 30M+ companies, 2.5B+ products and 600K+ events** as structured entities, plus non-public data bought through partnerships. Under the hood: crawl → convert to markdown → embed with their own trained models → vector search over about 100B documents.
2. **Pass the user's location as a parameter** (lat/long and country), not inside the prompt. Without it, "cafés near me that roast their own" returned Chicago, Pittsburgh and San Diego. With it, the results were 1–2 km away in Sydney. "Don't make the model do trigonometry."
3. **Let the model search *semantically*, in plain language,** instead of building keyword queries full of OR-lists and exclusions. They run **hybrid retrieval: semantic plus BM25 keyword search, then a trained hybrid re-ranker**, so keyword queries still work.
   - **300 real agent queries, paired:** keyword-only 63.8% vs semantic-only **67.3% (+3.6 points, ±3.2 at 95% CI)**.
   - **End-to-end agent eval (their public "Atlas" benchmark, regenerated over time):** semantic tooling got **higher F1 (0.435 vs 0.407) at lower cost ($0.42 vs $0.51 per task)**. Plain-language queries give confident results, so the agent **searches fewer times**.
4. **Highlights, not whole pages:** a "highlights" model picks out the snippets that answer the query and drops the least relevant parts first.
   - Plain truncation loses quality as you cut characters; highlights **keep quality close to full text with far fewer tokens**.
   - There's a dynamic mode that returns more snippets for dense pages and fewer for sparse ones.
5. **Structured entity data for facts that must be exact:** address, opening hours and phone number come as fields, so the model doesn't have to work them out at runtime. Unstructured text stays for the "vibe" questions.
6. **One response can carry several layers:** a synthesis shaped by an `output_schema`, highlights for grounding, a URL for pulling the full text later (the `contents` endpoint), and structured entities for cards or other APIs. "Your agent does less work under the hood."
7. Offered as an **MCP server and an API**, free to sign up, with $50 of credits at the booth. Used by Cursor (code search) and Monday (go-to-market), plus hedge funds and sovereign wealth funds.


## Mentioned in the talk
Exa (search API, MCP, `contents` endpoint, highlights, `output_schema`, entity search) · Exa Atlas benchmark · BM25 · Cursor · Monday.
