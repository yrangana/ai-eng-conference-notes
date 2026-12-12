---
title: "Token Town (why compute strategy is product strategy)"
speakers: "Sarah Sachs (Eng Lead, AI, Notion)"
day: 1
date: 2026-06-03
time: "10:00"
duration: 20
room: "Keynote"
summary: "Token price is not task price: Notion routes most traffic to cheaper or open-weight models, judges providers on whole-task value, and skips discounts to stay free to switch."
topics: ["routing", "sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/sarah-sachs.php"
slides: "/2026/melbourne/slides/sarah-sachs-token-town-compute-strategy/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Sarah Sachs", "linkedin": ""}]
---
## Summary
Sarah Sachs notes that labs selling tokens also build competing products, so committed-spend lock-in removes leverage. Notion's Auto model handles 75% of traffic by picking a model per task. Evals cover whole trajectories, since token use and retries vary widely, and open-weight Kimi K2.6 matched GPT-5.2 on Notion's evals. She says architecture moves cost more than model choice, and deterministic Workers cut tokens on repeated tasks.

## Key takeaways
1. **Token price is not task price.**
   - She opened with two scenarios. (A) A reasoning model is upgraded at "the same price per token", but on the same task it produces three times as many output tokens. (B) A successor model costs 40% more and the predecessor a product is built on gets deprecated in four months.
   - Big enterprises negotiate their way out. Everyone else is "left behind with no leverage".
   - Notion handles "tens and tens of trillion tokens a month" for 100M+ users, so her job is to negotiate at scale for everyone else.
2. **"The supplier is your competitor."**
   - The slide cited Forbes: a $200/month Claude Code plan can consume up to $5,000 of compute (a "25x subsidy"). Labs that sell tokens also build competing products.
   - Two ways it goes wrong:
     - **Lock-in with no exit:** committing, for example, $20M to one lab for deep discounts, then being unable to move when a better open-weight or frontier model ships.
     - **Value that can't be defended:** a "2022 era wrapper" with nothing durable.
3. **Win on the product, not the token.**
   - **Data flywheels:** reinforcement fine-tuning on open-weight models, your own evals, less dependence on frontier pricing.
   - **Product moats:** UI, orchestration, architecture, integrations.
   - "Your job is to build the best product that uses the best model available, whatever it is."
   - Example: Notion's newly launched managed-agents product lets a Decagon agent hand off to Claude Code for a fix, Codex for review, then a human task list.
4. **Not all traffic is equal.**
   - *Moderate tasks* (changing a database field, triaging email, summarising meeting notes) should go to open-weight or RL-tuned models, not to whichever frontier model costs 40% more next.
   - *Frontier tasks* (autonomous agent paths, large-scale data analysis, deep research) justify expensive reasoning models. "The trap is putting everything there."
   - Measure on **cost per capability per second**. She pointed to Artificial Analysis as a resource.
   - She also showed recent headlines about AI budgets running out.
5. **Optionality is leverage.**
   - The best frontier model changes constantly, and Notion changes its default model "probably every three to four weeks" (the slide says 2 to 3 weeks).
   - Locking into a provider for a discount means giving users a worse experience next month.
   - "You should be ready to walk at all times."
6. **Notion's Auto model.**
   - Auto handles 75% of Notion AI traffic. It picks a model per task on quality, latency and cost. For an email-triage agent it is "very unlikely that auto will be opus".
   - The other 25% pick a model themselves, which she called "a phenomenal user research exercise" on willingness to pay.
7. **The playbook.**
   - Build for multi-model, so there is leverage to walk.
   - **Evaluate on value, not tokens**, meaning whole-task evals rather than per-call price. Example: Notion's web-search provider eval, where request count and result accuracy matter more than price per request.
   - Switch fast and often.
   - **Give labs something back:** detailed scorecards, such as telling the winner, Parallel, it was close and telling the rest exactly why they lost.
   - Forgo discounts for optionality.
8. **Open weight is the third option.**
   - Notion runs open-weight and reinforcement-learned models in production for moderate tasks.
   - **Kimi K2.6** was the first open model to match GPT-5.2 quality on Notion-specific evals.
   - Open weight also gives negotiating leverage and free choice of inference provider.
   - Look at whole trajectories, not sticker prices: errors and retries still cost token rates, and token *consumption* differs widely between models (she contrasted Opus 4.7 with Sonnet).
9. **Architecture matters more than model choice.**
   - At Notion, harness engineering and architecture decisions "can account for about three x the change in price as model selection".
   - The options are a native harness (Codex, Claude APIs), an open-source one, or a custom harness when control is needed over things like prompt caching.
10. **Leave Token Town: use CPUs where possible.**
    - Labs "want you to token max"; "your users want you to outcome max."
    - Notion's developer platform **Workers** (built with Vercel) lets an LLM call internal APIs, sandboxes or small hosted code as one deterministic action instead of reasoning through MCPs.
    - "Determinism is a valuable thing. State machines existed."
    - She said this cut token cost by up to 80% for some customers on repeated tasks.

## Mentioned in the talk
- Notion Auto model, Notion managed agents, Notion Workers and developer platform (with Vercel)
- Models: Kimi K2.6, GPT-5.2, Opus 4.7, Sonnet, MiniMax
- On the Auto picker slide: Sonnet 4.6, Opus 4.8, Gemini 3.1 Pro, GPT-5.4/5.5, Grok 4.3, Grok Build 0.1, DeepSeek V4 Pro
- Artificial Analysis (Intelligence Index), Parallel (web search), Decagon, Claude Code, Codex
- *Inference Engineering*, a book by Philip Keily (Baseten)
- Latent Space (the MC mentioned her interview there)
