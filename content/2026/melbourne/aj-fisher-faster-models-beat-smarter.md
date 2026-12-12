---
title: "Fail fast, fix faster: Why faster AI models beat smarter ones"
speakers: "AJ Fisher (Technologist & Writer, ajfisher.me)"
day: 1
date: 2026-06-03
time: "12:30"
duration: 18
room: "Software Engineering"
summary: "Once a model clears a basic competence bar, a fast model in a tight test loop can finish before a smarter, slower model, so validation becomes the real product."
topics: ["routing", "code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/aj-fisher.php"
slides: "/2026/melbourne/slides/aj-fisher-faster-models-beat-smarter/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "AJ Fisher", "linkedin": ""}]
---
## Summary
AJ's benchmark ran models against 47 validation tests: the diffusion model Mercury 2 never one-shot the task but iterated to success far faster than GPT-5.4, while some small local models never got there. Fast loops need dense, cheap, measurable feedback. Where feedback is sparse or subjective, one careful shot from a frontier model with LLM or human review works better.

## Key takeaways
1. **Once a model clears a competence threshold, loop speed beats raw intelligence.** The headline framing: "It's not just how smart is the model, but how fast is your loop?"
   - A less capable but very fast model that closes about 20 to 30% of the remaining gap each iteration "can get to the end point before the big models had time to even wake up and work out what the problem is."
   - He calls the whole process "a massive compounding performance ratchet."
2. **The benchmark proves it numerically.** The task was an OpenAPI quote-approval task with 47 parallel validation tests (about 300ms execution).
   - **Mercury 2 (Inception Labs, diffusion) passed 10 of 10 runs at about 6s mean**, against **GPT-5.4 at about 88s mean**.
   - "Mercury completed 10 successful runs of this scenario in roughly the time that GPT-5.4 did one turn of one run."
   - Mercury never one-shots (it needs the feedback loop). GPT-5.4 and Claude Opus one-shot but are slow.
3. **There is still a hard competence floor.** Some models (for example local Orthrus Qwen3 8B MLX) "just never get there" even with 15 turns.
   - The benchmark "is doing its job because it's applying a filter."
   - Diffusion is not inherently better. Mercury 2 "sits twelve months behind," roughly equivalent to "an extremely fast Gemini 2.5 Pro."
4. **Sleeper result: GPT-5.4 mini.** It matches its bigger sibling's quality at half the time (about 41s vs 88s mean). "Model choice is still really important."
5. **"Validation is the product."** "That combination of specs plus your validation processes really becomes the core of what your product now is. Not necessarily the code."
   - In a world of fast, cheap, accurate generation, the moat is deep domain understanding and dense validation.
   - "Everyone's now a copycat, but no one's doing deep work."
6. **Fast loops need strong guidance, and some problems still need judgement.** Autonomous fast iteration works when you have **dense feedback, measurable correctness, and cheap, fast validation**.
   - It breaks down with **sparse feedback, subjective evaluation, or ambiguous validation**. There you want one best shot from the highest-quality frontier model, validated via LLM-as-judge or a human.
   - Weak validation makes models "thrash around."
   - TDD here is reframed as "a control system for our agents," not just a developer confidence tool.

## Mentioned in the talk
- Mercury 2 (Inception Labs), a diffusion model
- GPT-5.4, GPT-5.4 mini, GPT-4.1 mini (OpenAI)
- Claude Opus
- Gemini 2.5 Flash, Gemini 2.5 Pro (Google)
- Gemma 4 31B (cloud)
- Qwen3 Coder 480B (cloud), Orthrus Qwen3 8B MLX (local)
- Ollama, local model providers
- "Ralph Wiggum loop" (goal-based agent loop pattern)
- LLM-as-a-judge (for sparse-feedback validation)
- Resources and benchmark code: https://ajfisher.me/aieng26/
