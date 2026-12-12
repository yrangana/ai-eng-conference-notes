---
title: "Enabling Safe AI Experimentation for Non-Technical Founders"
speakers: "Inga Pflaumer (Consulting CTO)"
day: 1
date: 2026-06-03
time: "16:30"
duration: 25
room: "Leadership"
summary: "Let non-technical founders build with AI by turning engineering knowledge into guardrails, such as Claude skills for tests, deploys and env checks, inside a sandbox sized to what they actually need."
topics: ["code", "people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/inga-pflaumer.php"
slides: "/2026/melbourne/slides/inga-pflaumer-safe-ai-experimentation-founders/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Inga Pflaumer", "linkedin": ""}]
---
## Summary
Pflaumer says writing code was never the hard part; the hard part is the operational work around it. Guardrails like tests, PR rules and key management are infrastructure, not gatekeeping, and encoding them as skills lets founders ship visual changes without an engineer on call. The technical leader still owns the compliance and security cost, and the aim is raising the floor, not lowering standards.

## Key takeaways
1. **Background.** Pflaumer left her role as Head of Engineering at Relevance AI to experiment hands-on with AI.
   - She then helped several cash-poor startups whose non-technical co-founders needed to get proofs of concept off the ground without an engineering team.
   - The talk's slide title was "Empowering Non-Technical Founders with AI Coding: Making it not hard."
2. **"Be in the second bucket."** She opened with two stories.
   - A senior engineer told her: "I spent twenty years learning this craft. And now AI can do it in an hour. I feel like I wasted my life."
   - From mentoring at MusesCodeJS: experienced people fall into two buckets, "I had it hard, I want everyone to have it this hard" and "I had it hard, I don't want it to be this hard for people coming after me."
   - The question should be how to make it less hard for others, not how to preserve the difficulty.
3. **What's actually hard was never the code.** It is the "75 things" before writing code: being woken at 2AM by production incidents, observability and alerting, security, governance, maintenance, and enterprise data handling. "Writing code was never that hard to begin with."
4. **Guardrails are infrastructure, not gatekeeping.** Observability and security were built to protect the product, not "to gatekeep our internal teams."
   - Her early-career mistake was shipping an App Store release with the analytics key pointing at staging, which sent a week of production analytics to staging.
   - It could have been prevented with a trivial environment-check script that nobody ever wrote because it was "nice to have."
   - Sandboxes for juniors already exist (E2E tests, PR rules, no direct pushes to production, key management): "Protection = freedom."
5. **Same infrastructure, different audience: encode knowledge as Claude skills.** Instead of leaving the same PR comment again and again, write a skill so "Claude will scream at them."
   - Her question was "how do I download all the things that I know" into an AI harness so the founders don't need her on call.
   - A test-coverage checker that proposes the missing tests.
   - Environment-promotion and env-variable checks ("Non technical founders cannot deploy their own key to production anymore").
   - Branching and PR standards.
   - A versioning agent ("if it tells you to update major, call me").
   - Deploy safety, with automated rollback as the next one she wants to try.
6. **Size the sandbox to what people actually want.** In her experience non-technical founders' requests are visual: move a button, add a landing page, add a video. Nobody asks to add database indexes.
   - So the sandbox might be only the front end, perhaps split from the back end ("Maybe you don't have to have a monorepo").
   - New API endpoints can go through her, or through a skill that enforces the endpoint pattern.
   - Start small and grow it.
7. **Things will go wrong, and the technical leader already knows how to handle that.** She has had production incidents for fifteen years, "long before there was AI slop."
   - The AI harness sits on top of the existing protections, on-call and processes.
   - The compliance and security cost of letting others build is "on you", the technical leader, not on them.
8. **"It is not about lowering standards. It's about raising the floor."**
   - Designers can move buttons ("Allow designers to move buttons, please"), founders can test ideas without waiting for engineers, and product people can ship.
   - Freed engineering time is the chance to build the safety tooling that always got cut: "Here is the time."
   - Her closing message: "Go, empower some people. Enable them to do good."

## Q&A
- **The founders' "holy crap" moment:** After her first session with Claude Code, one founder asked, "Am I a real engineer now?"
- **Who is coming into the industry:** "A lot more unbroken people", full of ideas and not weighed down by the "75 compliance points."
- **To anxious engineers:** "Your knowledge is still very, very valuable." Use it to empower others to do "the less valuable part of your job," because "writing code was never the main part of your job."

## Mentioned in the talk
Claude Code, Claude skills ("MD files" / AI harness)
Relevance AI (former employer), MusesCodeJS (mentoring)
E2E testing (headed mode), App Store releases
