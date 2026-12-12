---
title: "Multi-Armed Bandits: The Scientific Shotgun for Evals"
speakers: "Ron Au (Senior Software Engineer, Canva (Leonardo.Ai))"
day: 1
date: 2026-06-03
time: "14:10"
duration: 18
room: "Software Engineering"
summary: "Multi-armed bandits let you shift traffic or eval budget toward the winning option as evidence arrives, instead of locking into a fixed A/B split or running every eval."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/ron-au.php"
slides: "/2026/melbourne/slides/ron-au-multi-armed-bandits-evals/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Ron Au", "linkedin": ""}]
---
## Summary
A/B tests keep serving a variant you already know is bad until the test ends. Epsilon-greedy and Thompson sampling move toward the winner while still exploring. Au applies the same idea to offline evals: stop running costly LLM-judge calls once you reach a confidence threshold about which model to pick, and to comparing agent-harness variations in production.

## The problem with A/B testing
- A/B tests are **fixed-duration and lock you in** the moment you split traffic.
- If on **day 1** you can already tell users hate variation B, you still serve it to half your users for the next six days: "breeding that hatred in your users and serving half of them something you already know they don't want."

## Multi-armed bandits: explore vs exploit
- The name comes from slot machines ("one-armed bandits"). **Multiple levers mean multiple variations**, and it is all about **navigating uncertainty**.
- **Epsilon-greedy:** pick the current-best variation **9 of 10 times (exploitation)**, and **1 in 10 times pick a random one (exploration)**. Users mostly get the good option, but you never put all your eggs in one basket.
  - **Epsilon is the random fraction**: 0.1 means 10% explore, and 0.5 means every second pick is random.
- Worked example: a support chatbot with 4 tones (formal, warm, direct, playful). The "crystal ball" truth is that **warm wins (70%) and playful is worst.**
  - An A/B test locks the split at 25% each for a week.
  - The bandit instead **narrows toward warm and starves playful** over the run, so users get more good results whether you stop early or forget to pick.

## Thompson Sampling: the production choice
- It is smarter than epsilon-greedy. It uses a **posterior probability distribution**: you update your beliefs as you observe data, so you **stop wasting exploration on options already proven bad**.
- After about 50 conversations the peaks look similar. By about 200 the winner emerges, and by about 1000 it is clear.
- "Thompson sampling is what you'd probably use in production."
- Also mentioned: **UCB (upper confidence bounds), contextual bandits, adversarial bandits.**
- Jelly-bean and p-value aside: 5 foot-flavoured beans in a row is about **p < 0.05**.

## The payoff for AI engineers: "budget of confidence, not budget of prompts"
- The **same method applies to offline evals.** Running all 1,000 prompts on every model costs money, because every **LLM-as-judge call costs money** (multiply by 4 models, low and high reasoning, and so on).
- Instead, **keep running evals only until you reach a confidence threshold** (for example 95% sure GPT-5.4-medium is the right pick).
- **"The scientific shotgun":** blast out an even split on day 1 and don't care yet who is winning. Let the evidence appear, then tilt toward the obvious winner.
- Validate alignment with your own evals via **Cohen's Kappa**. Run only as many evals as you need, not 1,000 "for the sake of due diligence."
- It also applies **online** to **agent-harness variations** (explore and exploit different harness or prompt configs in production).
- "Old, age-old data science… used in new ways", relevant even in a world of black-box neural nets.

## Tools / concepts named
- **Epsilon-greedy, Thompson Sampling, UCB, contextual and adversarial bandits**
- **Posterior probability distribution**
- **Cohen's Kappa**
- **Bayesian priors**
