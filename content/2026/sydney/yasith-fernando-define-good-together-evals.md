---
title: "Define Good Together: How to Build Evals Everyone Trusts"
speakers: "Yasith Fernando (Principal Engineer, Independent)"
day: 1
date: 2026-12-07
time: "16:50"
duration: 18
room: "AI Engineering"
summary: "\"The most important thing in evals is a shared definition of good,\" built by the whole team and kept current for the life of the product. Building has become cheap and taste has become expensive, and evals are how a team writes its taste down."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/yasith-fernando/"
slides: "/2026/sydney/slides/day1-1650-yasith-fernando-define-good-to.jpg"
slideCount: 2
partlyFromCaptions: true
links: [{"name": "Yasith Fernando", "linkedin": "https://www.linkedin.com/in/yasith/"}]
---
## Summary
"The most important thing in evals is a **shared definition of good**," built by the whole team and kept current for the life of the product. Building has become cheap and taste has become expensive, and **evals are how a team writes its taste down**. His new agent won 44–0 in a blind eval and still wasn't ready to ship, because **"better is not good."**

## Key takeaways
1. **The story: 44 to 0 and still not shipped.** A two-year-old brand-onboarding pipeline (a workflow of LLM calls with **no evals**) was replaced by a single agent that produces a "brand strategy" JSON blob from a customer's URL and socials.
   - The new agent beat the old one on **44 customers, pairwise and blind, using multiple small LLM judges run multiple times.**
   - But the evals encoded only *his* taste ("almost suspiciously good, be skeptical"). He still had no shared definition of good.
   - Slide citations: Zheng et al. (MT-Bench / Chatbot Arena, NeurIPS 2023), Miller "Adding Error Bars to Evals" (2024), Verga et al. "Replacing Judges with Juries" (2024), Shankar et al. "Who Validates the Validators?" (UIST '24).
2. **Who owns evals: everyone, but in stages.** The AI product engineer owns the **first 80%**: learn the domain → build it → read the outputs. **Then** the domain experts have something real to improve. **Product makes the final call on good.**
3. **Getting non-engineers to contribute: "give them something to point at."**
   - Show old and new outputs **side by side for a real customer**, in week one.
   - Set expectations early: agentic products are non-deterministic, and "an evals culture makes the ask normal."
   - His PM (the startup's "arbiter of taste") and designers could only give feedback once they had real outputs to compare.
4. **Same traces for everyone.** Build your own viewer, buy one (**Braintrust, Langfuse**), or **open traces to agents via skills or MCP**. He gave his PM an API/MCP so they could ask Claude to build their own trace-exploration dashboard. **The test: can a non-engineer get to production traces as easily as an engineer?**
5. **Method: "one failure mode, one eval."** Log feedback in a system of record and categorise it into failure modes (e.g. the PM wants "audience feel" as a few words, not a long string). Then for each failure mode:
   1. A **code-based eval** first (e.g. "does it compile?").
   2. Otherwise a **binary pass/fail LLM judge**, one per failure mode.
   3. **Validate the judge against human labels.**
6. **Measure human agreement before judge agreement.** In his blind eval, the agreement matrix showed **me vs LLM judge 80%** (the judge "has my taste"), but designer, PM and he agreed with each other only about **~50%** (spoken: "only agreed, like, 15%" for one instance).
   - Low agreement is normal (Amidei, Piwek & Willis, "Agreement is overrated", INLG 2019).
   - The fix: **name a Principal Domain Expert, a "benevolent dictator" of evals, before writing evals.** Everyone weighs in and one person makes the call (Husain; Husain & Shankar, hamel.dev).
7. **Production loop and the hill-climbing gotcha.**
   - **Customers are the final eval:** capture their feedback with the trace, turn it into new failure modes, run **online evals on a sample of production traces**, and have humans review a sample of those too, which "keeps the judges honest." Agents change experts' taste too, so the definition of good drifts.
   - **Flywheel rule:** agents may close the loop only where there's a code eval or a judge validated against expert labels. A person decides anything that defines the product. **"Automate the objective. Keep the taste."**
   - **Gotcha:** he let an agent hill-climb the judge prompt (one change → re-run → keep if it improves) on *every* human label. **The judges overfit**: high scores, then failures on unseen samples. Split the expert-labelled gold set into **train (few-shot examples) / dev (hill-climb on this) / test (score once, at the end)** (Shankar & Husain, *Evals for AI Engineers* ch. 5; Dwork et al., NIPS 2015).


## Mentioned in the talk
Braintrust · Langfuse · MCP / agent skills over traces · Claude (PM-built dashboards) · Zheng et al. 2023 (MT-Bench) · Miller 2024 (error bars) · Verga et al. 2024 (juries) · Shankar et al. UIST '24 · Amidei et al. INLG 2019 · Husain / Husain & Shankar (hamel.dev) · Shankar & Husain *Evals for AI Engineers* (O'Reilly) · Dwork et al. NIPS 2015
