---
title: "Towards Long-Horizon Tasks"
speakers: "Zixuan Li (Head of Z.ai)"
day: 2
date: 2026-06-04
time: "10:20"
duration: 18
room: "Keynote"
summary: "Long-horizon ability means a model can keep improving on its own past attempts over hundreds of runs, not that it works for a long time or has a huge context window."
topics: []
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/zixuan-li.php"
slides: "/2026/melbourne/slides/zixuan-li-long-horizon-tasks/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Zixuan Li", "linkedin": ""}]
---
## Summary
Zixuan of Z.ai splits long tasks into subjective goals and objective ones with a number to optimise, and says harnesses help weaker models with checklists, forced verification and re-planning. He questions METR's time-based measure and argues token efficiency matters more than length. Training needs realistic, well-defined tasks such as those in FrontierSWE.

## Key takeaways
1. **Z.ai background.** The lab began exploring large language models in 2020 and published the GLM ("General Language Model") paper in 2021.
   - Zhilin Yang, a co-author of that paper and a student of Z.ai's founder Jie Tang, went on to found Moonshot AI (Kimi).
   - The company renamed itself after buying the z.ai domain for "more than a million of dollars."
   - It has no marketing team ("the builder needs to market himself and model") and points to Artificial Analysis charts instead.
   - GLM-5.1 (released in March) is "on par with Opus 4.6 in coding". It scores 53 on the Artificial Analysis Coding Agent Index when run in Claude Code.
2. **Use Claude Code as the harness for Chinese open models.** Li recommends Claude Code for GLM, Kimi K2.6 and DeepSeek V4: "we need to focus on one thing, the model itself."
3. **Every major lab shipped long-horizon work in April.** GLM-5.1, Claude Opus 4.7 and Kimi K2.6 all landed within about two weeks.
   - Long-horizon ability matters because "your agents can use agents", so "you can go to sleep and let your agents finish all the task for you."
   - The agents also need to survive interruptions and changes of instruction and still reach the goal.
   - Z.ai now runs 48-hour hackathons instead of three-hour ones. At the first, a team that left its agents working overnight won.
   - He expects a future where "people assign tasks daily and all the agents finish all the tasks during night."
4. **There are two kinds of long-horizon task.**
   - **Subjective goals** have no single metric. Example: replicate an OS as a web-based Linux with 50+ fully working apps (about 8 hours of cumulative coding time). Z.ai increasingly evaluates these automatically with agents and vision models: "inside evaluation process, there are already lots of people using computer use try to click into the every app."
   - **Objective goals** have an explicit number to optimise, such as CUDA kernel speed or KV-cache latency.
5. **Weaker or local models can be helped by the harness.** His slide's fixes:
   - **Goal drift:** checklists, and rereading the goal every few steps.
   - **Error accumulation:** force verification after each meaningful step.
   - **Inability to pivot:** ask the model whether to continue, revise or abandon the plan.
   - "The reason why we need harness is that model cannot integrate all the things, all the knowledge into itself."
6. **He thinks METR's time-horizon framing is a flawed fit for objective tasks.** METR defines difficulty as the time a skilled human needs, from a 3-second "find the script" task to an 8-hour CUDA kernel optimisation.
   - **Time is a poor measure for AI.** With chips that hold weights on-die (over 16,000 tokens/s per user) or Cerebras and Groq, wall-clock time stops meaning much. "Maybe tokens or maybe runs turns means more for agents."
   - **The tasks are too specific.** Why "aim for a 30x performance improvement"? 2 times might take seconds and 100 times might be impossible. A better task is "optimize a CUDA kernel as much as possible."
7. **What "long" means to him is depth, not time.** In a vector-database (approximate nearest-neighbour search) optimisation, the model went from about 6.5k to 21.5k QPS over about 600 runs.
   - Along the way it tried very different strategies: an IVF cutover, f16 compression, a two-stage u8 prescore plus f16 rerank, two-level routing, u8 quantised routing, and early cluster pruning.
   - Many runs failed, but "even if you continuously fail 100 times, you can figure out a way to learn from these failures."
   - On KernelBench Level 3, Opus 4.5 (2.8 times) and GLM-5 (2.6 times) stop improving after about 800 turns. Opus 4.6 (4.2 times) and GLM-5.1 (3.6 times) keep improving, well past torch.compile (1.15 to 1.49 times).
   - "Long doesn't mean time or run, it mean whether you can exceed yourself, exceed the last version of yourself to reach the limit."
8. **Three misconceptions about training for long-horizon tasks.**
   - **"A large context window makes things quite easy."** GLM-5.1 has a 200K context, yet many 1M-context models fail these tasks. The harness keeps track of the goal, so what matters is whether the model can reflect, find flaws and re-plan.
   - **"An upfront comprehensive plan" is enough.** In practice models forget instructions and stop early, declaring "I have fixed it."
   - **"The longer, the stronger."** Token efficiency matters more: "Why not like finish in three rounds … instead of 800 runs." The aim is real improvement in 5 to 10 rounds.
9. **Training needs realistic tasks and robust evaluation.** He held up FrontierSWE, an ultra-long-horizon coding benchmark where agents "rarely succeed" even with 20 hours. It has three categories:
   - **Implementation:** PostgreSQL 18 on SQLite, Wan 2.1 on MAX/Mojo, Git in Zig.
   - **Research:** for example PCQM4Mv2 molecular gap prediction, optimizer design.
   - **Performance:** for example libexpat in x86-64 assembly, an FFmpeg libswscale re-implementation, Pyright optimisation.
   - Human-labelled or synthetic data both work. "What's most important is whether you can find meaningful task, whether you can define the task people need."
10. **Teaser.** New Z.ai models are "coming soon" and will "impress the whole open source industry". Despite his point about context windows, "we will improve a lot in context size."

## Mentioned in the talk
Z.ai, the GLM paper ("GLM: General Language Model Pretraining with Autoregressive Blank Infilling", Du et al., 2021), GLM-5, GLM-5.1
Moonshot AI / Kimi K2.5, K2.6, DeepSeek V4, Claude Opus 4.5 / 4.6 / 4.7 / 4.8, GPT-5.5
Claude Code (recommended harness), OpenClaw
Artificial Analysis Coding Agent Index
METR time-horizon research (metr.org), with MATH, SWE-bench and LiveCodeBench as examples on METR's chart
KernelBench Level 3, torch.compile
FrontierSWE benchmark
Cerebras, Groq
