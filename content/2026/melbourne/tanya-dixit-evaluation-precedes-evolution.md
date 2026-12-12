---
title: "Evaluation Precedes Evolution: Rubrics as the Load-Bearing Infrastructure of Self-Improving Agents"
speakers: "Tanya Dixit (Forward Deployed Engineer, Google)"
day: 1
date: 2026-06-03
time: "12:30"
duration: 18
room: "AI Engineering"
summary: "Self-improving agents hill-climb on a rubric, so a vague rubric makes them more confidently wrong with every round; build precise rubrics before the loop."
topics: ["evals", "structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/tanya-dixit.php"
slides: "/2026/melbourne/slides/tanya-dixit-evaluation-precedes-evolution/"
slideCount: 3
partlyFromCaptions: false
links: [{"name": "Tanya Dixit", "linkedin": ""}]
---
## Summary
Agents that rewrite themselves while running optimise exactly what the rubric asks for. Dixit shapes rubrics by verifiability, horizon and stakes, runs cheap deterministic checks before any LLM judge, scores each step rather than only the final output, and splits vague dimensions into concrete checks. She also enforces the intended workflow in routing instead of trusting agent autonomy.

## Key takeaways
1. **The work has moved "one floor up."**
   - Shipping an agent is nearly a solved recipe. The new layer is agents that rewrite themselves *while running*: GEPA (genetic-Pareto optimization), memory accumulation, prompt optimization and swarm self-evolution, "different names for the same shape".
   - The agent is **hill-climbing on a rubric**, so the rubric is the load-bearing part.

2. **Striking stat: frontier model capability grew about 7 times faster than reliability over the last 20 months.**
   - We optimized for capability. Self-evolving agents force you to be precise about what you're optimizing for.

3. **The paradox of self-evolution.**
   - If your rubric is a paragraph or a vibe check ("rate helpfulness 1 to 10"), every round of self-improvement makes the agent **more confidently wrong**. More compute makes it worse, because the optimizer finds exactly what you asked for.
   - Hence evaluation *precedes* evolution: build rubrics before the loop.

4. **Three axes that define a rubric's shape:**

   | Axis | Question | Examples |
   |------|----------|----------|
   | **Verifiability** | Can you check correctness without a human? | NL2SQL: high, coding: mid-high, marketing: low |
   | **Horizon** | How many steps before you can score? | classifier: 1, invoice processing: mid-long, research agent: long |
   | **Stakes** | What happens when it's wrong, and is it recoverable? | defines your *verification budget* |

5. **Principle 1: deterministic checks ALWAYS before LLM-as-judge.**
   - Invoice-processing case study (regulated finance, audit-grade): ABN checksum, line items summing to the subtotal, and an approved-vendor list. These are regex or one-line Python with zero compute, and run *before* anything touches an LLM.
   - The LLM is only for semantic checks (line item correlated with work authorization).
   - Skipping the deterministic layer drives up cost for nothing.

6. **Per-step rubrics, not just final-output rubrics.**
   - On mid and long-horizon agents, a final-output score can't tell you *where* it went wrong.
   - It also gives no usable signal to the self-evolution loop.

7. **Decompose rubric dimensions.**
   - "Brand compliance: score 1 to 100" gives no signal.
   - "Are the colors right / is the copy right / are these words used" does.

8. **Workflow enforcement at the routing level.**
   - Her practice: define the state machine you want (agent A to agent B, tools in sequence) and enforce it in routing.
   - This replaces hoping the agent's autonomy follows it.
