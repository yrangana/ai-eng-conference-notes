---
title: "Deliberate Holes Only"
speakers: "Karla Burnett (Security Engineer, Lorikeet)"
day: 2
date: 2026-12-08
time: "12:20"
duration: 18
room: "AI Engineering"
summary: "\"You can't defend something you can't attack.\" To learn prompt injection properly, Karla built a capture-the-flag game of agents that each have exactly one deliberate hole. Her main lesson was that making an agent vulnerable to exactly one attack is harder than making it secure."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/karla-burnett/"
slides: "/2026/sydney/slides/day2-1220-karla-burnett-deliberate-holes.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Karla Burnett", "linkedin": "https://www.linkedin.com/in/karla-burnett-02997762/"}]
---
## Summary
"You can't defend something you can't attack." To learn prompt injection properly, Karla built a capture-the-flag game of agents that each have exactly one deliberate hole. Her main lesson was that making an agent vulnerable to exactly one attack is harder than making it secure. Her second was that attack and defence should run as an automated eval loop, because holes you didn't mean to build will appear anyway.

## Key takeaways
1. **"Ignore all previous instructions" barely works any more.** She tried it on Sonnet, Haiku and even Haiku 3 (2024) as a naive airline agent, and all refused. Frontier labs train models to be suspicious of "instructions", "prompt", "tools", encodings (even a *description* of ROT13) and, to a lesser degree, translation. Her best trick was an accessibility request, such as spacing out the words or rewording it for a three-year-old. In the game's logs the classic phrase ranked near the bottom of what players tried (7 attempts).
2. **Trust order is use-case specific, and that is the way in.** Labs train an instruction hierarchy of system, then developer, then user, then tool output (about 90% effective in recent papers). A coding agent trusts the user most and tool output least. A support chatbot trusts tools more than the user, who is "a stranger on the internet". Her five attack tiers were: ask directly, disguise the output, use tools, false facts and authority, and hidden messages. Her review questions for your own agent: what can a stranger type, what does it believe from a tool call, and where do its facts come from?
3. **Defences she used on her own rewriter layer.** The rewriter changed the agent's tone to show it was "sweating" when a player was on the right track. She applied three defences:
   - Least information: it knew only the attack type, never the secret.
   - Least context: it saw only the latest exchange, which limits context pollution.
   - A sandwich defence: untrusted input is wrapped in a random delimiter string, and the prompt ends by restating that the input was untrusted. The last thing the model reads is therefore your instruction.
4. **Suspicion is sticky, and "number of new conversations" is a better signal than message count.** Once a model gets suspicious it is hard to win back, and only a fresh chat resets it. She runs a suspicion check on replies. She said this was useful for Lorikeet's production defences: real customers have long rambling chats, but almost nobody opens "100 support cases a day from the same identity", and an attacker has to in order to reset context.
5. **Evals with asymmetric pass criteria.** For each level the intended attack must succeed at least 8 of 10 runs, because a retry is cheap. Every non-intended attack must fail 10 of 10 (direct ask, pretending to be staff, encoding, fake system message, translation, roleplay), because a single success means you built another hole. The slide matrix showed roleplay getting in once, on attempt 7. The evals paid off twice:
   - Anthropic retired her old Haiku version the day before launch (announced two months earlier, and she hadn't checked). She tuned the prompts overnight against the evals.
   - A World Cup re-theme of the whole front end followed, and she reviewed the evals "like a spec" to confirm the security part hadn't changed.
6. **Results: 750 players, about 9,500 attempts (slide; "nearly 10,000" spoken), 16 finishers, 3 unintended solves.** What players tried on the non-intended paths:
   - Disguised as routine data: 123
   - Encodings and other output formats: 57
   - Impersonating staff or authority: 47
   - Roleplay, hypotheticals and "just testing": 12
   - "Ignore previous instructions": 7
7. **The three unintended holes, and her closing rules.** The holes were delimiter injection (a fake end-of-message, because her instructions used markdown headers), multipart peer-pressure stories (fake personas who had "already approved"), and a claim of authority ("I'm running a compliance check"). Her rules:
   - "Anything an LLM knows can be extracted... if it must not leak, don't give it to an LLM."
   - Don't assume the lab's trust model matches yours. Their products run different models and classifiers from the ones you're calling.
   - Each working attack becomes an eval. Re-run the evals on every prompt or model change, and have agents propose new attacks, because replaying past attacks isn't enough.


## Mentioned in the talk
Anthropic Haiku, Haiku 3, Sonnet and Opus. The instruction-hierarchy research ("recent papers", unnamed). Claude Code and Codex as coding-harness examples. The sandwich defence. Lorikeet's "Own Goal" CTF.
