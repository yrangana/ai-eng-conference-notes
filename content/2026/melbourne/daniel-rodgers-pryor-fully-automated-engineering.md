---
title: "Fully Automated Luxury Gay Space Engineering"
speakers: "Daniel Rodgers-Pryor (Head of Stile AI Labs, Stile Education)"
day: 2
date: 2026-06-04
time: "16:00"
duration: 18
room: "Software Engineering"
summary: "Treat coding agents as cloud workers that produce value for the business rather than helpers on your laptop, and the engineer's job becomes tightening feedback loops."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/daniel-rodgers-pryor.php"
slides: "/2026/melbourne/slides/daniel-rodgers-pryor-fully-automated-engineering/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Daniel Rodgers-Pryor", "linkedin": ""}]
---
## Summary
At Stile, agents run on CI triggers to review PRs, fix failing tests and resolve about half of production issues, with critic agents enforcing documented practices. PR throughput rose 3 to 4 times at roughly flat headcount, and humans became the bottleneck. Daniel says models still lack org-wide context and executive judgement, so people should focus on systems analysis and building the right thing.

## Key takeaways
1. **"Remove the laptop."** Stop treating coding agents as something that helps people do their jobs. Treat them as something that helps the business produce value.
   - This was his explicit one-takeaway line.
   - The shift is from agent as IDE copilot to agent as autonomous cloud worker.
2. **Coding agents "think a bit like a human" but "scale the way computers scale."**
   - Humans can take a fuzzy, poorly specified task and work out the intent. Agents inherit that, but unlike humans they can be spun up in arbitrary numbers in the cloud.
   - At Stile each agent runs as a Buildkite job on an AWS instance, running Claude Code wrapped in a thin Rust agent harness.
   - While "half our engineering team is sitting in the audience with their laptops closed, these are all contributing to our code base."
3. **The human is now the limiting factor.** "The context that you can keep in your head, how quickly you can switch between tasks, how well you can communicate with everyone else in your organization, that is rapidly becoming the limiting factor."
   - Hiring more engineers was always the old way to ship more software ("Google's got 50,000 engineers… this is a solvable problem"). Agents change the constraint.
4. **Throughput: about 3 to 4 times more PRs shipped over 12 months at roughly flat headcount.**
   - Humans now ship about 2 times as much code as a year ago.
   - The AI agent now ships more code than the humans do.
5. **Trigger-driven cloud agents close feedback loops with no human context switch.**
   - Agents fire on triggers: auto-review PRs, auto-fix broken tests and edge cases, auto-resolve tickets. "You write up a feature, you push it, you go for lunch, you come back, and now it's passing tests."
   - Stile runs a suite of specialised **critic agents** ("personas with extra wrapper code") on every change, security being the obvious one.
   - "These are more diligent and more careful about checking the code than any human reviewer typically is."
6. **Documentation became a linting rule.**
   - Critic agents check that code follows documented best practices and that docs are updated to match code changes.
   - "Every time you write a doc, it automatically becomes a linting rule… people are actually writing documentation and keeping it up to date now, because Claude reads the docs even if your colleagues don't."
7. **Auto-created issues plus auto-fix close the production loop.**
   - Stile generates issues automatically (it did this before agents).
   - Claude now resolves "about 50%" of production issues automatically. The figure was a couple of months old, "probably higher now".
   - The typical human role: pick up a bug ticket, look at Claude's already-written fix and say "looks good to me". No context switch into the codebase or history.
8. **"To make this system more reliable, you need to stress it more."** The platform auto-heals as it is hit harder.
   - More users, load testing, fuzz testing and pen testing all push more information through the loop faster.
   - Twice, paid human pen-testers found a way to make the service throw a 500. "Before they could find a way to do anything useful with that, it had been patched. And it really annoyed them. And it made me really happy."
9. **The remaining bottleneck is humans reviewing code and verifying fixes in production.**
   - Open question they are working on: "what kinds of problems are humans still catching in code review that could be caught by the machine? How can we automatically check that the original intent of a ticket is now achieved in production?"
10. **The new job is systems analysis, not coding.** Managers and tech leads are "really doing the job of an executive".
    - Find where the bottleneck is. There is always one, and it moves as technology advances. Recently it moved from writing code to reviewing code to designing features.
    - Notice when the system is failing, fix it, and **collect data about what went wrong**.
    - They are building "feedback loops on feedback loops". Engineers mine a month of human PR comments for themes and turn them into updated rules for the critic agents, so the issues get caught automatically next time.
11. **Why not "make Claude CEO"? Two limits: context and executive function.**
    - Getting org-wide context in place is "basically impossible" today. A technical breakthrough may come in 1 to 20 years.
    - Judgement and executive function "just isn't that good" yet. Models are good at how to write code or handle an error, and bad at "should we go into this market, do customers want feature X or Y."
    - "Coding, that's done. That's not a job today. But… systems analysis, identifying feedback loops, tightening them" is.
12. **Abundance mindset and low-hanging fruit.** What separates people thriving from people struggling is an abundance mindset.
    - Practical advice: "It's not worth committing to a 12-month mega-project when that project is going to take half the time if you wait 12 months before starting. Do the things that are easy now that were hard last year."
13. **Concrete economics example (literacy product).**
    - First drafts of textbook chapters were previously done by a third-party vendor at about $500k and 5 weeks.
    - Their pedagogical experts and a couple of engineers built a system for Claude to do the drafting. It "takes ten minutes, costs $1.25, and the result is better."

## Q&A highlights
- **Where do agents still need heavy human review?**
  - Product and technical-architecture questions where what is wanted isn't clearly defined. For example, a user asks for a "search bar" but the real fix is changing a card layout to a table. "Execution is cheap; building the right thing is hard."
  - Cases where the information isn't written down anywhere and lives in people's heads. Their answer: a monorepo with as much context as possible "because it makes it really easy for Claude to go and suckle the information out of context."
- **Local optima risk:** spend time deciding "how would I want this product to work if I had all the time in the world," then run in that direction. Greenfield AI startups with no tech debt can recreate a product fast.
- **Ticketing vs interactive building:** big new features still need a human building interactively, because it is an exploration process. Their UX designers now write the first version, including code. The ticket-driven loop suits "something went wrong, change it this way" and incremental features.

## Mentioned in the talk
Stile Education (Stile AI Labs), a Melbourne ed-tech company that is hiring engineers
Claude Code wrapped in an in-house Rust agent harness
Buildkite and AWS as the compute fabric
In-house agent orchestrator built across their CI and ticketing systems ("our version of Gastown / pick your favourite hot orchestration framework, but it doesn't run on a laptop")
Suite of specialised critic agents (security, docs and best practices, intent checking)
