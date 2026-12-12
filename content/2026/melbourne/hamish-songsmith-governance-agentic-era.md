---
title: "Stop Blocking, Start Building: Rethinking Governance for the Agentic Era"
speakers: "Hamish Songsmith (Founder, ryora.ai)"
day: 1
date: 2026-06-03
time: "13:00"
duration: 25
room: "Leadership"
summary: "Governance of general AI tools fails with checklists and surveys, because the real risk sits in how each person uses the tool in each session."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/hamish-songsmith.php"
slides: "/2026/melbourne/slides/hamish-songsmith-governance-agentic-era/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Hamish Songsmith", "linkedin": ""}]
---
## Summary
Hamish separates purpose-built AI, which existing frameworks handle well, from general tools like Claude Code and ChatGPT used by everyone. His example is a trusted accountant whose approved agent finds an API key and changes the general ledger. He proposes GRASP, five open questions on governance, reach, agency, safeguards and potential damage that every user should be able to answer.

## Key takeaways

1. **Core thesis in three parts.**
   - (1) "You must adopt this technology": competitors will, and delay means falling behind.
   - (2) Traditional risk assessment is insufficient.
   - (3) AI tools can materially damage your business.
   - Incidents have moved from 2023 and 2024 chatbot problems (the Air Canada lawsuit, Bunnings) to 2025 and 2026 coding agents deleting production databases (PocketOS: "AI deletes entire company database and all backups").
   - Firms are now also getting into trouble using AI for legal work.

2. **Precise vs General AI.**
   - *Precise* AI is built deliberately for one problem (a website chatbot, a PR-review agent, a customer-service agent). It has high oversight, a stable risk shape and mature frameworks: NIST, the NSW AI Assurance Framework, MindForge (Singapore) and AARM. Tooling such as Holistic AI, MLflow, LangSmith, Langfuse, Prefactor and Credo AI covers it. He called it "a very solved problem."
   - *General* AI tools (Claude Code, ChatGPT, OpenClaw, Notion) used by everyone are "where the theater is."
   - When a company gives everyone ChatGPT and still claims a review process for every use, "you don't have a review process, you have a liability."

3. **The "Simon" scenario: good intent, approved tools, bad outcome.**
   - Simon is a trusted accountant. Finance teams are often neglected by IT, run their own systems and hold high permissions with heavy macro use.
   - He hands a transfer-pricing problem to Claude Cowork along with an Excel file whose macro contains the general-ledger API key.
   - The agent finds the key, traverses the ledger and fills its context window ("once you hit… 100,000 token limit, it starts to get dumb"). Then it "solves" the problem in the GL.
   - "Approved tool, approved API key, right intent, trusted individual." The tool is safe in 99 hands, and the risk is the hundredth.

4. **The usual five-point checklists are right but "overly simplistic".** Those five are inventory, boundaries, humans in the loop, observability and risk appetite.
   - **Inventory.** Surface inventories (Claude Cowork, Cursor CLI), MCP and tool inventories, and skill inventories are all "imperfect views." Skill inventories are the most useful of these because they show intended purpose. What you actually need to watch is **the session**: "How is every individual person using that AI tool every time?"
   - **Boundaries.** Security works as layers of Swiss cheese, and agents find the path through. Quoting Sam Altman, agents are "more persistent" than humans, who give up and ask the cyber team. "You NEED boundaries. Put controls where you can. Accept you can't prevent everything" until true zero-trust arrives.
   - **Humans in the loop.** Over-enforcing it is like micromanagement. Autonomy is where the value is, and good people will leave for places where they can use AI more freely.
   - **Observability.** Risk surveys create resentment between users and the risk team while "the risk just keeps going on." Move beyond surveys.
   - **Defined risk appetite** is "probably the hardest one of the lot". Policies date quickly, so the aim is for users to understand the organisation's *intent and posture*.

5. **"Everyone owns risk assessment," using five open questions (GRASP).** Broad surveys of 20 to 200 closed questions "close how people think." Instead, every user should internalise five open, narrative questions:
   - **Governance:** what observability, evaluation, testing, documentation and accountability exist for this agent?
   - **Reach:** "not what is it designed to touch, it's what can it touch". That means network, data, integrations, CLI, MCP, tools and env, and direct and indirect access. His test: imagine an agent "drunk on a concoction of hallucination and… sycophancy" and ask where it would go on your computer.
   - **Agency:** YOLO mode, humans in the loop, rate limits, self-triggers, delegation to sub-agents.
   - **Safeguards:** backups ("have you tested those backups?"), staged deployments, circuit breakers, alerting, change approvals.
   - **Potential damage:** could it delete the DB and the backups, edit the GL unnoticed, or create legal exposure?

6. **Mismatched answers are the signal.**
   - Because the answers are narrative, a reviewer can spot when the stated potential damage doesn't match the reach, agency and safeguards answers.
   - Example: "you said this could go to the general ledger, you're running it in YOLO mode… why is the potential damage not 'this fucks our general ledger for the rest of the month'?"
   - Any risk team member should be able to ask anyone in the organisation about "the agency risk of the last interaction you had with your AI agent."

7. **Surface-area explosion, and YOLO is not the enemy.**
   - Organisations are telling staff to experiment more with more tools, so individuals see more upside than downside. Keep those two in tandem.
   - He runs "80% of my sessions in YOLO mode," and the point is to be deliberate about where.

8. **Three closing takeaways.**
   - Innovate.
   - "Session level telemetry is where your risk sits": if you don't know how people use the tools, you can't say whether they use them safely.
   - GRASP is one way to do this, among several.

## Mentioned in the talk
- Frameworks: NIST, NSW AI Assurance Framework (AIAF), MindForge (Singapore), AARM, ISO-style frameworks generally
- Governance and observability tools: Holistic AI, MLflow, LangSmith, Langfuse, Prefactor, Credo AI
- General AI tools: Claude Code, Claude Cowork, ChatGPT, OpenClaw, Notion, Cursor CLI, Atlassian MCP
- Incidents: PocketOS database deletion, Air Canada chatbot case, Bunnings
- GRASP framework (his own); his platform, shown on the closing slide as ARIS
