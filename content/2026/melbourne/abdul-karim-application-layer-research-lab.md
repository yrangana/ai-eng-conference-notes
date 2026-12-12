---
title: "The Application Layer Is the New Research Lab"
speakers: "Abdul Karim (Applied AI Scientist)"
day: 1
date: 2026-06-03
time: "16:10"
duration: 18
room: "AI Engineering"
summary: "App teams own only one of the eight levers that shape an agent, so they should stop trying to own components and own the measurement layer around them instead."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/abdul-karim.php"
slides: "/2026/melbourne/slides/abdul-karim-application-layer-research-lab/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Abdul Karim", "linkedin": ""}]
---
## Summary
Agent behaviour comes from the joint interaction of model, tools, retrieval, routing, guardrails, memory, schemas and prompt, so tuning parts in isolation misses it. Karim argues the application team should own the evals, judges, scenario benchmarks and harness wrapped around those components. That measurement layer, built by applied researchers working with engineers, becomes a research lab inside the product.

## Key takeaways
1. **The thesis flip: the app layer used to consume research. Now it produces it.**
   - "A few years ago the application layer consumed all the research produced from a research lab. Now it is the other way around. The application layer actually produces a lot of [reset/research] signals which can be utilized to improve the whole system."
   - Same activity, new address: "The application layer used to consume research. Now it produces it. Same activity. New address."
2. **The 95% failure statistic is structural, not about model quality.**
   - He cited **MIT NANDA, State of AI in Business 2025: 95% of enterprise gen-AI pilots show no measurable P&L impact.**
   - Karim: "It's not the models. It's the structure". That is, the way organisations are structured around the models and consume them.
   - He also notes AI project failure rates run roughly double those of non-AI projects, and attributes this to leadership and structural failure in the organisation.
3. **The app team owns 1 lever out of 8.** An agent is made of **model, tools/APIs, retrieval, schemas, guardrails, memory, routing and prompt**. The app team owns only the **prompt**.
   - Model: rented from a foundation lab.
   - Tools and APIs: legacy backend.
   - Retrieval: the data team.
   - Guardrails: a vendor.
   - Memory: the framework.
   - Routing: "nobody, usually".
   - "One lever. Out of eight."
   - The consequence is geometric: **"The optimum lives off your only axis... The gap between [where you can reach] and [the true optimum] isn't a tuning failure. It's geometry."**
4. **Behaviour is joint, so the knobs can't be tuned independently.** `behaviour ~ P( · | prompt, tools, retrieval, routing, judge, reward, ...)`.
   - The org chart wrongly assumes `P(behaviour) ~ P(prompt)·P(tools)·P(retrieval)·...`, "independent knobs, owned and tested alone."
   - In reality **the behaviour lives in the off-diagonal cross-terms**: "Every off-diagonal cell is an interaction you can't see by testing parts. You have to tune the whole joint, or you don't tune anything."
   - This is the ML mindset (joint distributions, probabilistic modelling) that teams without ML training miss. The substrate under "agentic" is still machine learning.
5. **Contracts are dead. Only the joint distribution remains.**
   - For 70 years software was composed by chaining contracts (`parse ✓ → validate ✓ → respond`), where the input/output promise at each seam made the whole work.
   - In agentic systems a *structural* contract may remain, but the **semantic contract is lost**: "No promise to lean on. Tune the joint, or nothing."
6. **The fix, and the title's payoff: "Stop owning the components. Own the measurement layer around them."** The components can't be owned, but the *function over* them can:
   - Legacy API: **the eval and the adapter** are the team's.
   - Foundation model: **the judge and the harness** are the team's.
   - Retrieval index: **the scenario benchmark and the rerank** are the team's.
   - Guardrail vendor: **the calibration that matters for the domain** is the team's.
   - "Components stay where they are. The function over them moves to your team."
   - That measurement shell, built by **applied researchers sitting *with* the software engineers**, *is* the research lab inside the application layer.

## Supporting framing
- **Why the old org chart broke.**
  - Classical ML: `θ = W` (model weights), owned by the ML team, contract `predict(x) → y`, loop measured in **quarters**, `product ≠ training`.
  - Agentic era: **`θ = the whole product surface`** `{ model · prompt · tools · retrieval · schemas · routing · adapters · judge · eval · reward · flywheel }`. The owner is "nobody, yet", the contract is the joint distribution, the loop runs in **days if structured**, and crucially **`product surface = training surface`**.
- **Reframe: an agentic product is a machine-learning problem.**
  - `y = Agent(x; θ)`, with objective `max_θ E_{x ~ D_users}[ J(x, Agent(x; θ)) ]`, which is product usefulness across the users.
  - The parameter set θ has exploded and most of it isn't owned, but the team owns a wrapper and measurement function over it.
  - It requires two disciplines in one room: **application engineer/SWE (the substrate)** and **applied AI researcher (the measurement)**. In his words, "one θ, two disciplines."
- **Cursor as proof, and the generalization argument.**
  - "$0 → $2B ARR in 3 years. Fastest B2B SaaS scale in history. Research lives where the traffic does."
  - Cursor's domain (code) is *uniquely verifiable*: "the compiler says yes."
  - Most of the economy is **non-verifiable** (support, ops, banking, clinical, brand voice), but the **four artifacts still generalize: judges, scenarios, flywheel, harness.**
  - "It is challenging, but with the challenge there is a great opportunity, and whoever applies that will win in this category."
- **The compounding moat.** Product, then traces, then judges, then flywheel, then updates to θ, then the product again.
  - "Any one piece is copyable. The loop, compounding, is not."
  - If the model is swapped and a competitor lacks this loop, "they will have to start from zero. You won't... you will have a flywheel with you."

## Mentioned in the talk
MIT NANDA, *State of AI in Business 2025* (the 95% / no-P&L-impact statistic)
Cursor (the $0 to $2B ARR case)
Conceptual artifacts: judges, scenario benchmarks, evals and eval sets, flywheel, harness, adapters, rerank, calibration layer
No formal academic papers beyond the MIT NANDA report. The talk is an org and architecture argument.
