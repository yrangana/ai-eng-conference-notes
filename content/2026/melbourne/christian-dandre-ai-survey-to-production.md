---
title: "From AI Survey to Production: What the Readiness Gap Actually Looks Like"
speakers: "Dr Christian Dandre (Founder and Principal Consultant, The Objective Company)"
day: 2
date: 2026-06-04
time: "15:00"
duration: 25
room: "Leadership"
summary: "For SMEs the AI readiness gap starts with leadership, and the fix is surveying staff first, finding an internal owner and shipping within the infrastructure you already have."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/dr-christian-dandre.php"
slides: "/2026/melbourne/slides/christian-dandre-ai-survey-to-production/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Dr Christian Dandre", "linkedin": ""}]
---
## Summary
A furniture company's staff survey showed leaders overestimated governance and underestimated talent, and the most popular idea was not the most deployable. On site, four of six use cases were blocked, so Christian shipped a manual generator in five days that uses no LLM calls at all. Daily use spread without mandates or training, driven by a sales-support manager who became its product owner.

## Key takeaways

1. **The frontier is now human factors and SMEs.** The gap that matters now is in organisations without AI teams, the SMEs.
   - Prosci (1,100+ change professionals, 2025) found that 63% of AI implementation challenges come from human factors, not technology. User proficiency accounts for 38% of AI failures.
   - MIT Project NANDA: only about 5% of deployments reach meaningful production outcomes. He noted the report's bias but said others back it up.
   - S&P Global: 46% of proofs of concept scrapped.
   - His slide argues that enterprise AI "is largely written".

2. **The case study runs from a CEO workshop to production.** It began in August 2025 with a three-hour workshop for a private group of about ten CEOs, from companies with turnover between about $10M and $1B, who were worried about being left behind. A 10-question pre-workshop survey showed:
   - **Goals:** similar ambitions, with customer experience rated 4.9/5 and market capture 4.6/5.
   - **Current AI use:** 70% used only basic tools such as ChatGPT and Copilot, mostly individually.
   - **Readiness:** wildly different levels of AI understanding, infrastructure readiness and data maturity. One CEO rated his company's data strategy "comprehensive"; an on-site visit showed otherwise.
   - **Expectations:** 40% wanted the workshop to identify specific AI opportunities, which can't be done in three hours. What he could give them was tools and a process.
   - His slide: "The readiness gap doesn't begin at the frontline. It begins in the room where strategy is made."

3. **Survey the workforce, because leaders mis-calibrate.** The outlier was Anthony Collins, MD of Stylecraft, which does office fit-outs and high-end furniture.
   - Collins had already surveyed about 50 employees across five departments on their AI proficiency, how AI could help their own work, and how it could help the organisation.
   - Mapping the answers onto Cisco's six-pillar readiness framework (strategy, infrastructure, data, governance, talent, culture) showed two big gaps.
   - Leadership overestimated governance by 1.0 point, since there was no AI governance, only data governance.
   - Leadership underestimated talent by 1.0, rating it 2.6 when employees came back at about 4 out of 5.
   - One-size-fits-all literacy training is risky: advanced users switch off and beginners "feel embarrassed and left behind" and disengage.

4. **The workforce surfaced about 70 ideas and two kinds of thinking.**
   - Tactical thinkers wanted point solutions for their day-to-day work.
   - Strategic thinkers described end-to-end, agentic solutions, sometimes without the vocabulary (for example, "agents that could integrate our tools, Outlook to NAV").
   - The most popular idea was AI image rendering of furniture.
   - The most valuable was automating care and maintenance (C&M) manuals, which 7 respondents (14% of the workforce) named unprompted.
   - A large fit-out, such as Apple's Jakarta store, can involve 60 products, each needing its own technical data sheet.

