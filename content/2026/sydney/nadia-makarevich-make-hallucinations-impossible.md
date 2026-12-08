---
title: "Don't Fight Hallucinations. Make Them Impossible"
speakers: "Nadia Makarevich (Principal Engineer, Heatseeker)"
day: 2
date: 2026-12-08
time: "15:20"
duration: 18
room: "AI Engineering"
summary: "Hallucinations come from too much context, from models doing maths, and from models retyping numbers token by token. Checking answers after the fact (finding numbers, LLM-as-judge) was slow, fragile and still failed."
topics: ["structure"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/nadia-makarevich/"
slides: "/2026/sydney/slides/nadia-makarevich-make-hallucinations-impossible/"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Nadia Makarevich", "linkedin": "https://www.linkedin.com/in/adevnadia/"}]
---
## Summary
Hallucinations come from too much context, from models doing maths, and from models retyping numbers token by token. Checking answers after the fact (finding numbers, LLM-as-judge) was slow, fragile and still failed. Instead, rebuild the pipeline so the model never chooses the data, never calculates and never writes a number: **code picks the rows, a compiler does the maths, and slots inject the values.**

## Key takeaways
1. **How the architecture failed, step by step:**
   - Round 1: all the data went into the system prompt, until it stopped fitting.
   - Round 2: a data-analyst sub-agent returned experiments to the main AI. It took 2+ minutes and hallucinated more as the data grew.
   - Round 3: a verifier loop. It checked that numbers in the answer existed in the data and used LLM-as-judge, with retries. Quality went up, but latency (about 10 minutes on the slide) became unbearable and the number-matching was fragile, because the model rewrites **25.38% as "25%", "25.4%" or "a quarter"**. A bare number also can't be traced back to the row it came from. So she threw it all away and started again.
2. **Limit context, and let code choose what the model sees.** For "which experiment performed best?", the system decides what "best" means, pulls **exactly one row**, and sends only that. Her context numbers: models can get confused at 10K tokens and act like "drunk people with the memory of a goldfish" past about 300K, so a 1M-token window is "technically supported, but you're not gonna like the result."
3. **Business (semantic) layer plus a compiler.** Metrics are defined as code, e.g. `ctr: {type: ratio, numerator: clicks, denominator: views, table: experiments}` with "higher = best".
   - Adding the business layer as plain prompt text took accuracy from **about 60% to about 80%**.
   - Defining it as code that compiles to database queries is what gives you "superpowers".
4. **Constrained output: the LLM only writes a structured plan,** e.g. `{"metric":"ctr","subject":"experiment","sort":"desc","rows":1}`. The plan is typed, validated and tested, and the compiler turns it into deterministic SQL. Units and supported operations live in the schema and are implemented in the compiler, so "the math problem is solved for free" (no more CTR of 57%).
5. **The validator returns typed refusals, which makes a self-healing loop.** Each refusal has a code, a reason and alternatives, for example:
   - `MALFORMED_PLAN`: "sort must be asc or desc", alternatives `asc`/`desc`.
   - `OPERATION_NOT_SUPPORTED`: "reach can't be summed", alternatives `max`/`min`, plus a `tell_user` string.

   The model retries, or passes the refusal on to the user. This also stops the "way too helpful" behaviour of making something plausible up instead of saying no.
6. **The model writes slots, not numbers.** It outputs `{{q_001.rows[0].ctr}}`, and a final deterministic layer swaps each slot for the real database value. "The AI never touches the numbers." Because every number is tied to its query and row, the UI can **underline each figure and show a popup with a link to the source**: "the difference between *trust me, bro* and *here's the data, check for yourself*."
7. **Results:** the same answer to the same question went from **about 50% to over 95%** of the time, and the remaining 5% is wording, not data. Latency dropped from minutes to seconds and token spend fell: "cheaper, faster, better, and we didn't have to choose." Her closing list: define a business layer, limit context to what code picks, don't let the model do maths, build as many validate-and-heal loops as you can, and inject critical data yourself.


## Mentioned in the talk
Heatseeker, Claude (her "shenanigans" collection), ChatGPT ("strawberry" r-count), Jira/Atlassian; semantic/business layer, compiler, validator, LLM-as-judge (no specific libraries named).
