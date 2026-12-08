---
title: "AI Systems Engineering"
speakers: "Shawn \"swyx\" Wang (Latent Space / Smol AI)"
day: 1
date: 2026-12-07
time: "09:35"
duration: 18
room: "Keynote"
summary: "Teams now write far more AI code, but they don't ship much more of it. An NBER working paper (Demirer, Musolff & Yang, 35275) looked at more than 500k GitHub developers using coding agents and found commits +240%, projects +80%, but releases only +30%."
topics: ["evals", "routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/shawn-wang/"
slides: "/2026/sydney/slides/day1-0935-shawn-wang-ai-systems-engineer.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Shawn Wang", "linkedin": "https://www.linkedin.com/in/shawnswyxwang"}]
---
## Summary
Teams now write far more AI code, but they don't ship much more of it. An NBER working paper (Demirer, Musolff & Yang, 35275) looked at more than 500k GitHub developers using coding agents and found **commits +240%, projects +80%, but releases only +30%**. Every speaker blames a favourite bottleneck: taste, product sense, understanding, ambition or evals. swyx's answer is to treat it as **systems engineering** and find the real constraint.

## Key takeaways
1. **Amdahl's law sets the ceiling.** If coding is 50% of the work and agents make coding 10× faster, the whole job is only **1.82×** faster. Even instant coding caps out at 2×.
2. **The Four Bounds of AI Engineering**, a 2×2 grid:
   | | Agent | Environment |
   |---|---|---|
   | **Capability** | *Intelligence-bound*: can the best model do it with everything it needs? | *Context-bound*: does it have the information a competent person would use? (retrieval, access, knowledge graph) |
   | **Capacity** | *Efficiency-bound*: can you afford one successful run? | *Throughput-bound*: can you finish every job on time? |
   - Intelligence is "the least interesting bound" today.
   - Reliability is not a fifth bound; you can buy it. With 4 independent tries at 50% each, the chance of at least one success is 93.75%. That costs 4× and needs a reliable verifier to pick the winner.
   - A quick test for context-bound: paste the missing evidence in by hand and see if the agent then succeeds.
3. **Use Goldratt's five focusing steps** (*The Goal*): identify, exploit, subordinate, elevate, repeat. Also drum-buffer-rope, and queueing maths: wait times blow up as utilisation rises, which Uber, Airbnb and Coinbase are hitting now.
4. **Donella Meadows' 12 leverage points.** Know which leverage level you're working at. Tweaking prompts is a low level; changing the feedback loops or the rules is a high one.
5. **"Move the meter."** Dutch households used about 30% less electricity when the meter was somewhere visible. Show engineers and agents their own cost, logs and errors. Self-debugging agents and meta-harnesses that let agents edit their own code are a high-leverage step.
6. He calls this a field split: **AI systems engineer** (application layer) vs **ML systems engineer** (model layer).
