---
title: "Your engineers aren't afraid of AI. They're afraid of becoming junior again."
speakers: "Andy Kelk (Fractional CTO, Self Employed)"
day: 2
date: 2026-06-04
time: "13:00"
duration: 25
room: "Leadership"
summary: "Engineers resisting AI often fear losing their expertise and identity, not the tools, and leaders should listen to that fear and keep quality as the floor."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/andy-kelk.php"
slides: "/2026/melbourne/slides/andy-kelk-afraid-of-becoming-junior/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Andy Kelk", "linkedin": ""}]
---
## Summary
Andy Kelk compares today to the pocket calculator debate. He points to cognitive debt living in teams, and to review standards drifting as code output outpaces review capacity. Study results cut both ways, with some gains coming from evenings and weekends. He asks leaders to name the fear, protect peer learning and experimentation, and treat automated quality checks as what lets teams go faster.

## Key takeaways
1. **We have been here before, with the calculator.** He opens with familiar fears: people "won't learn the fundamentals", and "we're producing a generation that won't know how to think for themselves".
   - These were maths teachers in 1976, talking about the pocket calculator, and some schools banned it.
   - A decade of research found the results "a lot more nuanced": conceptual understanding and problem-solving went up, and computational skills dipped only slightly.
   - The curriculum changed, and by the mid-1980s Connecticut required calculators in maths exams.
2. **The diagnosis: the fear is about losing identity.** Leaders are squeezed between pressure from above ("move faster… board wants results") and, from below, slow adoption, worries about "AI slop" and "who reviews it?"
   - His hypothesis: "they're not actually afraid of AI. What they're afraid of is becoming junior again."
   - That means asking questions they can't answer and shipping code they don't understand.
   - The most telling objection he heard was "I don't actually know what I'm supposed to be good at anymore", which is "a very different kind of resistance" from disliking change.
3. **Cognitive debt lives in the team.** Margaret-Anne Storey (University of Victoria, Feb 2026) separates technical debt, which "lives in the code", from cognitive debt, which "lives in the team".
   - The theory of the system is spread across people, tests, documentation, conversations and tooling.
   - "The software may be 'working', but the theory of the system becomes harder to access and keep track of."
   - Once it drifts out of people's heads, or those people leave, it is very hard and sometimes impossible to get back.
4. **The bottleneck moves to review, and review standards quietly drift.** Code generation has sped up while review capacity is the same as before: "The bottleneck doesn't disappear. It moves." Either the review queue jams, or reviews become rubber stamps.
   - Diane Vaughan's "normalization of deviance" (*The Challenger Launch Decision*) describes the pattern. You skim agent output, nothing breaks, and you look a little less carefully next time, "until something does go wrong… This is not a failing of the engineers… This is the standard itself drifting."
   - The signals are corrupted too. Per Simon Willison, "100 commits, good readme, comprehensive tests" used to mean care and attention. Now it can mean "30 minutes with Claude."
   - In his words, "the whole lifecycle was calibrated for a production rate that no longer exists."
5. **The data says both things are true, so read it with caution.** The studies are at most 18 months old, often self-reported and self-selected, and "the error bars are huge."
   - **Multitudes, on what engineers worry about:** a less-maintainable codebase (65%), reduced problem-solving ability (60%) and reduced codebase understanding (58%). That is cognitive debt by another name.
   - **Multitudes, on output:** PRs merged rose 27%, but out-of-hours commits rose almost 20%. "The productivity gains… are coming from your engineers' evenings and weekends."
   - **Quality as a leading indicator:** teams that set it steered AI towards smaller PRs. One example saw PRs up 161% while PR size fell 8%, so review quality held.
   - **Gains:** juniors gain more, 72% are satisfied with AI tools (ZoomInfo), and 21% more tasks get done.
   - **Costs:** senior productivity drops 19% because of review load (Tilburg), stability falls as adoption rises (DORA), bugs per developer rise 54% (Faros), and retention of new skills is 17% worse (Anthropic).
6. **The job shifts from "hands on the keyboard" to "hands on the wheel".** Writing code "was never the hard bit." He gives other examples:
   - **Chess:** after losing to IBM's Deep Blue, Kasparov developed "advanced" (centaur) chess. Freestyle chess was won by neither the best players nor the strongest computers, but by the team with the best process for combining them.
   - **Medicine:** University of Mannheim research found doctors' objections to AI diagnosis tools were mostly about professional identity.
   - **Mathematics:** the Leiden Declaration on AI and Mathematics (June 2026) says "mathematics is, and should always remain, a profoundly human endeavour."
   - **Faith:** Pope Leo XIV's first encyclical warns against AI weakening "personal creativity and judgment."
   - Self-driving cars are great if you just want to get from A to B, and terrible if you love driving. Many engineers love the act of coding.
   - So: "Stop treating this like a tool rollout. It is a fundamental change to what expertise means in your organisation."
7. **Three things leaders should do.**
   - **Name the fear properly.** "Your most cautious engineers are your early warning system."
   - **Protect the learning conditions.** Atlassian found younger tech workers are 38% more likely to hide their AI use from their team, so experimentation stays private. Multitudes found peer-to-peer learning was the most effective adoption lever after tool access.
   - Model the behaviour: share what worked and what "fell apart". Choose experimentation over mandates, and always include a "tell us what you found" playback.
   - **Make quality the floor.** Linting, automated tests, SAST and DAST "are not slowing you down… They're what helps you speed up."
8. **Closing.** "Some of your engineers should be a little scared. The question is whether you're listening to what that fear is telling you."
   - The calculator didn't make mathematicians obsolete, and the spreadsheet didn't make accountants obsolete.
   - "It changed what mathematical skill meant."

## Mentioned in the talk
- Margaret-Anne Storey, "What I'm Hearing About Cognitive Debt" (2026)
- Diane Vaughan, *The Challenger Launch Decision* (1996)
- Simon Willison (2026)
- Multitudes AI Impact Survey and whitepaper (Peate; Peate & Katial, 2025 to 2026)
- Atlassian (hidden AI use), Tilburg 2025, DORA 2026, Faros AI 2026, ZoomInfo 2025, Anthropic 2026 skills study
- University of Mannheim (doctors and AI diagnosis)
- Leiden Declaration on AI and Mathematics (International Mathematical Union, June 2026)
- Pope Leo XIV encyclical *Magnifica Humanitas*
- Kasparov's advanced, centaur and freestyle chess
- GitHub (every change is reviewed), Django, Claude, GitHub Copilot

## Q&A
- AJ Fisher asked how much time peer-to-peer learning needs. Andy prefers building learning into daily work over setting aside "Friday afternoons".
  - One way is **mob programming with AI**: a small team (product, UX and a couple of engineers) mobbing with a coding agent in one room, "learning… but you're also creating."
  - About a quarter of the room had tried it.
- Uptake splits by team. Where the whole team is all in, people feed off each other. A lone enthusiast in a sceptical team has a much harder time, so "a lot of it comes also down to the team conditions."
