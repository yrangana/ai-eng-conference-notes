---
title: "Regulatory AI: Building Intelligent Compliance into Financial Operating Systems"
speakers: "Theo Adis (AI Systems Architect | Financial Operating Systems, Accelerate Funding Group)"
day: 1
date: 2026-06-03
time: "15:30"
duration: 25
room: "Leadership"
summary: "In regulated finance, AI is only useful if the workflow captures sources, decisions and human review as it runs, rather than bolting compliance on afterwards."
topics: ["structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/theo-adis.php"
slides: "/2026/melbourne/slides/theo-adis-regulatory-ai-evidence-by-design/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Theo Adis", "linkedin": ""}]
---
## Summary
Theo Adis frames regulatory AI as operating-system design: lineage, decision records, review and audit run beneath every step. Regulations are ingested into a versioned knowledge layer through a staging gate, with each rule linked to its source. His funding workflow uses this to compare options across 2,000+ private funders and to stress-test clients against announced rule changes.

## Key takeaways

1. **Context: private credit is growing and regulation is coming.** Adis has about 30 years in IT and architecture, roughly 20 of them in finance (Australia, US, Europe, and China at "one of the biggest IBM shops in the world").
   - He built a banking-as-a-service platform for neobanks and mutuals, then became a licensed broker specialising in private (unregulated) funding.
   - He said "less than 60% of loans are through banks" now.
   - His bet is that non-bank funding "is going to be highly regulated", with APRA already moving on non-bank funders.
   - So his advice is: "Don't wait till the end of your solution to build in governance… Build it in from the beginning."

2. **"Speed is easy. Proving control is hard."** AI delivers faster analysis, drafting, classification and recommendation. Regulators still expect evidence, accountability, source lineage, human review and the ability to defend every decision afterwards.
   - Most programs break because "compliance is bolted on after the workflow runs."
   - The executive test: *can the organisation move faster while still proving control?*

3. **Regulatory AI is operating-system design, not compliance automation.** It overlaps three ideas people usually conflate:
   - *AI for compliance*: search policy, summarise obligations, draft reports.
   - *AI governance*: how an organisation governs its own AI use.
   - *RegTech*.
   - Regulatory AI is broader, combining AI, workflow design, policy rules, data lineage, human review and assurance.
   - Key idea: it "turns compliance from an after-the-fact burden into a live operating capability."

4. **Bolt-on vs evidence-by-design.**
   - With bolt-on compliance, evidence is gathered after the event, decisions can't be reconstructed, lineage is pieced together by hand, and "AI speed makes the gap wider."
   - With evidence-by-design, source, decision and review are captured as the work happens, lineage and versioning are automatic, and audit and regulator reporting become "a by-product of the workflow."
   - The operating model puts the AI *inside* the control environment. A spine of source lineage, decision records, human review, audit trail and monitoring runs beneath every stage.

5. **A regulatory knowledge layer with trusted ingestion.** Regulations, funder rules and product criteria are ingested from authorised PDFs and websites.
   - They are turned into versioned, mapped knowledge (obligation extraction, knowledge-graph links, effective dates), and every derived rule links back to its source.
   - New material goes through a **staging/QA gate** before it reaches production, built with specialist partner COCO.
   - "The deeper risk isn't missing an update. It's injecting bad knowledge into the operating database."
   - The failure-mode-to-control mapping on the slide:
     - hallucination → citations and human challenge
     - bad-knowledge injection → staging gate and quarantine
     - drift → versioning and impact analysis
     - automation bias → human review and escalation rights
     - vendor opacity → audit rights
   - An agent-assisted RegTech layer logs runs, rates quality and raises exception reports.

6. **The applied example: an 8-step funding workflow.** The steps are client discovery, financial truth, scenario analysis, funder universe, compare 3+ options (the law requires three scenarios), negotiate terms, lifecycle modelling and an evidenced recommendation. All of it is captured in the CRM/funder portal.
   - He matches against more than 2,000 private funders, where a typical broker has about 80 banks and 5 to 6 private funders.
   - An LLM chat or avatar handles the discovery conversation ("it usually takes me about three meetings… to understand what their real position is").
   - API-driven credit and asset checks follow, and his own ML forecasts a client's earnings, debts and credit month by month for the next 12 months.
   - Ethics is built in: "I'll be successful when the client is successful." He contrasted this with businesses "trapped" in daily-repayment payday loans.

7. **Anticipatory compliance.** The knowledge base also holds announced and forecast changes, so clients and products can be stress-tested against the future.
   - His example was announced limits on negative gearing, modelled as impact scenarios.
   - Users are routed to professional review ("scenario intelligence, not tax, legal or financial advice").

8. **A maturity model and five takeaways.** The model runs Experimental → Managed → Structured → Embedded → Adaptive, and "most people are at level one or two." His takeaways:
   - Regulatory AI is OS design.
   - High-value AI needs controlled context and a strong governance boundary.
   - Compliance must be evidence-by-design.
   - Finteon / ORBIS → AFG is the practitioner proof.
   - "Mature AI isn't measured by how much is automated, but by knowing where human judgement must remain."

## Q&A
- **How finance clients receive AI (AJ Fisher):** He said large banks (naming NAB and ANZ) recently cut about 3,500 IT staff expecting AI efficiencies, which he expects to backfire because "you've just got rid of all your knowledge"; they'll end up rehiring the same people or consultants.
- When pitching, he doesn't lead with AI. He presents the product as deterministic: more automated, fewer forms, easier for funders to upload their own information. "If I start talking about AI… they're gonna turn off."

## Mentioned in the talk
- Accelerate Funding Group (AFG), Finteon / ORBIS (his earlier banking platform), COCO (regulatory-ingestion partner)
- APRA, ASIC (regulators); negative-gearing / CGT changes as the scenario example
- ChatGPT (used for the discovery-conversation style), Claude
- A written paper he offered to share
