---
title: "Office-Brain and the Night Shift: What Happens When You Turn Off the Meter"
speakers: "Mark Pesce (Co-Founder, Noops)"
day: 2
date: 2026-12-08
time: "16:00"
duration: 18
room: "AI Engineering"
summary: "Since August, models that match the late-2025 \"watershed\" frontier (Gemini 3 Pro, Claude 4.5, GPT-5.2) run on a US$25k office box or a US$3k laptop, so inference on hardware you already own has no meter. That changes the design question from \"how do I minimise tokens?\" to \"what would I run for 8 hours overnight?\"."
topics: ["sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/mark-pesce/"
slides: "/2026/sydney/slides/day2-1600-mark-pesce-office-brain-night-.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Mark Pesce", "linkedin": "https://www.linkedin.com/in/markpesce/"}]
---
## Summary
Since August, models that match the late-2025 "watershed" frontier (Gemini 3 Pro, Claude 4.5, GPT-5.2) run on a US$25k office box or a US$3k laptop, so inference on hardware you already own has no meter. That changes the design question from "how do I minimise tokens?" to "what would I run for 8 hours overnight?". His answer is the **night shift**: reverse the clock, go back to batch, and let a local agent grind through long-horizon work while the machine is idle.

## Key takeaways
1. **The three watersheds (slides):**
   - Original: US$500,000+ data-centre kit, task horizon over 1 hour.
   - Business: DeepSeek V4 Flash, GLM 5.3 Flash, Qwen3.8-Flash-Next on about US$25,000 hardware, horizon over 2 hours. He calls DSv4 Flash "a quarter trillion parameters" with "nice quants" on a beefy PC or Mac.
   - Home: Qwen-3.8 27B, Bonsai 2.5 27B, Inkling 2 Mini, Qwen4 35B-A3B on about US$3,000, horizon over 2 hours.
   - Counts he gave: about 10,000 AI data centres, about 1M business-class machines, about 200M home machines "that can do post-watershed inferencing" (his "conservative estimate"), and a projected 2B phones by 2030. He showed an iPhone build at about 10 tokens/s.
2. **"The meter is off."** Self-minted tokens mean you don't worry about cost or time and can be "luxurious". The night shift is **9PM–5AM batch** work on idle laptops. Setup is a model, a harness and a `TASK.md`.
3. **His setup:** Qwen-3.8 27B (Unsloth UD_IQ3_XXS quant) on a 32GB M2 Max MacBook Pro, the **Pi** harness, and the `gws` Google Workspace CLI. The task was to index 30 years of his writing on Google Drive, with a "DO NOT MOVE OR DELETE ANY FILES" rule and a `RESUME.md` handoff.
4. **What went wrong over the week (his night log):**
   - Night 2: "compaction hell". Pi reached 95.6% context with only 64K output tokens left, so compaction failed.
   - Night 4: capped `RESUME.md` at 2,500 words (it came out at 1,241) and added an append-only `PROGRESS.md`. Halting the shift took over an hour.
   - Night 6: "Complete failure". The agent was still planning at 7:30am and ignored "DO NOT THINK. WRITE."
   - His fix: drop `RESUME.md` and keep just `TASK.md` plus `PROGRESS.md`.
   - Night 7: moved to Bonsai 2 27B with a 262k context window on a revived 5-year-old gaming laptop with a dead screen and dead networking (GPU and RAM fine). It was faster, "possibly less accurate", and **stopped itself** ("The shift is complete").
   - Result: `MASTER_LIST.md` with **960 documents, 25 categories, about 1.5M words read**, work he "could never have done" himself.
5. **Office-Brain** is the same technique inside a business. The demo `TASK.md` was an Accounts Payable audit: check every supplier invoice from the last 12 months against its PO and payment.
   - Guardrails: read-only `sources/`, a `STOP` file checked before each invoice, sums done by script "never in your head", discrepancies written to `FINDINGS.md`, "send nothing, no email, no network".
   - Findings are reported without blaming anyone. The brain may also email workflow suggestions each morning.
   - The catch is social: staff will feel watched. The repo holds discussion, "constitutions" and no code. Slide quote from AJ Fisher: agents "create process and paperwork and these wacky bureaucracies".


## Mentioned in the talk
Pi harness, `gws` CLI, Qwen-3.8 27B / Qwen4 35B-A3B, Bonsai 2/2.5 27B, DeepSeek V4 Flash, GLM 5.3 Flash, Inkling 2 Mini, Unsloth quants, Obsidian, office-brain repo (github.com/ajfisher/office-brain on one slide variant).