5. **Score use cases with Microsoft's BXT framework plus a G for governance.** BXT covers Business value, eXperience complexity and Technology alignment. He added Governance risk, which "the original Microsoft BXT framework doesn't account for. In an SME context, it should."
   - The six shortlisted use cases ranked C&M manual automation first (8.05), just ahead of an internal ChatGPT that would join Outlook, Teams and the ERP (7.96). The governance score decided between them.
   - Visual rendering, the most popular survey idea, scored last. "Most popular ≠ most deployable."
   - The scores were "a structured hypothesis. Not a deployment plan". They were built on assumptions about infrastructure before anyone had been on site.

6. **On site, ambition met reality.** Two weeks on site revealed a lot:
   - There was no in-house IT. Managed service providers handled the ERP (Microsoft Dynamics NAV, with a move to Business Central pending) and SharePoint/M365.
   - The planned SharePoint button and Azure Functions deployment were blocked by an MSP "dependency chain 3 layers deep" and extra fees.
   - Four of the six use cases were "architecturally blocked".
   - He built the C&M generator in five days: a Python app with a LangChain workflow on a read-only NAV API, built with help from Claude Code.
   - It deliberately makes no LLM calls, because it only reads specific fields and he didn't want "a token consuming monster."
   - It automates about 80% of the work (the gap is unpopulated ERP fields) and produces a .pptx that a person reviews and exports to PDF. Days or weeks of work became seconds.
   - It was deployed as a local executable you double-click on the C: drive. The MD was disappointed with that, until he saw it run: "This is the best thing I've ever seen."

7. **Production use, not the roadmap, drove expansion.** Rollout began in Sydney in September 2025. Three enhancement rounds followed:
   - **November 2025:** relabelled output fields.
   - **February 2026:** support for archived sales orders, so the team could produce documents for past clients who had never received them.
   - **April 2026:** support for sales quotes, moving the tool upstream into tendering.
   - All three came from a senior sales-support manager, Cornelia, who became the product owner even though the survey hadn't flagged her as a champion.
   - The tool is now used daily across Sydney, Melbourne and several showrooms, with "no IT mandate… no formal training… no change management."
   - His slide: "When software this inconvenient gets adopted this consistently, that is not a usability story. That is a value story."

8. **Seven success factors from the research were all met.** He drew them from McKinsey, BCG, MIT, KPMG/Gartner and Deloitte:
   - Executive ownership, proved when the MD shipped a deployment he didn't like.
   - A narrow, well-defined use case.
   - Business impact over novelty.
   - An internal product owner.
   - Low governance risk: a read-only API with a human review of every document.
   - Real users and real data from day one.
   - Involving the workforce first. The MD "values his people… he's on the floor with them every day."
   - One factor was hit and recovered: the SharePoint deployment plan failed and the fallback shipped.

9. **Three takeaways.**
   - Ask employees before executives (the survey is "the calibration instrument").
   - Find your product owner (on site, not in a survey).
   - Ship something within the infrastructure you have instead of waiting for a migration.
   - A month later the MD texted: "I have another project for you."
   - His close: "That message is not a product success story, it's a trust story. And trust is the infrastructure that everything else runs on."

## Mentioned in the talk
- Prosci (2025)
- MIT Project NANDA (2025)
- S&P Global
- McKinsey (including *Superagency* 2025)
- BCG 10-20-70
- KPMG and Gartner
- Deloitte 2026
- APRA's AI-governance letter to finance-industry participants
- Cisco AI readiness (six pillars)
- Microsoft BXT framework, extended with governance (BXT+G)
- Microsoft 365/Azure, SharePoint, Azure Functions, OneDrive, Outlook, Teams, Google Workspace, ChatGPT, Copilot
- Microsoft Dynamics NAV and Business Central
- Python, LangChain, Claude Code
- MCP (mentioned in Q&A)

## Q&A
- Moderator Andrew Murphy pointed out that the "AI" build used no AI. Dandre said Claude Code sped up development. He had "secretly" wanted to build an agentic, MCP-based solution, but "honestly, I couldn't see the value in the AI LLM calls", and the customer was happy.
