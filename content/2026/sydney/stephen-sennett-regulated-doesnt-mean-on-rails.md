---
title: "Regulated Doesn't Mean On Rails: What Compliance Actually Asks of Your Engineers"
speakers: "Stephen Sennett (Principal Forward-Deployed Engineer, Applied AI, V2 AI; AWS Hero)"
day: 2
date: 2026-12-08
time: "13:00"
duration: 18
room: "Leadership"
summary: "Regulators don't tell engineers how to build. They ask for the same things they always have: what changed and why, controls on the path to production, testing in proportion to the change, and separation of duties."
topics: ["safety", "people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/stephen-sennett/"
slides: "/2026/sydney/slides/day2-1300-stephen-sennett-regulated-does.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Stephen Sennett", "linkedin": "https://www.linkedin.com/in/ssennettau/"}]
---
## Summary
Regulators don't tell engineers *how* to build. They ask for the same things they always have: what changed and why, controls on the path to production, testing in proportion to the change, and separation of duties. **"Technology may be new, the responsibility is not."** So the answer isn't a rigid "on rails" agent framework that sends every task through the same gates. Put the agent in a **deterministic box** (tests, pipeline gates, access and secrets, policy as code), keep humans accountable, and set the level of autonomy **per system** based on risk.

## Key takeaways
1. **What regulators actually ask for.** He named APRA CPS 234, the ISM (ACSC), SOC 2, ISO and GDPR, then skipped walking through them ("the entire room would be asleep"). The common themes across them:
   - **What changed and why:** how it changed, who changed it, and what prompted the change.
   - **Controls on how changes reach production.**
   - **Testing in proportion to the change.** A button move is low concern. A change to a credit-decisioning model means you run your evals.
   - **Separation of duties:** the person making the change shouldn't approve it.
   - "I am yet to see a compliance framework that says everybody must use VS Code." None of them prescribe how engineers design or write code.
2. **Three regulator signals, all spoken, no slides captured:**
   - **APRA**'s letter to regulated entities ("back in April", though he also said "a couple of months ago") says the volume and speed of AI-driven change is **straining change and release processes**.
   - **ACSC** (captioned as "ACFC") says developer controls must be worked out for **both humans and AI**, because AI is now a developer too, and the two don't develop the same way.
   - **ASIC:** "Technology may be new, the responsibility is not."
3. **Your engineers were always a control.** They carried organisational context, professional intuition and judgement in ambiguous cases. An agent with no grounding falls back on its training, and that's hallucination. "No framework arrives knowing your controls," so you have to **make the unwritten controls explicit**.
4. **The threat pace has changed the risk calculation ("29 days" slide):**
   - 21 Oct: **PHP2Shell**, unauthenticated RCE, exploited within a day.
   - 17 Nov: **ACSC Critical Alert**, some vulnerabilities now exploited **within 48 hours of a patch**.
   - 19 Nov: another critical PHP release covering every supported version.
   - Also since August: Brotli RCE, Java4Shell, the ChainDrop npm worm (CI secrets), GitLab CI RCE, Ivanti, an Outlook NTLM leak, **LiteLLM (AI gateway, Oct and Nov)** and **Starlette BadHost (FastAPI, Sep)**.
   - **"Refusing to choose is a choice."** Staying away from AI is no longer the least risky option, because "all risk is relative". He recommends subscribing to ACSC alerts.
5. **DORA, read two ways.** Each metric serves both value and security:
   - Lead time also means "patch inside 48 hours".
   - Deployment frequency means you can "fix without a big-bang release".
   - Change fail rate matters because "change is a leading cause of incidents".
   - Recovery time is operational resilience.
   - Rework rate is "capacity for the unplanned".
   - **"Speed and stability are not a trade-off."**
6. **"On rails isn't safe either" (his numbers from a heavyweight enterprise framework):**
   - Hard, novel work went from **5 days to 2** (versus Copilot plus manual work).
   - A routine 2-hour task took **up to 8 hours**, 6 of them process ("reviewing markdown and waiting for Claude to finish thinking"). "Every step ran, every time."
   - In one measured build, **2,577 lines of markdown produced 689 lines of code**.
   - An API was "complete to spec, unusable in reality": infrastructure, policies, endpoints and design changes were all out of scope.
   - Disengaged engineers review badly and end up at "LGTM, send it", but **"review is the last line between an agent and production."** His personal take: **over-specification is real.**
7. **Put the agent in a deterministic box.** "Do not touch the production database" in a prompt is not a control. The real controls are **tests, pipeline gates, access and secrets, and policy as code**. **"The agent is probabilistic. The box isn't. Don't ask the agent to do the box's job."** He says this applies to agentic business systems as much as to development.
8. **Accountability (recovered from captions):**
   - When a junior dev takes down prod, the junior is responsible and leadership is accountable. **"The agent can be responsible. It can never become accountable."**
   - If an agent creates a change, the approver "can't be the same agent. Probably can't be an agent at all."
   - He quoted Professionals Australia: a reviewer needs **"the information, the time, and the authority"** to understand the output. Otherwise it's box-ticking.
   - **Turn the dial per system:**
     - hands-only for systems heavy in in-house DSLs and config;
     - assisted, guardrailed or fully autonomous in dev/test;
     - in production, "maybe, maybe not".
     - Start with your most stable system, never the crown jewels.
   - Secrets management, test suites, rollback and an **asset inventory** are what *earn* more autonomy.
   - **Questions to take back:**
     - Which systems are robust enough to have agents close to them?
     - What are the unwritten controls?
     - What are we comfortable letting an agent loose on?
     - **"If an agent broke tomorrow, how would we know, and what could we do about it?"**


## Mentioned in the talk
APRA CPS 234 · APRA letter (2026) · ACSC ISM and Critical Alert (17 Nov) · ASIC · SOC · ISO · GDPR · Professionals Australia · DORA metrics · GitHub Copilot · Claude · PHP2Shell · Java4Shell · ChainDrop · Brotli RCE · GitLab CI · Ivanti Connect Secure · Outlook NTLM · LiteLLM · Starlette/FastAPI · policy as code.
