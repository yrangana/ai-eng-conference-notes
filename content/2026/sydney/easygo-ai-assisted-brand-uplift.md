---
title: "An AI-Assisted Brand Uplift at Scale"
speakers: "Guilherme Epifanio (Software Engineer, Design System, Easygo) & Sam Annand (Tech Lead, Easygo)"
day: 1
date: 2026-12-07
time: "15:50"
duration: 18
room: "Industry"
summary: "Easygo's design systems team rebranded Stake (\"Neo Stake\") in about a month by giving the designer real codebase access, with safeguards, plus a live preview sandbox and an AI engineer. The prototype was then a PR that engineers productionised, not a throwaway HTML mock to re-implement."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/guilherme-epifanio/"
slides: "/2026/sydney/slides/day1-1550-easygo-ai-assisted-brand-uplif.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Guilherme Epifanio", "linkedin": "https://www.linkedin.com/in/guiepifanio/"}, {"name": "Sam Annand", "linkedin": "https://www.linkedin.com/in/samannand/"}]
---
## Summary
Easygo's design systems team rebranded Stake ("Neo Stake") in about a month by giving the designer real codebase access, with safeguards, plus a live preview sandbox and an AI engineer. The prototype was then a PR that engineers productionised, not a throwaway HTML mock to re-implement. The point is to remove the design/engineering handoff loop at a scale of 90+ PRs merged a day.

## Key takeaways
1. **Scope and scale:** 30 Stake Originals games re-coloured, a new nav (top bar, side nav, mobile footer), new radius and other foundations, 12 regulated markets, and parity with the old nav, all in 1 month. Stake runs 2M+ active players a month, 2B requests a day, and 90+ PRs merged a day. It began as a "dark mode" request once design tokens (spacing, radius, typography, colour) were in place. The remit was to enable theming beyond this one uplift.
2. **What the designer (Mel) got:**
   - The real repo, with safeguards.
   - An **EasyDev** sandbox (live preview of every change).
   - Shareable live preview links on **prod data**.
   - A personal AI engineer (Claude was said in the talk; Codex was also mentioned for the feedback phase).
   - The old loop was Figma, handoff, dev builds it, "not quite what I meant". The new flow was Figma (1–2 weeks), prototype in code (1–2 weeks), live preview, same-day CEO feedback. It took **2 weeks** from codebase access to a working nav shown to the CEO.
3. **"If it runs in EasyDev, it's feasible by definition."** Engineers still owned production. The checklist for turning the prototype into a production PR:
   - Up to date with main.
   - Behind a feature flag.
   - Strip anything that isn't prod.
   - Parity with the old nav.
   - Flag off means zero impact.
   - Analytics and accessibility added (the designer wasn't focused on these).
4. **Handling a moving main:** in 13 days the old nav changed 18 times. Triage: 10 not relevant, 3 no behaviour change, 2 already covered, 3 ported into Neo. They took CODEOWNERS on the old nav, so every change needs Design Systems sign-off until the flag goes. They also wrote rules for agents that touch the old nav, since a second nav now sits behind the flag.
5. **The handover became context:** prototype with a **decision log**, productionise, write it down (**AGENTS.md + playbook**), and the next prototype starts closer to prod. They logged friction points and automation candidates at every step. The feedback round reused the notes from the first loop, so it was faster.
6. **Staged rollout and feedback:** internal (1 week, found most bugs), then VIPs (1 week), then everyone, about two weeks to the full user base. Feedback came from live chat, X and VIP email, and was mostly positive and unprompted. A few players preferred the old look, so **theming is next**. Feedback QA went from "feedback, design decides, engineer changes, design QAs the QA" to "designer + AI fix in a batch, engineer makes it production-ready".
7. **AI used on the games:** for the 30 Originals, Sam let the AI decide which parts were "creative" and which were UI to tokenise. Safety came from screenshots and human review, and design said it "nailed it, apart from a few tweaks". Their stated takeaways were connect designers to the codebase, keep a decision log from day one, and validate by shipping.


## Mentioned in the talk
Claude, Codex, Figma, EasyDev (internal preview sandbox), feature flags, CODEOWNERS, AGENTS.md, design tokens.
