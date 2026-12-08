---
title: "After the Agents Write the Code: A Field Report From 100 Million Code Reviews"
speakers: "Zac Law (CodeRabbit)"
day: 1
date: 2026-12-07
time: "16:50"
duration: 18
room: "Industry"
summary: "Cheap code removed four things that used to come free from expensive code: knowing the author, someone reading every change, deciding what to build first, and slow-moving code. Each is now a bottleneck: review, understanding, prioritization, security."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/zac-law/"
slides: "/2026/sydney/slides/day1-1650-zac-law-100-million-code-revie.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Zac Law", "linkedin": ""}]
---
## Summary
Cheap code removed four things that used to come free from expensive code: knowing the author, someone reading every change, deciding what to build first, and slow-moving code. Each is now a bottleneck: **review, understanding, prioritization, security**. His closing line: "the hard part of software has been going through and writing it. Now the hard part is trusting it", and trust has to be built into the system on purpose.

## Key takeaways
1. **Field data (CodeRabbit-sourced, 100M+ reviews):**
   - Agents work in loops: one agent in one repo gets 2+ reviews on most days and 6+ on some.
   - About 7 in 10 changes got at least one review comment on the first review, and the rate is about the same across the 5 coding agents compared (Claude, Codex and others). Switching agents doesn't remove the need to review.
   - 44% of organisations with over 200 people run 2+ coding agents. Each agent has its own copy of the rules, so there is no single standard.
   - Just **10% of PRs attract half of all review comments**, which is his argument for triage over reading everything.
2. **Understanding gap:** approving no longer means understanding. He cited about 400 lines as the point where a reviewer loses context, then described 20,000 and 40,000-line PRs. A reviewer is accountable for a change they didn't write and can't question the author.
3. **Security (vendor study):** CodeRabbit's 2025 study of 470 open-source PRs found up to **2.74x** the security issues in PRs with an AI co-author, with XSS the biggest gap. Also, an AI lab's 2026 report found a 27-year-old OS weakness, and one week in October had an AI library hijacked to ship a password stealer. His line: "a security gate goes out of date the moment you run it."
4. **Their own numbers (vendor, internal):**
   - Merged PRs went from about 350 a week in March to over 1,000 by late July (4 months), then more than 4,000 a week (2 months to the next 10x).
   - Claimed 20x shipping with no extra engineering headcount.
   - About 1 in 8 merged changes is 1,000+ lines.
   - Rollbacks fell from about 2% in March to just under 0.5%, which he calls "one simple measure of trust".
5. **Their pattern:**
   - An **adversarial review loop**: the author agent writes, an independent reviewer challenges, the author fixes, and it repeats until merge. This applies to every change, human or agent.
   - Changes a human reviews carry an author explanation of "what it's for" and "what it does", and the adversarial reviewer says what it actually does.
   - **Nearly 9 in 10 changes merged with no human review** in September. Humans only see the highest value and risk changes ("people's judgment is the scarcest thing we have").
6. **Security shifted left, then kept scanning:** the adversarial review hardens each change before merge, and a security scan re-runs after merge across the whole existing codebase, not just the diff. Since July they run the whole company "as code" (marketing, sales, design and so on), with the PR as the gate.
7. **Closing prescription:** "trust isn't given, it's earned", through independent assessment, grounded in your own organisational context, and verified by humans. Compare DevOps: it's a discipline you learn, not something you buy. The leader's job becomes building the system that clears the four bottlenecks.


## Mentioned in the talk
CodeRabbit; Claude and Codex (as coding agents); CodeRabbit's 2025 study of 470 open-source PRs; an unnamed AI lab's 2026 report on a 27-year-old OS weakness; DevOps (as an analogy).
