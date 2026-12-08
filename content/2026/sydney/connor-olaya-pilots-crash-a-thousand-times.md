---
title: "Pilots Crash a Thousand Times Before Takeoff. Has Your AI-Written Code?"
speakers: "Connor Olaya (Senior Forward Deployed Engineer, Antithesis)"
day: 1
date: 2026-12-07
time: "17:10"
duration: 18
room: "Industry"
summary: "Agents let us ship code faster than anyone can verify it. Pilots earn trust in flight simulators, which combine many flight plans, an instructor checking the rules, and injected malfunctions, plus freeze, rewind and replay."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/connor-olaya/"
slides: "/2026/sydney/slides/day1-1710-connor-olaya-pilots-crash-a-th.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Connor Olaya", "linkedin": ""}]
---
## Summary
Agents let us ship code faster than anyone can verify it. Pilots earn trust in flight simulators, which combine many flight plans, an instructor checking the rules, and injected malfunctions, plus freeze, rewind and replay. The software version is **deterministic simulation testing**: fuzzing + property-based testing + chaos testing, all running in a deterministic environment so every failure replays exactly.

## Key takeaways
1. **Simulator-to-software mapping** (his central analogy):
   - Multiple flight plans → **fuzzing** (generated inputs).
   - Instructor checking airspace rules and aircraft limits → **property-based testing**.
   - The instructor's "panel of pain" (engine fire, lightning, blackout) → **chaos testing**.
   - Freeze, rewind, replay → **deterministic simulation**. Without it, "there's no way to perfectly reproduce" a bug every time.
2. **Fuzzing alone only catches crashes and exceptions.** His diagrams showed paths that ended in property violations with no crash, meaning the system was "silently failing": wrong results "may as well be just as bad" as a crash. Banking example property: "money is never lost".
3. **Chaos faults on his slides:** container kill, CPU throttle, network partition, disk fault. Banking example: kill a node mid-transaction. Plain fuzzing assumes "a pristine network and hardware that never fails".
4. **The debugging demo (banking):** rewind to just before the node kill, check balances, turn faults off, move forward and the bug is gone. Rewind again, kill the node mid-transaction, and the money goes missing. Branches never disturb the original timeline, so destructive experiments are safe. You also get a terminal (ps, netstat, logs, new transfers) inside the frozen moment.
5. **Antithesis (vendor claims, not independently shown):**
   - It runs your existing containers (his slide: api, ledger db, deposits queue, transfer worker) inside a deterministic hypervisor. TigerBeetle and FoundationDB did this by designing for determinism from the start.
   - It runs many parallel copies ("universes") with different inputs and faults, then explores deeper from interesting states.
   - The **agentic loop**: a coding agent uses the Antithesis plugin to plan, build the workload (Hegel driver), add properties, launch via the Snouty CLI with a compute cap, triage live results and replay failures with the Multiverse Debugger, then fix and re-run. The slide's example prompt: "Test this PR, then triage and debug any failures."
6. **"Three things to try this week", all free:**
   - Write three things that must always be true, and ask your agent for property-based tests (Hegel, fast-check, proptest). Hegel is Antithesis's own framework, built on Hypothesis after hiring some of its people.
   - Pick a fuzzer and use your properties as the check, not just crashes (libFuzzer, AFL++, `go test -fuzz`, cargo-fuzz, Atheris).
   - Inject faults with Toxiproxy or Chaos Mesh (Kubernetes). He admits "my agent" implemented Toxiproxy for his personal project.


## Mentioned in the talk
Antithesis (plugin, Snouty CLI, Multiverse Debugger, Streaming Results), Hegel, Hypothesis, fast-check, proptest, libFuzzer, AFL++, `go test -fuzz`, cargo-fuzz, Atheris, Toxiproxy, Chaos Mesh, TigerBeetle, FoundationDB.
