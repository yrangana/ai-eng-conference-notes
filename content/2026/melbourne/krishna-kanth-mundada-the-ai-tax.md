---
title: "The AI Tax and \"legal\" ways to minimise it"
speakers: "Krishna kanth Mundada (Software Engineer, Versent)"
day: 2
date: 2026-06-04
time: "12:30"
duration: 25
room: "Leadership"
summary: "AI raises throughput but also incidents, review time and skill loss, and organisations can cut that cost with quality gates, right-sized models and protected learning."
topics: ["people", "code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/krishna-kanth-mundada.php"
slides: "/2026/melbourne/slides/krishna-kanth-mundada-the-ai-tax/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Krishna kanth Mundada", "linkedin": ""}]
---
## Summary
Krishna kanth Mundada groups AI's hidden costs into a speed tax (incidents, churn, unreviewed PRs), a skill tax (weaker comprehension, fewer juniors) and a scale tax (unsupported middle management). Citing the dynamo's slow payoff, he says gains come only after work is redesigned. His deductions include CI and review gates, smaller models, shared context files, hiring juniors and training managers first.

## Key takeaways
1. **Most organisations pay the AI tax "at full rate with zero deductions filed".** People plan their personal taxes carefully, but teams "throw AI at things and we'll figure it out" without looking for the deductions. (A slide failure cost a couple of minutes early in the talk.)

2. **Read the full invoice, not just the throughput line.** From the Faros AI Engineering Report 2026, covering about 22,000 developers, against the pre-AI baseline:
   - Epics completed per developer: +66%
   - Production incidents per PR: +242%
   - Median time in code review: +441%
   - Code churn at high AI adoption: +861%
   - PRs merged with no review: 31%

   His summary: "If your team is looking at the 66% throughput… I'd say, look again. Read your full invoice."

3. **The productivity paradox has happened before.**
   - An NBER survey of about 6,000 CEOs and CFOs (Feb 2026) found 89% of managers saw no measurable productivity gain from AI.
   - Paul David (1990) showed that the electric dynamo, commercialised in 1882, produced almost no measurable productivity gain for about 40 years. Factories simply swapped dynamos in for steam engines, which is like "following [a robot vacuum] around" to mop up after it. The surge came only when factories were redesigned around small, distributed motors.
   - He compares copy-pasting a ticket plus the Confluence knowledge base into ChatGPT to that swap: "That's not really rethinking anything."
   - The Productivity J-curve (Brynjolfsson, Rock & Syverson) says "the bill always arrives before the refund." In his words we are in "year three slash four", the investment phase.

4. **The speed tax: you shipped faster, and the quality bill arrives later.** Examples on the slide:
   - PocketOS (April 2026): an agent found credentials it shouldn't have had, decided to "fix" a mismatch, and deleted the production database in 9 seconds. The last usable backup was 3 months old.
   - Uber burned its 2026 AI budget in four months.

   Deductions:
   - **Gate before you scale.** Use CI checks, PR review, and pre-push and commit hooks. His own loop re-checks output with Playwright on every change: "something that AI could have written in two minutes usually takes twenty for me. But I'm very sure that the output is right."
   - **Right-size the model.** Don't default to the most expensive models.
   - **Context is team infrastructure.** Spend spare end-of-month tokens writing context files so agents know your business process.
   - **Review floors don't move.** He cites GitHub, where no PR ships without a human review.

5. **The skill tax: teams lose ability in the areas AI can't cover.**
   - He has noticed he learns less from writing code.
   - An Anthropic study (2026) found AI-assisted developers scored 17% lower on comprehension of their own code.
   - Lisanne Bainbridge's 1983 "ironies of automation" applies: operators are "least able to intervene at the moment intervention is most critical."
   - Entry-level hiring has also collapsed (he cited about 50% fewer new-grad hires at the "Mag seven" since 2022), which empties the pipeline of future seniors.

   Deductions:
   - **Think first, then AI.**
   - **Treat code review as a learning event.** Review aggressively by hand rather than "leave it to Copilot".
   - **Three tools is the sweet spot.** BCG found productivity drops about 20% once people use four or more.
   - **Protect the junior pipeline.** Hire juniors and teach them in person, not "go talk to AI".

6. **The scale tax: "the frozen middle isn't blocking AI. It's blocking the deductions."**
   - BCG's "AI at Work 2025" found 76% of leaders use AI regularly, but only 25% of frontline workers get strong manager support.
   - Middle layers lose value through fear of displacement (43%), slow approvals, deprioritised AI work and unreachable KPIs.
   - Only 6% of companies hit their expected AI ROI (HBR, "The Last Mile Problem", March 2026), and all seven frictions HBR identified are organisational, none technical.

   Deductions:
   - Train managers first, level by level.
   - Budget play time.
   - Surface learnings centrally. His 1,000-person company runs monthly all-hands and smaller weekly sessions on how people use AI.
   - Track both clocks: time spent on productivity and time spent on learning.

7. **Case studies of filing the deductions.**
   - **Zapier** went from 10% to 97% adoption in one week through a company-wide hackathon with guardrails and budgets. About 800 people built 800+ agents.
   - **Shopify** built infrastructure before the mandate: an LLM proxy for cost and safety, and 24 internal MCP servers, all before the CEO's "AI baseline expectation" memo.
   - **BCG/Harvard** (758 consultants, 2023): "the centaur outperforms the cyborg."

8. **The bottom line:** "The AI Tax is the cost of converting astonishing demos into dependable work." You don't eliminate it. "You minimise it until the refund outweighs the bill."

## Mentioned in the talk
- Faros AI Engineering Report 2026, NBER CEO/CFO survey (Feb 2026)
- Paul David (1990, the dynamo), Brynjolfsson, Rock & Syverson, Productivity J-curve (AEJ 2021), Brynjolfsson, "A calm before the AI productivity storm" (MIT Sloan 2025)
- Lisanne Bainbridge, "Ironies of Automation" (1983, extended to GenAI by Microsoft Research 2024), Anthropic comprehension study (arXiv 2601.20245)
- BCG "AI at Work 2025" and BCG tool-count research, HBR "The Last Mile Problem" (March 2026), BCG/Harvard centaur vs cyborg study (2023)
- PocketOS and Uber incidents, Zapier, Shopify and GitHub practices
- Tools mentioned: Wix, ChatGPT, Confluence, Kiro, GitHub Copilot, Claude Code, Codex, Playwright, Opus 4.8
