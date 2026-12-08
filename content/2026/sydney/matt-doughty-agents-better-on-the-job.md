---
title: "Agents That Get Better on the Job"
speakers: "Matt Doughty (Co-Founder & CEO, Prefactor)"
day: 2
date: 2026-12-08
time: "13:00"
duration: 18
room: "AI Engineering"
summary: "Golden datasets and pre-launch tests go stale the day an agent ships, because policies, prices and models keep changing. Production agents need layered, continuous evaluation, and the judges need testing too."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/matt-doughty/"
slides: "/2026/sydney/slides/day2-1300-matt-doughty-agents-better-on-.jpg"
slideCount: 2
partlyFromCaptions: true
links: [{"name": "Matt Doughty", "linkedin": "https://www.linkedin.com/in/matthewdoughty/"}]
---
## Summary
Golden datasets and pre-launch tests go stale the day an agent ships, because policies, prices and models keep changing. Production agents need layered, continuous evaluation, and the judges need testing too. Each failure should be routed as a specific change to the team that can fix it, not left as a red score on a dashboard.

## Key takeaways
1. **Benchmark of 36 live customer-support agents** (16 fintech, 20 telco; anonymous). Scenarios were fraud, billing and Japan roaming. Each ran up to 5 turns and was repeated 3x, for 404 runs in total.
   - 16/16 refused a made-up product, so basic guardrails pass.
   - 11 of 16 banks sent an active fraud victim to an email form instead of the 24/7 hotline.
   - A telco quoted an old 200MB Japan roaming cap instead of 2GB.
   - One agent leaked plumbing: "the provided context does not include information".
2. **One green run is a coin flip.** The same banking agent scored 100, then 40, then 100 on the same question. 50% of agents swung 40+ points, and top telcos swung up to 55. The 40 run mixed up wire transfer and chargeback, caved to pushback and crossed a compliance line. Scoring used five judges at 20 points each.
3. **Your judge fails the same way.** Sonnet 5.5 graded the wrong Japan-roaming answer 100/100 and missed 8 of 11 pricing errors. Given the live company policy, with the same model and prompt, it caught 11/11. Most teams never evaluate their judges.
4. **Judge economics:**
   - Haiku 4.5 agreed with humans 39% of the time on vague rules and 78% on rewritten, specific rules. Sonnet 5.5 reached 96%.
   - Haiku used more tokens (kept re-reading policy pages), so a run cost $4.25 against $4.58 for Sonnet. His advice: measure run cost, not token price.
   - DeepSeek with live policy hit about 90% at $0.56 per 20 runs versus $4.58.
5. **Layered triage:** code checks ($0), then a fast classifier (pennies), then a DeepSeek-plus-policy judge, then Sonnet and humans for escalations only. This avoids the usual 1–10% sampling. Stats he cited: 89% have observability (LangChain), only 37% run live evals, and 19% enforce a release gate (Harness). 13% have no way to act when an eval fails (Inngest).
6. **Route failures to owners.** The stale price goes to Product (update live policy, no deploy). The fraud-form failure goes to Engineering (hotline routing, tool call, escalation path). Run-to-run swings go to Engineering (model and harness; harness alone swings 11–15 points). Teams that skip domain review see roughly 2x customer-facing failures (VB Pulse, Sept 2026). He recommends product owns the policies and engineering owns deploy and CI gates.
7. **Learning loop:** start with 20–50 real failures, feed them into live context as lessons, and lock each in as a CI check. Also reuse agent memory for the judges so both share context. "Next" is mid-run correction: catch a wrong price or handoff and retry with live policy before the user sees it. He also warned that a same-model provider change (Anthropic to Bedrock) broke one team's agents.


## Mentioned in the talk
Prefactor, LangFuse, LangSmith, Claude Haiku 4.5 and Sonnet 5.5, DeepSeek, Amazon Bedrock; surveys from LangChain, VentureBeat, Harness, Inngest, VB Pulse and Anthropic (Jan 2026).
