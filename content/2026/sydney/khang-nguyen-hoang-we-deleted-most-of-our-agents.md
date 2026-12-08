---
title: "We Deleted Most of Our Agents. Everything Got Faster"
speakers: "Khang Nguyen Hoang (Data Scientist, Hello Clever)"
day: 1
date: 2026-12-07
time: "13:30"
duration: 18
room: "AI Engineering"
summary: "Frameworks (LangChain, LlamaIndex, OpenAI Agents SDK) all push \"build a team of agents\", and Hello Clever did. They then found that most of the latency was model calls, handoffs and repeated context reloads."
topics: ["routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/khang-nguyen-hoang/"
slides: "/2026/sydney/slides/khang-nguyen-hoang-we-deleted-most-of-our-agents/"
slideCount: 3
partlyFromCaptions: false
links: [{"name": "Khang Nguyen Hoang", "linkedin": "https://www.linkedin.com/in/hoangkhangn/"}]
---
## Summary
Frameworks (LangChain, LlamaIndex, OpenAI Agents SDK) all push "build a team of agents", and Hello Clever did. They then found that most of the latency was model calls, handoffs and repeated context reloads. Collapsing to **one main agent with everything else as tools** cut latency and tokens at the same model. Caching, pattern routing and precomputation took out more.

## Key takeaways
1. **Before: the textbook design.** Validation agent, business analyst agent, planner agent, parallel data agents (sales, balance, customer, fee, cashback, campaign) each writing and running SQL, data consultant agent, then output guard agent.
   - That was **8 agent calls in a row**, with 4 agents reloading their own copy of the chat history.
   - A ~15-token question cost **~70k tokens** and **43.1 s**. Of that, 32.2 s was model calls, 2.5 s queries and 8.4 s waiting between hops.
   - Root cause he named: agent/sub-agent patterns where the sub-agent hands its result back to the main agent, so one task costs two calls instead of one.
2. **After: one main agent, everything else a tool.** The main agent checks the question, then picks a tool (analyst tool, knowledge search, session state, file reader).
   - The planner and domain agents stayed, but sit *inside* the analyst tool.
   - Result: **4 LLM calls, one chat history, 46k tokens (-34%), 27.0 s**. Same model.
   - Model-call time fell 32.2 s to 18.8 s (-42%). Query time barely moved, so the saving came from the architecture, not from a better model.
   - Slide caveat: the evaluation measured LLM calls, tokens and answer time only. "Intent accuracy was held at the same level before and after." No quality or accuracy numbers were shown.
3. **Latency by percentile (all traffic):** p50 43 s to 27 s (~37%), p75 49.2 s to 43 s (~36%), p90 68.3 s to 39.2 s (~43%), p95 86.7 s to 46.7 s (~46%). Median LLM calls went from 8 to 4. In the spoken version he said "60%" for the headline gain, but the slides say ~37%.
4. **Prompt caching fix.** The single main agent still re-read its whole prompt on each of its two calls (7.1 s and 8.1 s). The merchant context sat second in the prompt, so the cache broke right after the role prompt.
   - New order: role prompt, shared instructions and tools, **cache breakpoint**, then merchant context and question.
   - Rule: stable prefix first, per-request tail last.
5. **Further latency cuts**, all added as tools or code paths, not agents:
   - **Pattern check in plain code, no LLM.** Transaction IDs, payment references and customer emails go straight to the search tool. Names and "How do I...?" questions still use the model. Search questions went **27 s to 9 s**. His line: "the cheapest model call is the one you never make."
   - **Semantic SQL cache.** The question is embedded and matched against earlier questions. On a hit, the old SQL is reused, one model call adapts it, and it **runs against live data** (the answer is never cached). About **30% faster** on similar questions.
   - **Merchant history profile.** Closed months are precomputed overnight (precomputed, not cached). Questions such as refund rate in Q1 and Q2 answer in **4-9 s instead of ~27 s**.
6. **Tool or agent rule.** If it can be written as a function with a clear input and output (run SQL, call an API, look up an order, send an email), make it a tool. Give something its own agent only if it must plan, try and check its own work.
   - In Clever AI, the **one job that earned agents is writing SQL** against a merchant's data. It needs the question, merchant context, domain knowledge and the DB schema.
   - He cited Anthropic's "How we built our multi-agent research system" and Google Cloud's "When to use sub-agents versus agents as tools".
   - Anthropic's article "Building agents: When to fold subagents into your main agent loop" (22 Oct 2026) confirmed a pattern the team had already adopted "six months ago".
7. **Closing slide:** "Fewer model calls, the better your system."


## Mentioned in the talk
LangChain, LlamaIndex, OpenAI Agents SDK, prompt caching, a vector DB for the semantic SQL cache, Anthropic's multi-agent research system article (Jun 2025), Anthropic's "When to fold subagents into your main agent loop" (22 Oct 2026), Google Cloud's sub-agents vs agents-as-tools post (Nov 2025). He didn't name the model used.
