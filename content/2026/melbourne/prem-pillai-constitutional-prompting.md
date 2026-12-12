---
title: "Constitutional Prompting: Making AI Coding Agents Reliable Without the Iteration Tax"
speakers: "Prem Pillai (Sr. AI Engineer, Block Inc)"
day: 1
date: 2026-06-03
time: "13:30"
duration: 18
room: "Software Engineering"
summary: "Write agent instructions as policy (role, inputs, workflow, output contract, grounding) and also set how the agent justifies its claims, or the model fills the gaps with defaults."
topics: ["structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/prem-pillai.php"
slides: "/2026/melbourne/slides/prem-pillai-constitutional-prompting/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Prem Pillai", "linkedin": ""}]
---
## Summary
Pillai argues prompts are the lever teams actually control. A constitution states what is allowed, the workflow with failure branches and a typed output, and teams most often skip the workflow and output parts. Epistemological prompting picks the lens for justifying claims; a Bayesian stance that keeps priors and names evidence that would overturn a conclusion cut false entries in rp1's knowledge base by 42%.

## Key takeaways

1. **The core thesis: externalize your understanding or the model fills the gap.**
   - Opening quote (@kache): *"You can outsource your thinking but you cannot outsource your understanding."*
   - Agents are great at producing text, code and plans but "fail woefully short when they have to inherit your understanding."
   - If your team's judgment, taste and standards "stay locked in your head, the agent is forced to fill in these defaults."
   - Closing (Peter Naur): *"code is just a shadow of what is the actual programme which lives inside the head of the engineer."*

2. **Prompts are the one lever you actually control.**
   - Of model, harness and prompts, models are capital-intensive (only frontier labs train them) and harnesses are mostly picked off the shelf. So **prompts** are where you exert control.
   - Two levels: Level 1 is ordinary prompt engineering (chain-of-thought, few-shot). **Level 2 is the *policies* that govern all your prompts and workflows.**

3. **Constitutional prompting treats behavioral rules as policy, not requests.** *"The agent is already using a constitution. It's just not the one you'd write."*
   - A constitution defines what's allowed and forbidden, the workflow contract, and the output contract.
   - The contrast slide: a polite "review this PR for security issues" *request* vs a *policy*: `ROLE / MUST / MUST NOT / WORKFLOW / OUTPUT: [{severity, claim, evidence, required_fix}] / FAIL: mark INSUFFICIENT_CONTEXT, never guess`.
   - *"You can debug a spec; you cannot debug vibes."*
   - Real-world example: the leaked Claude Code "Undercover Mode" with an explicit activation function (`USER_TYPE !== 'ant'`).

4. **Anatomy of a constitution: 5 layers. Skip one and the agent improvises in that gap.**
   - (1) Role and boundaries: who it is, what's off-limits, when it activates.
   - (2) Inputs: typed params, validation, defaults.
   - (3) Workflow: numbered phases with failure branches (he embeds state machines as Mermaid diagrams).
   - (4) Outputs: typed schema, unambiguous pass/fail.
   - (5) Grounding: *"your team's patterns, not the internet's defaults."*
   - People over-invest in rules and skip the **workflow** and **output contract**, which is exactly where agents drift.

5. **Epistemological prompting governs *how the agent justifies claims*, not just what it does.** *"Every agent has an epistemology. Most are accidents."*
   - Every claim has an invisible, training-data-derived theory of why it's justified.
   - Pick the analytical lens or the model picks one for you (Matt Artz's framing): **positivism** (what can be measured?), **interpretivism** (meaning in context?), **critical** (who has power, risk or cost?), **pragmatism** (what action does this support?).
   - Example: a positivist agent picks a database by benchmark. A pragmatic lens makes it ask whether *your team* can safely run it in production.

6. **Concrete win: a Bayesian epistemological stance cut hallucinated knowledge by 42%.** In rp1's `/knowledge-build`, the stance is:
   - Treat prior beliefs as provisional.
   - On new evidence, quantify the confidence shift and distinguish "contradicts X" from "irrelevant to X".
   - **Preserve the prior alongside the update, and don't overwrite it.**
   - On conclusion, output the conclusion, a confidence level, and **the top two pieces of evidence that would overturn it**.
   - Result: *"42% drop in false information being written into our knowledge base"* (the foundation of all downstream workflows).
   - Summary: **Constitution is the body (what it does); epistemology is the mind (how it justifies).** Constitution-only gives predictable behaviour but sloppy analysis. Epistemology-only gives careful analysis but nothing to act on.

## Mentioned in the talk
- rp1 / rp1.run, his open-source (Apache 2.0) code-review plugin system. It is heavily used at Block but is a community project, not official. Commands include `/pr-walkthrough` and `/knowledge-build`; it has a Discord community
- Block (employer)
- Claude Code (the leaked system prompt and "Undercover Mode")
- Matt Artz, paper on multi-agent ethnography and epistemological prompting (vbn.aau.dk)
- David Deutsch, *The Beginning of Infinity* (epistemology reading)
- Peter Naur, "Programming as Theory Building" (pages.cs.wisc.edu/~remzi/Naur.pdf)
- @kache (yacinemtb), opening quote
- Techniques: chain-of-thought, few-shot, Bayesian updating, Mermaid state machines
