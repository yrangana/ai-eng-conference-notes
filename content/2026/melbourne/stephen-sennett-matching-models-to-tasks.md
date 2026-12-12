---
title: "Orbital Lasers vs For Loops: Economically Matching Models to Tasks"
speakers: "Stephen Sennett (AWS Community Hero & Lead Consultant at V2 AI)"
day: 1
date: 2026-06-03
time: "16:30"
duration: 18
room: "AI Engineering"
summary: "Route work by task class, not by which model is best this month: mid-range models deliver most of the value and retrying up to frontier beats defaulting to it."
topics: ["routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/stephen-sennett.php"
slides: "/2026/melbourne/slides/stephen-sennett-matching-models-to-tasks/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Stephen Sennett", "linkedin": ""}]
---
## Summary
Stephen Sennett sorts models into frontier, mid-range and fast or local, and routes by how much reasoning a task needs. Per-model specialisations churn too fast to build on. Trying mid-range first and retrying on frontier only when needed was about a third cheaper, and with usage-based billing spreading, staying under limits protects velocity, which matters more than the bill.

## Key takeaways

1. **Three-class model framework.**
   - Frontier (big and powerful).
   - Mid-range (reliable: "I love Sonnet 4.6 as much as anyone").
   - Fast/local (cheap, sometimes local).
   - Most people, even experienced solo devs who hit session limits constantly, never revisit model selection.

2. **Don't build routing on per-model specializations, because they churn too fast.**
   - Six months ago: Gemini best at UI, Codex models best at code, Claude best at docs.
   - "When I came back a month ago to finish the deck, all of that's changed again. All of that's irrelevant."
   - Build routing on *task class*, not model identity.

3. **His routing heuristic: route by how much natural-language nuance or reasoning the task needs.**
   - Docs, architecture, complex code (where reasoning matters): frontier.
   - General glue code, non-trivial but standard: mid-range.
   - Trivial or mechanical: fast or local models.
   - Local models: "not there yet". They hallucinate and spin in circles on real tasks.

4. **"I get about 70% of my value from mid-range models."** (The room nodded in agreement.)
   - The surprise at the bottom end: **Kimi K2.6**, "wild what that thing can accomplish at such an incredibly low cost."
   - This was the second talk that day to call out Kimi as the open-weight inflection point. Sarah Sachs said the same that morning.

5. **Retry-up beats default-to-frontier.** Try mid-range first. If the output doesn't meet the bar, retry on frontier.
   - Even with the wasted attempt, it is about 33% cheaper than always using frontier, and usually faster.
   - Don't fear "wasted tokens."

6. **Cost pressure is rising: GitHub Copilot moved to usage-based billing two days ago.** "If one company does something, it's only a matter of time before more follow suit."
   - Subscriptions and tokens will cost more.
   - Efficiency thinking has to happen up front.

7. **Velocity matters more than cost.** An engineer's salary is worth more than the AI bill.
   - The real damage of hitting a usage limit is that velocity drops to about zero.
   - Bigger plans help, but matching models to tasks is what keeps usage under the ceiling.

8. **"The difference between a vibe coder and a software engineer"** is knowing which tool to use when, experimenting deliberately to find the best tool per task, and adapting as everything changes.
   - Treat model selection as engineering discipline.
   - Closing: "Everything that's old is new again."
