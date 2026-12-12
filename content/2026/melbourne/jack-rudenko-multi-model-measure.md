---
title: "Multi-Model Collaboration with Claude Code: How to Measure What Actually Works"
speakers: "Jack Rudenko (CTO, MadAppGang)"
day: 2
date: 2026-06-04
time: "12:40"
duration: 18
room: "AI Engineering"
summary: "The value of running several models is in their disagreements, and any claim that a new AI tool helps should be proven with a re-runnable eval, not adopted on vibes."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/jack-rudenko.php"
slides: "/2026/melbourne/slides/jack-rudenko-multi-model-measure/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Jack Rudenko", "linkedin": ""}]
---
## Summary
Jack's team built Claudish to run any model inside Claude Code, then benchmarked a much-hyped new feature: twice the tokens for about one point on SWE-bench. He describes a stack of model biases, from shared training data to judges favouring their own family to sycophancy. His rule is to test the work rather than ask a model how good it is, climbing a ladder from eyeballing to real evals.

## Key takeaways
1. **Thesis: "Consensus is cheap. The value is in disagreement."**
   - The subtitle was "Multi-model AI, and how to measure who's right".
   - His team built **Claudish**, an open-source proxy that lets Claude Code run any model (Google, OpenAI, xAI and others), and used it to put several models on the same tasks.
   - The evidence comes from MadAppGang (16 years), 10x Labs (2 years), about 500 engineers across clients, and 4 tools in production with 2M+ users.
2. **New tools are adopted on vibes.**
   - That morning his feed was full of posts about "dynamic workflows in Claude Code", and his team was already calling it life-changing.
   - Most people install a new tool, run it once, see new agents and tool calls, and assume their work got better. "It's not engineering."
   - Clients need proof that AI tooling delivers value, and nobody in the industry he talked to knew how to measure the outcome.
3. **Live benchmark: twice the tokens, about one point better.**
   - He showed his harness (**madbench**). A YAML matrix runs models (for example GPT-5.5) over a fixed SWE-bench subset, with and without the new feature's arguments.
   - Result: the new approach used about **twice as many tokens** and improved the SWE-bench score by "just a little improvement to one point, which [is] nothing".
4. **The bias stack: five levels.**
   - **L1 The species** (same internet, same instincts): 90 to 97% Python when no language is specified, models "agree 60% when both wrong", and slopsquatting. Python dominance comes partly from early benchmarks being Python, which labs then trained toward.
   - **L2 The homeland:** "neutrality isn't on the menu". He cited research that Western models lean left and Chinese models lean right, with Grok as the exception.
   - **L3 The family:** "judges favor their relatives". GPT's open-weight 120B model judging GPT-5.5 output is biased, and the bias extends to the same maker, not just the same model.
   - **L4 The individual:** every model has a character (see the next point).
   - **L5 You:** "the model's favorite opinion is yours" (the slide cites the GPT-4o rollback in 2025).
5. **Model characters from the team's testing.**
   - **Gemini** is "the eye": the only model they found really useful for judging UI. It matches colour, respects padding and follows `design.md`, but still needs a predefined algorithm for detecting boxes.
   - **Opus** is the best general model for coding, orchestration, agentic frameworks and documentation, which he called an unexpected combination.
   - **GPT** is the one to call for React and front-end. He said Opus and Sonnet got stuck "for days" fighting `useEffect` and GPT fixed it in one run. He tied this to the Cloudflare incident where a `useEffect` mistake caused it to DDoS itself.
6. **A `/team` plugin where models roast each other.**
   - Switching between CLIs and keeping plugins and skills consistent across a team is painful, so they built a team plugin that runs any set of models on one task.
   - In a second "roast" phase, each model sees all the votes. "The best value you can get is rejection."
   - One jury slide showed six Reject votes and one Approve, and the Approve came from a model that "praised a test that never ran".
7. **"Don't ask a model how good the work is. Test the work."**
   - Example: a code index built once as function → description → search key, from AST-extracted functions with model-written descriptions.
   - They had 20 models write descriptions and another model judge them, which rated them 80 to 90% good. When the index was actually used for retrieval, the results were completely different.
   - Related slide: "Never let a model check its own work... The verifier must be independent."
8. **Engineering versus religion.**
   - "In engineering... you don't believe. You have to prove."
   - The slide compares the two: a baseline plus a number versus "it feels smart"; an eval that can be re-run versus no proof ("felt +20% • measured −19%"); trusting no one versus "trust me, bro"; and an independent check finding mistakes versus never finding out.
   - He compared it to medicine before double-blind trials. He said not to trust even celebrity-backed tools (his example was a memory system promoted by Milla Jovovich) without validating them.
9. **The measurement ladder ("Logic decides; AI judges").**
   - Level 0: eyeball it (run it and look).
   - Level 1: your own tests around the agent.
   - Level 2: your own end-to-end harness, running the agent with different parameters.
   - Level 3: real eval tools (Promptfoo, Mastra, AWS evals).
   - Level 4: dev-time benchmarks plus runtime evals on what runs in the cloud.
   - Top: "the same failure never ships twice".
   - His parity check showed madbench matching Promptfoo (18/18 asserts identical) and Mastra (16 scorers, zero drift).
10. **Closing ask:** build shared tooling and frameworks to validate non-deterministic model output. The final slide links to go.rud.is/break ("go break it, tell me the number").

## Mentioned in the talk
- Claudish (MadAppGang's open-source multi-model proxy for Claude Code)
- madbench (his benchmark harness), the `/team` multi-model plugin, and other MadAppGang tools
- Claude Code "dynamic workflows" and harness engineering posts
- Models: Opus, Sonnet, GPT-5.5, GPT open-weight 120B, Gemini, Grok 4.3, GPT-4o (2025 rollback)
- SWE-bench, Promptfoo, Mastra, AWS evals
- The Register coverage of the Cloudflare `useEffect` self-DDoS incident
