---
title: "Extracting Tacit Knowledge for Production Agents"
speakers: "Khali Kalpa-Young (Founder, Alchymie)"
day: 2
date: 2026-12-08
time: "12:20"
duration: 18
room: "Research"
summary: "Alchymie builds and hosts agents for small and medium businesses. Khali's agents kept making \"stupid mistakes\" because owners hold implicit knowledge that nobody wrote down."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/khali-kalpa-young/"
slides: "/2026/sydney/slides/khali-kalpa-young-extracting-tacit-knowledge/"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Khali Kalpa-Young", "linkedin": "https://www.linkedin.com/in/khaliyoung/"}]
---
## Summary
Alchymie builds and hosts agents for small and medium businesses. Khali's agents kept making "stupid mistakes" because owners hold implicit knowledge that nobody wrote down. His answer is a loop: capture every human correction, classify it, route it to the right harness lever, and prove with evals that the change helped. He argues the same loop can climb from task to process to business to purpose, and that this is where the value and the alignment question sit.

## Key takeaways
1. **Classify corrections before fixing them.** He swept 1,122 jobs and found 151 corrections (from people's reactions, swept daily, and from ops agents reviewing the work):
   - **63% obvious**: a careful professional would already have done it (e.g. checking the date on a calendar invite).
   - **9% told before**: the agent had already been told once.
   - **28% genuinely new**: the business's own facts, taste and judgement, roughly a third each. "Facts can go into memory. Taste and judgement have to be developed with people."
2. **Five harness levers, from fastest to most reliable:** instructions (principles), skills/checklists (how-to for this kind of job), client memory (the business's own facts), tools and "senses", and code checks. His strongest lever: "let it see reality", for example reading the invite as attendees see it. Long rule-by-rule instructions stop being followed and don't generalise, so he writes behavioural principles ("check it where it will be used") plus examples.
3. **Worked example, a Zoom course invite that carried a Teams link twice.** Memory ("courses run on Zoom") was noted on 17 Sep and was "not enough alone", because the same miss came back. The instruction, checklist and tool changes followed (21 Nov to 6 Dec). The code check ("block invites while Teams is attached") was not built yet. Code checks run even if the agent forgets, but they are brittle, so he weighs them against the cost of the failure.
4. **Eval discipline.** Each obvious correction becomes a small made-up test job with a pass condition (22 so far). Every client agent runs with its real instructions and model and tools off, and an AI judge marks the answers. Run each test three times, and ship only if the target improves and nothing that passed 3 of 3 starts failing. What broke his trust:
   - One run lies (non-determinism).
   - Judges love polish (critics called a coaching agent demo-ready when the user had handed it the answer).
   - Words aren't actions (fake tools showed a rule that never fired).
5. **Learn the process from traces ("digital archaeology").** He reconstructs a provisional process from past campaigns, drafts and group chats, then asks the owner "is this right?" (the slide shows a dashed "not yet confirmed" box). Owners often don't understand their own digital processes. A separate coaching agent, Lucia, was trained live in a group chat by two coaches, and she rewrote her own instructions from their feedback. His point is that tacit knowledge only shows up when the agent tries to do the work.
6. **Climb the context layers.** Corrections teach the task, traces teach the process, and the business is next, then purpose ("wider context, more value"). A client-ops agent drafts "bets" (e.g. a baseline of 67 corporate deals, none closed), the owner decides, and the answers feed back into the harness. He floated risk/reward pricing (a percentage of the growth created) and closed on alignment: aligned AI means AI that can extract tacit knowledge about our values and purpose.


## Mentioned in the talk
Telegram groups (client, operator and agent in one chat), Docker sandboxes, per-client password vaults, a client-ops reviewer agent, Google Ads/analytics (client example), Zoom/Teams/Outlook invites; his own agent Lucia. No papers cited.
