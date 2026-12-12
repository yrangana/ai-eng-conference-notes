---
title: "How Many Agents Are Too Many? The Hidden Cost of Multi-Agent Systems"
speakers: "Anannya Roy Chowdhury (GenAI Developer Advocate, AWS)"
day: 1
date: 2026-06-03
time: "13:50"
duration: 18
room: "AI Engineering"
summary: "A two-agent game cost $1,847 in a weekend; pruning options, swapping tokens for math and routing obvious moves to code made it 82% cheaper with the same agents."
topics: ["routing", "structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/anannya-roy-chowdhury.php"
slides: "/2026/melbourne/slides/anannya-roy-chowdhury-multi-agent-hidden-cost/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Anannya Roy Chowdhury", "linkedin": ""}]
---
## Summary
Anannya Roy Chowdhury traces multi-agent cost to growing context and hidden orchestration work, around 600 operations per game. Her fixes: constrain the action space, replace history with a Bayesian belief map, handle clear cases with a deterministic decision tree, and isolate the LLM behind a compressing boundary. Multi-agent pays off only when context isolation or tool specialisation genuinely needs it.

## Key takeaways
1. **The hook: "running two AI agents cost me more than my rent in a day."**
   - She built *Horcrux Hunt*, a Harry-Potter-themed two-agent game (Harry vs Voldemort, **Strands SDK + LLM on Amazon Bedrock, Lambda, DynamoDB**) for a live event of about 1,000 developers.
   - The weekend bill was **$1,847.**
   - Symptoms: **12s average latency, 23% Agent-A win rate, 67% of cost in reasoning.**
   - User complaints: "the game is slow," "Harry never wins," "is it broken?"
2. **Root cause 1: context-window compounding.**
   - Tokens per agent grew from **about 800 (turn 1) to about 3,500 (turn 25) to about 6,000 (turn 50)**. Two agents double the curve.
   - **15 to 20% of responses fail validation, so retries compound cost.**
   - `Cost = Agents × Turns × (Context + Response) × Price`, which is about $1.63 per game, or **about $49,000 a month at 1,000 games a day** (about $5M a year: "I could've bought a house in the suburbs of Sydney").
3. **Root cause 2: hidden operation fan-out.**
   - What looks like "hide → search → move" is actually **12 operations per turn**: load state, build filtered view, build context, call LLM (5 to 25s), validate (with 15% retry), execute, repeat for agent 2, save and evaluate.
   - **50 turns × 12 ops = 600 operations per game.**
   - Her stark framing: **"10% Agent, 90% Orchestration"**. The LLM is a sliver, and the glue is where cost, latency and non-determinism live. "This ratio grows worse with each additional agent."
4. **Four fixes, each with hard numbers.**
   - **Bound the problem space (prompt guidance):** "The cheapest decision is one that's impossible to make." Constraint-prune the action space (6 actions × 15 locations = 90 options down to **2 to 4 valid options per turn**; finite tool uses, 50-turn hard limit). Result: **about 80% fewer tokens on invalid reasoning.**
   - **Replace tokens with math:** a **Bayesian belief map** replaces 50 turns of stuffed history. Per decision, **5,000 tokens / 8s / $0.015 becomes 0 tokens / <1ms / $0.000**. The agent sees `"top_target: Location_7 (p=0.34)"`, not raw history. Result: **97% context-token reduction.**
   - **Deterministic offloading:** "The cheapest LLM call is the one you never make." A certainty decision tree (`if at_risk → relocate | if nearby → deploy_decoy | else → invoke_model`) routes obvious cases to a heuristic (0 tokens / <1ms) and **reserves the LLM only for ambiguity**. Result: **60% of turns handled with zero LLM cost** (needs entropy-threshold tuning).
   - **Isolate the expensive layer:** four layers: **Agent (`$$$`)**, **Interface Boundary (filter and compress, 2000+ to 55 tokens)**, **Engine (`$0`, rule-based state machine)** and **Persistence (`¢`, DynamoDB)**. "Only 2 of 8 modules touch an LLM." Result: **97% context compression at the boundary.**
5. **Result: same system, same agents, 82% cheaper.**
   - LLM calls per game: **100 → 40 (-60%)**
   - Total tokens: **400K → 60K (-85%)**
   - Cost per game: **$1.95 → $0.35 (-82%)**
   - Latency per turn: **12s → 3s (-75%)**
   - Agent-A win rate: **23% → 52%**
   - Game time: **2 min → 43s** (per-turn now about 0.0s)
   - **Annual savings at scale: $576,000.**
6. **Reusable design patterns, and when multi-agent is actually worth it.**
   - **Mediator pattern:** the orchestrator mediates all interaction and agents never talk directly, giving a single point for validation, logging and state.
   - **Command pattern:** every action is a validated command, which gives undo/redo, replay, an audit log and conflict detection.
   - **Constraint satisfaction:** "invalid moves are impossible, not just rejected". Prune before the LLM sees them, which eliminates 50%+ of actions.
   - **Fail fast, fail safe:** if faithfulness is below threshold, break. Don't hand a wrong answer to the next agent or the customer.
   - **Multi-agent is only worth it when:** context isolation saves more than 1,000 irrelevant tokens per agent, tool specialisation needs separate reasoning contexts, *and* the decision is genuinely worth an LLM call (a flight-info lookup should be a tool call, not an agent).

## Mentioned in the talk
- AWS Strands SDK, Amazon Bedrock, AWS Lambda, Amazon DynamoDB, AWS Console
- Bayesian belief map, zero-sum game theory framing, entropy thresholding
- Design patterns: Mediator, Command, Constraint Satisfaction
- Horcrux Hunt (her demo game)
