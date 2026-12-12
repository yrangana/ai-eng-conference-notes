---
title: "12TB of AI coding agent logs - what works, what fails"
speakers: "Dave Slutzkin (CEO, Cadence)"
day: 2
date: 2026-06-04
time: "16:20"
duration: 18
room: "Software Engineering"
summary: "Coding-agent logs show per-token pricing is pushing teams toward token efficiency: plan before coding, make bigger changes per session, and delete skills you don't use."
topics: ["code", "routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/dave-slutzkin.php"
slides: "/2026/melbourne/slides/dave-slutzkin-coding-agent-logs/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Dave Slutzkin", "linkedin": ""}]
---
## Summary
Cadence's anonymised session data shows a large fixed cost per session, so cost per changed line falls steeply as changes grow. Planned sessions succeeded far more often than one-shot ones for both Claude Code and Codex, and context rot appeared more often in long Claude sessions. Unused skills and MCPs inflate initial context, and Slutzkin recommends reviewing plans and tests rather than every line.

Cadence runs aggregated, anonymised analysis of real coding-agent session logs from its customers, across tools. About 3.5 TB was stored at talk time ("when I put the presentation in, I didn't know how many terabytes it'd be").

## Key takeaways
1. **The trend flipped from "token-maxxing" to token efficiency, and he rewrote the talk the week before.**
   - The original plan covered parallelism, sub-agents, Ralph loops, `/goal`, dynamic workflows and Gas Town. Then "suddenly people are getting bills".
   - Developers are being moved off flat subscriptions onto per-token pricing: "Cursor is starting to call people", and "Anthropic are pushing people". Spend jumps 6 to 10 times right away.
   - One organisation was accidentally moved from Claude Teams to Claude Enterprise on per-token billing, and "the bill went up seven times overnight".

2. **Budgets are heading toward about $100k per developer per year in tokens**, "a significant fraction of a salary".
   - As in the early days of cloud, "devs control this", so spend is hard to predict and hard to cap: "if they hit the limit a week into the month, what do you do? Do you tell them not to work for three more weeks?"
   - Burn today is mostly $1k to $3k per developer per month at API prices (including people still on subscriptions), with a tail toward $6k to $10k.

3. **Token burn per PR clusters between about $10 and $100.**
   - It's an imperfect metric ("every metric's imperfect … but some are useful").
   - Organisations that make fewer AI-assisted PRs are less effective with them, so high volume seems to build skill.
   - The target is "relatively big PRs at relatively low cost".

4. **Cost per line changed falls steeply with change size.** Every session has a large fixed cost: loading context, exploring, planning, reading `AGENTS.md`. Median cost per line by change size:

   | Lines changed | Median cost per line |
   |---|---|
   | 1 to 10 | $0.885 |
   | 11 to 50 | $0.205 |
   | 51 to 200 | $0.092 |
   | 201 to 1k | $0.022 |
   | over 1k | $0.0028 |

   - The sweet spot is between starting a whole session "to tweak the color of a button" and a single 10k to 100k-line change set.
   - Developers need to "find the grain of the tool".
   - His own setup: "I plan with Claude because I hate the way Codex plans, but I kind of hate Claude's code, so I use Codex to write the code. And they both … adversarially review."

5. **Context rot is measurable, and Claude rots faster than Codex.** Cadence measures context rot two ways:
   - developer **frustration rate**: swear words (also used in the leaked Claude Code source) and other language patterns
   - **tool-call failure rate**: after repeated compaction, agents forget repo-specific tools such as test wrappers, though not common ones like the `gh` CLI

   At **100M+ token sessions**, 23.2% of Claude Opus sessions showed rot versus 11.2% for Codex. He called the gap "statistically fairly robust". In his view Codex compacts well, while Claude's compaction is "still pretty messy", even with the million-token window, which uses selective attention.

6. **Planning beats one-shotting, clearly.** An LLM scores each session afterwards on whether it achieved its goal (a PR created, a bug fixed). Success rates:

   | Agent | With planning | One-shot | Drop |
   |---|---|---|---|
   | Claude Code | 89.1% | 65.0% | 24 points |
   | Codex | 81.6% | 44.2% | 37 points |

   "The take home message from this one is that you should be planning."

7. **Initial context is rising before you type anything.**
   - The Claude system prompt is much bigger than Codex's and keeps growing ("especially with 4.7, 4.8").
   - The slide put the median at about 42k tokens for Claude Opus vs 17k for Codex. In the talk he said "up to sort of 50,000 tokens".
   - **Skills** cause much of the growth. "We see very few MCPs in our data", but skills "feel very lightweight to install", so some people load 100 of them.
   - Skills and MCPs are now about 15% of initial context. Most of those tokens are never used: he said about 60%, while the chart ended at 44%.

8. **Audit your skills.**
   - He estimated about 5 billion tokens a week wasted across Cadence customers on unused skills and MCPs, which costs dollars, power and the environment.
   - "I guarantee there's some you're not using. Just delete them."

9. **A simple recommended workflow** (from customer conversations more than from the data):
   1. **Plan with the agent.** For a bigger feature, experienced developers plan for one to two hours. One team new to AI coding felt "really weird" just talking to the agent that long, "but that's the job".
   2. **Review the plan in detail.** This is "probably 80% of a developer's job these days".
   3. **Let the agent implement.** This needs a smaller model. Per-token pricing will push people to switch down, or to local models. Who pays the extra $100 to $300 a month in electricity is unclear.
   4. **Review the tests, not every line.** LLMs write "very big and ineffective test suites", especially unit tests, which "fail very infrequently with AI generated code". "Test architecture is probably as important as it's ever been."
   5. **Push to CI for automated adversarial review.** Run only targeted tests locally for a fast agent loop, and run the heavy integration and end-to-end tests in parallel in CI.
   6. **Guided human review.** Focus on the important code and the decisions made in the change set, not line by line. Cadence sells a tool for this.

10. **What Cadence offers** (closing pitch):
    - token and cost tracking across tools
    - recommendations for each developer (managers don't see individual sessions)
    - PR review that combines the code with the session logs that produced it

## Mentioned in the talk
- Cadence (teamcadence.ai)
- Claude Code and Claude Opus (4.7, 4.8), Sonnet, Haiku, Claude Teams and Enterprise billing, leaked Claude Code source
- Codex, Cursor, GitHub Copilot, `gh` CLI
- `AGENTS.md`, skills, MCPs
- Ralph loops, `/goal`, Gas Town, sub-agents, dynamic workflows
- Local models (crediting Simon Knox's earlier talk)
