---
title: "Own Your Intelligence"
speakers: "James Dumay & Daniel Winter-Wijntjes (Co-CEOs and Founders, General Inference)"
day: 2
date: 2026-12-08
time: "09:45"
duration: 18
room: "Keynote"
summary: "Frontier AI \"gives you a text box and a bill\". Everything beneath the prompt belongs to someone else: the weights, serving, runtime, kernels and hardware."
topics: ["sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/james-dumay/"
slides: "/2026/sydney/slides/day2-0945-general-inference-own-your-int.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "James Dumay", "linkedin": "https://au.linkedin.com/in/jameswdumay"}, {"name": "Daniel Winter-Wijntjes", "linkedin": "https://www.linkedin.com/in/daniel-winter-wijntjes-945630ba/"}]
---
## Summary
Frontier AI "gives you a text box and a bill". Everything beneath the prompt belongs to someone else: the weights, serving, runtime, kernels and hardware. Open-weight models let you work at every layer, so when cost, latency, privacy or quality is the constraint you can change the part of the stack that causes it. In their words: "You can't innovate on what you can't change." They framed this as an Altair 8800 moment (1975): a limited machine, but one you could own, tinker with and build an industry on.

## Key takeaways
1. **In this talk, "owning your intelligence" means three separate levers, and each story used a different one:**
   - *Where it runs:* mesh-llm on hardware you already own.
   - *How it is served:* Revolut self-hosting open weights on its own GPUs.
   - *What the model is:* Canva post-training an open-weight model.

   They never pitched one product. The MC called it a "launch" (General Inference "officially launched yesterday"), but no commercial product, pricing or SLA was named on stage. General Inference described itself only as building "open source tools for running AI on hardware that you own".
2. **mesh-llm, a model split across Sydney and Melbourne.** mesh-llm is an open-source project started by Michael Neale (Block, Goose co-creator; captioned as "Neal"). It pools memory and compute across ordinary machines on an ordinary network, such as Mac minis, MacBook Pros and DGX Sparks, so a model too large for one box can be split across several.
   - **Demo (vendor claim, from the slide):** GLM-5.3-Flash at **Q4 quantisation**, split across **two DGX Sparks**, one in Sydney and one in Melbourne.
   - **Link:** 800 km apart, about 35 ms round trip.
   - **Speed:** **22.2 tok/s decode on code**, 19 tok/s overall.
   - They "didn't actually know how to build it when we began". It worked because the weights, the inference engine and the research were all open.
3. **Revolut: "Engineers stopped counting tokens."** Second-hand: the slide cites Revolut's AI operations lead at AI Engineer NYC.
   - Revolut runs **GLM-5.3 (Z.ai) open weights** on its own GPUs, with serving tuned to its workload, for **about 2,000 engineers**.
   - **Cost:** about **$0.30 per million tokens blended**, and about **1/10 of the earlier Anthropic + OpenAI invoice**. Frontier bills had been running to "thousands of dollars per month per engineer", and the per-engineer limits Revolut added changed how people worked: they saved tokens for the hardest problems.
   - Revolut **still uses frontier models for the really hard problems**. The pattern is to self-host most of the work and send the hard cases to frontier models, not to replace frontier entirely.
4. **Canva: adapting an open-weight model.**
   - **Two models:** *Craft* (generates designs) was trained from scratch. *Brush* (edits designs) was **post-trained from an open-weight model**.
   - Canva's designers taught both models what good composition, typography and layout look like.
   - **Results (Canva's numbers via the Canva Newsroom):** **up to 69% faster** than the frontier, and **up to 46% cheaper** while matching or exceeding its quality.
   - The slide contrasted an "Ask Claude" invitation with a Canva one. The point was that general-purpose models converge on the same look, while design needs the model to understand how every element relates to the others.
5. **The iceberg slide: "Frontier APIs let you in at the top. Open lets you in at every layer."** The layers are Application, then model weights, serving, inference runtime, and kernels and hardware.
   - "You're not gonna need all of these layers… most of the time you won't. But when your constraints are somewhere in the stack, you kinda need to be able to touch it."
   - **They want to change the question** from "which model is right for me?" to "**what layer am I operating at for this use case?**"
   - **Use both:** frontier APIs for low-volume, changing or very demanding tasks, and open weights when you need control over cost, latency and behaviour.
6. **Why now: privacy and cost.**
   - **Privacy paradox:** 60% of people say they would never share their contacts list. In an MIT study, 19 of 20 gave their friends' emails away, and half of the privacy-aware group did so for a free slice of pizza. "Privacy was a price we paid without noticing."
   - Agents can now read whole codebases and inboxes, and companies are banning paste-into-the-box tools. Their line: "We're not slowing down… but we are sobering up."
   - Metered tokens make people hold back.
7. **The challenge: "this week, pick one constraint."** Take one task you currently solve with a frontier model and run an open-weight model against it on your real workload. **Measure quality, latency and cost**, then share both the successes and the failures.


## Mentioned in the talk
mesh-llm, GLM-5.3 / GLM-5.3-Flash (Z.ai), NVIDIA DGX Spark, Mac mini/MacBook Pro, Goose (Block), Canva Craft & Canva Brush, Revolut self-hosted stack, Altair 8800, General Inference (generalinference.xyz), MIT privacy-paradox study.
