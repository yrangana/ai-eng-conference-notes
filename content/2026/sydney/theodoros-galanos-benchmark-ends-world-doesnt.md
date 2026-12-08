---
title: "The Benchmark Ends. The World Doesn't: Building Persistent Engineering Environments for Continual Learning"
speakers: "Theodoros Galanos (Forward Deployed Engineering APAC, Nomic AI)"
day: 2
date: 2026-12-08
time: "12:00"
duration: 18
room: "Research"
summary: "Stop collecting tasks and building benchmarks, which are a frozen view of a world. Build living, persistent worlds (a simulated project with its people, documents and clock) from which evals, training data, RL environments and products all come."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/theodoros-galanos/"
slides: "/2026/sydney/slides/theodoros-galanos-benchmark-ends-world-doesnt/"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Theodoros Galanos", "linkedin": "https://www.linkedin.com/in/theodorosgalanos/"}]
---
## Summary
Stop collecting tasks and building benchmarks, which are a **frozen view of a world**. Build **living, persistent worlds** (a simulated project with its people, documents and clock) from which evals, training data, RL environments and products all come. Memory and long-horizon scoring only matter in such worlds, and point-in-time evals hide the difference.

## Key takeaways
1. **Benchmarks saturate fast and don't track training progress.** Slide figures on 43 benchmarks, release to first milestone (beat the human baseline or come within 5 points of the ceiling): about 41 months before 2020, 36.9 for 2020–22, 16.6 in 2023, 21.8 in 2024 and about 12 for 2025–26. Two more signals: max effort gave **+0** over xhigh on Terminal-Bench 4.0 (Artificial Analysis, Sep 2026), and OpenAI's pretraining loss falls 4 to 10x faster with no matching benchmark jump. He argues this is missing complex tasks, not a wall or a need for new architectures.
2. **The world design.** Five layers: Learner (context, notes, weights; the treatment you vary), Conversation, Records, Evidence (drawings and their updates), and hidden **World truth** (what's actually wrong and when it hurts), which the agent never sees. It runs as an **event-driven simulation**, not a Minecraft-style one. Beats "wake" the agent, which acts and sleeps. Narratives can be forked, replayed, and branched "like Loki".
3. **Memory study (staircase pricing job).** The job ran 26 days with 3 planted problems: an outdated measurement, a short quote, and a **deadline promise made only in chat** that no document carries. Sonnet 5.5, 6 runs per arm, "early, small N". All three arms caught the document-borne problems 6/6. The promise separated them: **persistent session 6/6, notes file 5/6, fresh-per-day snapshot 0/6**. Leaving settled work alone: 6/6, 2/6, 0/6. Mean standing: +2.17, -0.08, -3.33. As he put it, neither agent made a mistake; they acted on what they had.
4. **Score the effect when it lands.** Credit the action, then score the effect later. One agent's month scored as episodes gave **+19**, but as one world **+7.5**. **65 to 78% of the penalty** landed after the episode that earned it. His case for long-horizon returns and delayed scoring (a discount factor) over episodic rewards. Every run is a replayable log you can fork from any day and train on.
5. **Models can't do nothing.** RL training says "do something or get penalised", so models fail at ignoring noise or waiting. Add that interaction to the environment and you can train it.
6. **The agent as author.** In the synthetic clinic world the agent drew the client's markups in CAD (door 103A, Procedure 105, Triage 107). Weeks later it overlaid revised air ducts and circled clashes, like CI passing and then someone else's merge breaking it. The 8-week run: **11/11 drawing tasks passed the checker on time, 12 of 14 planted problems caught, 2 missed**. It pushed back on an impossible client request.
7. **His checklist for any domain:** hidden truth as system state, the world's own clock, a long horizon, world dynamics that update themselves, a realistic cast (people who ask hard questions, promise things and err), goals that allow waiting, delayed or outcome-based scoring, and craft in designing the relationships. AI can help, but complex environments need human craft.


## Mentioned in the talk
Nomic's autonomous physical engineer, Revit, AutoCAD, Terminal-Bench 4.0, Artificial Analysis, Sonnet 5.5, Opus 5.5, Kaplan-Meier medians.
