---
title: "State of the AI Model Landscape"
speakers: "George Cameron (Co-founder & CPO, Artificial Analysis)"
day: 1
date: 2026-06-03
time: "09:40"
duration: 18
room: "Keynote"
summary: "AI progress has not slowed, open weights trail the frontier by 3 to 9 months, and the price of a given intelligence level keeps falling so fast that model choices need regular re-checking."
topics: ["routing", "sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/george-cameron.php"
slides: "/2026/melbourne/slides/george-cameron-state-of-model-landscape/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "George Cameron", "linkedin": ""}]
---
## Summary
Artificial Analysis data shows Claude Opus 4.8 narrowly leading its Intelligence Index, a frontier dominated by the US and China, and open models like Kimi K2.6 and DeepSeek V4 Pro near Opus 4.5 level. Cheaper intelligence is offset by bigger models, reasoning and agents, so total spend still rises. For coding agents the harness matters as much as the model, with large cost gaps between close scores.

## Key takeaways
1. **AI progress has not slowed.** Artificial Analysis benchmarks the whole stack (agents, models, inference providers, hardware; text, image, video, speech and music).
   - Its chart of leading releases has "more dots on this chart than ever" in the last three months.
   - Talk of a slowdown in late 2025 died down once Opus 4.6 shipped and agents started working over much longer horizons.
2. **The Intelligence Index has a new leader, but that doesn't settle model choice.**
   - The Artificial Analysis Intelligence Index (v4.0) combines 10 evaluations, including GDPval-AA, Terminal-Bench Hard, SciCode, AA-LCR, AA-Omniscience, IFBench, Humanity's Last Exam and GPQA Diamond.
   - Claude Opus 4.8 (61.4) recently took the top spot from GPT-5.5 (60.2).
   - Even so, "there's a reason still to use other models" once cost, speed and other trade-offs are counted.
3. **The frontier is mostly a US and China story.**
   - France (Mistral), South Korea ("a very successful sovereign AI initiative") and the UAE also have competitive models.
   - Australia has none, and Cameron doesn't think "that's going to happen soon either."
4. **Open weights stay about 3 to 9 months behind proprietary models.**
   - That gap has held since Llama 2 70B in mid-2023, which wasn't a given at the time, and he expects it to continue.
   - The best open-weights models today (Kimi K2.6, DeepSeek V4 Pro) are roughly at Opus 4.5 / GPT-5.2 level, which is enough for a lot of work.
5. **The benchmarks track real usefulness.**
   - On the GDPval-AA "Inventory Management" task, Claude 4 Sonnet (May 2025) produced a basic table, while GPT-5.5 adds an executive summary, totals and further analysis.
   - On a "Music Video Mood Board" task there are still clear quality gaps between Gemma 4 E4B, Gemma 4 31B and GPT-5.5.
6. **Intelligence keeps getting cheaper while total spend keeps rising.** GPT-4-level intelligence is now about 100 times cheaper, yet teams are on $200/month Claude Code or Codex plans. The slide's rough multipliers:
   - **Pushing cost down:**
     - Smaller models and sparsity (about 1/10 compute; active parameters drive serving cost).
     - Software efficiency (about 1/3; vLLM, SGLang, Flash Attention, 4-bit formats such as NVFP4 instead of BF16).
     - Hardware efficiency (about 1/3; an NVL72 node serves cheaper at scale than an H100 node).
   - **Pushing cost up:**
     - Larger models (about 5 times compute per query; "insatiable demand for frontier intelligence").
     - Reasoning models (about 10 times tokens per query).
     - Agents (about 20 times requests). A GDPval-AA task commonly takes about 60 turns, and 20 to 100 turns is normal for knowledge work.
7. **The cost of a given intelligence level falls 10 to 100 times every 6 to 18 months, so model choice is worth re-checking.**
   - If a task ran on Opus 4.5, "it's not two x cheaper, as you can go 10 x cheaper, in many cases" with a newer model.
   - Running the full Intelligence Index on a frontier model now costs over US$4,000 (Opus 4.8 is above that), and the cost-vs-intelligence Pareto curve spans more than 100 times.
   - Hardware such as B200 nodes, with higher per-query speed and more concurrency, is a big part of what drives prices down.
8. **Seven agent categories have product-market fit:** coding agents, general work agents (Claude Cowork, ChatGPT Agent, Codex desktop), chatbots, presentation agents, OCR, data analysis and customer support.
9. **For coding agents, the harness matters as much as the model.** "They're not the model, they're the model and the harness."
   - On the new Coding Agent Index (SWE-Bench-Pro-Hard-AA, Terminal-Bench v2, SWE-Atlas-QnA), Claude Code + Opus 4.7 (max) scores 67, Codex + GPT-5.5 (high) 65 and Cursor CLI + Composer 2.5 63.
   - The top setups cost over $4 per task, while some close behind (for example Composer 2.5) cost under 50¢, an order-of-magnitude difference.
10. **Trends he expects in 2026:**
    - General work agents reach the mass market (thin wrappers over Claude Code-style harnesses).
    - "Agents are coding agents": labs use code as the general way to get tasks done, so coding ability matters even for non-coding work.
    - Continual learning and computer use become usable.
    - Models become proactive and natively multimodal, including speech.
    - Cost efficiency becomes a top priority.
    - Caching becomes critical.
    - Hardware goes rack-scale (NVL72).
    - Speed-focused systems (Groq + NVIDIA, Cerebras) are sold at a premium.

## Mentioned in the talk
Artificial Analysis (artificialanalysis.ai): Intelligence Index v4.0, Coding Agent Index, GDPval-AA
Benchmarks: GDPval-AA, τ²-Bench Telecom, Terminal-Bench Hard / v2, SciCode, AA-LCR, AA-Omniscience, IFBench, Humanity's Last Exam, GPQA Diamond, CritPt, SWE-Bench-Pro-Hard-AA, SWE-Atlas-QnA
Models: Claude Opus 4.8 / 4.7 / 4.6 / 4.5, Claude 4 Sonnet, GPT-5.5 / 5.2, GPT-4, Gemini 3.5 Flash, Nemotron 3 Ultra, Kimi K2.6, DeepSeek V4 Pro, GLM-5.1, Gemma 4 E4B / 31B, Composer 2 / 2.5, Llama 2 70B, gpt-oss-120b, Mistral
Agents and harnesses: Claude Code, Claude Cowork, Codex, Cursor CLI, OpenCode, Gemini CLI, ChatGPT Agent
Inference and hardware: vLLM, SGLang, TensorRT-LLM, Flash Attention, NVFP4, BF16, H100, H200, B200, MI300X, NVL72, Groq, Cerebras
