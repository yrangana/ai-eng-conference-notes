---
title: "Local AI and the End of the Cloud Default"
speakers: "Lukas Wesemann (Co-founder & CEO, Base Compute)"
day: 2
date: 2026-12-08
time: "16:40"
duration: 18
room: "AI Engineering"
summary: "Frontier capability now fits on hardware you own. In 2024, GPT-4o needed a multi-node datacentre deployment."
topics: ["sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/lukas-wesemann/"
slides: "/2026/sydney/slides/lukas-wesemann-local-ai-end-of-cloud-default/"
slideCount: 6
partlyFromCaptions: false
links: [{"name": "Lukas Wesemann", "linkedin": "https://www.linkedin.com/in/lukaswesemann/"}]
---
## Summary
Frontier capability now fits on hardware you own. In 2024, GPT-4o needed a multi-node datacentre deployment. By 2026, **GLM 5.2/5.3 runs on a single Mac Studio and beats GPT-4o on every relevant benchmark** ("my personal watershed moment"). Cloud AI breaks down on **cost** (agents making 500 model calls are "an employee hiring five subcontractors"), **privacy** and **dependence** (models get retired). **Local AI means the cost is mostly a hardware purchase, data stays inside, and models can't be withdrawn.** The always-on agents everyone wants need *all* your data, and "almost nobody wants to give that to a cloud model". Closing: **"Frontier AI, but local."**

## Key takeaways
1. **Secrets in prompts leak fast.** He cited a Dragos study (he believes it was via OpenRouter):
   - **2M prompts**, each with unique secrets embedded (AWS keys, SSH and database logins).
   - Keys were **tried within about 3 hours**, and embedded URLs were crawled for months.
   - Per the slide: **three AI providers had been breached and didn't know**, and **"zero-retention" settings didn't help**.
2. **Open models now carry most of the traffic.** Per OpenRouter data, open models crossed closed ones in popularity around mid-2026. Both are now **above the threshold for most business tasks** with the right harness or fine-tuning. Benchmarks on the slide (best open server model / best closed / local open model):
   - GPQA Diamond: Kimi K3.1 Pro 94.2 / GPT-6.2 Astra 96.8 / Inkling-Small 86.6
   - SWE-bench Pro V2: Kimi K3 88.2 / Claude Opus 5 98.0 / Inkling 2 Small 86.3
   - Terminal-Bench 2.1: 80.9 / Opus 5.5 87.6 / **local only 55.1**, the biggest gap, on agentic terminal work
   - **AutomationBench-AA (multi-app business workflows): 73.3 / Gemini 4 Neon 79.3 / local MiniMax M3.1 Flash 72.5**
3. **The same intelligence needs about 37× fewer parameters within one year.** If that continues, today's workstation-class intelligence reaches phones in about a year. Recent US open-weights releases include Amazon's.
4. **Hardware tiers for local AI:**
   - Laptops: 1 user.
   - Unified-memory boxes: 5–20 users.
   - Workstations such as the DGX Station: 20–100 users.
   - GPU servers: 1,000+ users, though on-prem racks are usually unattractive for the companies he talks to.
5. **Four levers to get more out of constrained hardware:**
   1. **Optimised inference:** custom kernels, memory and concurrency. Generic engines like llama.cpp or MLX "leave 5–10× on the table". Examples:
      - A 4-week project with AMD and Dell on a common business laptop (Dell Pro Precision): **>4× prefill and about 50% faster generation**.
      - Using the NPU added **41% more at 2–3× lower power**. "NPU used to stand for no-purpose unit", but it now helps prefill-heavy agentic work.
   2. **Custom models:** fine-tuning, plus **domain-targeted quantisation** that keeps the capability you need (e.g. accounting maths) and drops the rest, so it fits smaller hardware and runs faster.
   3. **Optimised harness:** domain-specific harness and connectors. Start from an open-source harness (Pi, OpenCode). **With a good verifier you can auto-evolve the harness.**
   4. **Custom interfaces:** "not just chat". GUIs stay valuable for parallel information input.
6. **Demos and cases:**
   - **Qwen 3.6 35B on a new Mac Studio M5 Ultra:** near-zero prefill wait, about **2–3× faster than a typical OpenRouter API**. Good for email, research and slides, but not frontier coding.
   - **A consulting firm's presales automation on sensitive client data** moved to **2× DGX Spark**. It replaced about **$10k/month ($120k/yr) of tokens, with a payback period of about 3 months**.
   - **Using idle hardware:** Superfluid clusters mixed Mac, NVIDIA and AMD fleets into **one OpenAI- or Anthropic-compatible endpoint**. **12 Mac Studios gave >10,000 tok/s serving 384 concurrent agents** with heavy context, or "1,000+ chat users".


## Mentioned in the talk
Base Compute Superfluid (inference engine and clustering) · GLM 5.2 / 5.3 · Qwen 3.6 35B · Kimi K3 / K3.1 Pro · MiniMax M3.1 Flash · "Inkling" small models · GPT-6.2 Astra · Claude Opus 5 / 5.5 · Gemini 4 Neon · AutomationBench-AA · GPQA Diamond · SWE-bench Pro V2 · Terminal-Bench 2.1 · llama.cpp · MLX · Pi / OpenCode harnesses · Mac Studio M5 Ultra · DGX Spark / DGX Station · Dell Pro Precision (AMD NPU) · Dragos secrets-leak study · OpenRouter.
