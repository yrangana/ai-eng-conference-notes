---
title: "Token Usage Is the New Lines of Code (and It's Just as Useless)"
speakers: "Fawaz Ahmad (Senior Engineering Director, Canva)"
day: 1
date: 2026-12-07
time: "13:30"
duration: 18
room: "Leadership"
summary: "Raw token or spend counts are an input, like lines of code. They say nothing about value and are easily gamed."
topics: ["people", "code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/fawaz-ahmad/"
slides: "/2026/sydney/slides/day1-1330-fawaz-ahmad-token-usage-new-li.jpg"
slideCount: 3
partlyFromCaptions: false
links: [{"name": "Fawaz Ahmad", "linkedin": "https://au.linkedin.com/in/thefwz"}]
---
## Summary
Raw token or spend counts are an *input*, like lines of code. They say nothing about value and are easily gamed. Canva measures AI ROI with a three-layer system: spend telemetry, then team-level spend joined to DORA delivery and stability metrics (normalised for role mix and shown as a band), then an exec layer any LLM can query. They admit they still have no single ROI number.

## Key takeaways
1. **Writing code is not shipping code.** NBER w35275 (Demirer, Musolff & Yang; 500k+ GitHub devs): at the autonomous-agent stage, commits were up about **240%**, projects about **80%**, releases only about **30%**. "The further from the keyboard, the smaller the gain." Inside companies: **+105%** wait for first review at the heaviest-AI orgs (DX Q3 2026), **4.6x** longer for AI PRs to get picked up (LinearB), and **242%** more incidents per PR at high-adoption teams (Faros Q2 2026).
2. **What broke in naive measurement:**
   - Every published number becomes a target (spend, PR counts, % AI code).
   - Near-universal adoption means no control group.
   - The quality bill arrives later.
   - Change failures are too sparse: only about 10% of teams have an incident in a given month.
   - Shopify (leaderboards) and Duolingo (AI in perf reviews) both walked back.
3. **ROI is three questions for three audiences.** Execs ask "is $X/month justified?". Tech leadership asks "where does the next dollar go: harnesses, context, enablement or verification?". Teams and ICs ask "what does good look like?". Four principles: speed paired with quality, system-level over task-level, instrumentation over surveys, team-level never individual.
4. **Layer 1 (spend and adoption telemetry) is a baseline only.** At Canva, the median team gets about **40%** of its AI spend from its single top spender. AI-related specialities spend **2.7x** the rest of Technology.
5. **Layer 2: join spend to DORA, normalised for role mix.**
   - Three dimensions adapted from DX: AI usage and cost (input), delivery output (merged PR volume, PR size P50/P90, cycle and review time), and stability (change and deploy failure rate). It is deliberately "output, not outcome".
   - **Team Spend Index** = actual / expected, where expected is the sum of each member's role-cohort mean. Example: 5 backend + 2 ML engineers spend $10k against $8.4k expected, so the index is **1.2**, which is normal despite $1.4k/head.
   - Reported as a **band**: Normal-use below 1.5, High-use above it. **No "low-use" band** (it would invite spend for its own sake), no leaderboards, no red/green, no causal claims. Leads asked to see individual data and he held the line: engineers see only their own.
6. **Experiments and workflow-level instrumentation (still novel).** Platform features such as PR review automation, migrations and incident RCA get A/B or before/after tests. A pipeline of agent conversation → **attentive human time** → PR merge → a **reflection agent estimates time saved**, then time saved ÷ tokens spent gives value per dollar per workflow and harness. "Wall time tells you how long the agent ran. Attentive time tells you how much of a human it cost." The reflection agent's estimates are still being validated.
7. **Layer 3 and the north star.** The methodology is written as a **skill** over **Snowflake Semantic Views** (surfaced in Omni), so any agent gives the CxO the same answer. Open questions: does spend intensity predict cycle time once role mix is controlled, and is velocity being bought with stability? The target metric is **engineering capacity created** (not headcount or tokens). Amazon's Java migration claim of 4,500 developer-years is the example. Take-homes: stop counting tokens, normalise/band/don't rank, and measure where value is created.


## Mentioned in the talk
NBER w35275 · DX (Q3 2026 report, measurement framework) · LinearB · Faros · DORA 2025 · Snowflake Semantic Views · Omni · Claude Code · Amazon Q Developer Java migration · Shopify and Duolingo (cautionary tales).



## Opening (recovered from the collector's raw live captions; the venue archive started mid-talk)
- Fawaz co-leads Platform at Canva (developer experience, reliability, quality).
- **The mid-2026 situation:** 85% adoption and growing, 40% of PRs touched by AI, PR volume rising week over week (one week the daily PR count grew about 10% a day). One engineer used 75k [units unclear in the captions] of tokens over 6 months, and overall spend kept growing. But "is it going anywhere?" got **five different answers from five leaders**.
- PR volume was up 60% over 2 months, mostly AI-authored. But PR **size rose**, cycle time **shifted from writing code to reviewing it**, and low-quality PRs became a recognised reviewer burden. Output was up; outcomes were an open question.
- **METR 2025:** experienced developers were **19% slower with AI while believing they were 20% faster**. The 2026 follow-up couldn't measure the effect because the developers it helped most refused to work without AI, leaving no baseline.
- **His closing takeaways:**
  1. **Stop counting tokens.** As an input goal, it's as meaningless and gameable as lines of code.
  2. **Normalise on role mix**, report bands on the output, and **never rank people or teams**.
  3. **Measure where value is created:** attentive human time, and tokens per merge, change or workflow.
