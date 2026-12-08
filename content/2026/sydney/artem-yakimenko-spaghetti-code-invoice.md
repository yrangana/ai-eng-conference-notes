---
title: "Your spaghetti code has an invoice now: what complexity does to coding agents"
speakers: "Artem Yakimenko (Sr. Engineering Director, Engineering Platforms, Culture Amp)"
day: 1
date: 2026-12-07
time: "15:30"
duration: 18
room: "Software Engineering"
summary: "He started with a hunch that tangled code (cyclomatic complexity, CCN) costs agents more tokens, then ran 30,000+ agent runs and 150+ experiments to price it. Branching alone didn't move the bill."
topics: ["routing", "code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/artem-yakimenko/"
slides: "/2026/sydney/slides/day1-1530-artem-yakimenko-spaghetti-code.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Artem Yakimenko", "linkedin": "https://www.linkedin.com/in/temikus"}]
---
## Summary
He started with a hunch that tangled code (cyclomatic complexity, CCN) costs agents more tokens, then ran 30,000+ agent runs and 150+ experiments to price it. Branching alone didn't move the bill. What does cost money is **what the agent has to read or work through** (big files, dead code in edited files, vague errors, lint noise), and **your agent setup** can cost more than the spaghetti does.

## Key takeaways
1. **The hunch only half held.** The April test (one 139-branch component vs split, 14 vs 15 runs) showed $2.47 vs $2.01 (+23%). But the split also changed file layout (4 vs 2.3 files touched) and the ranges overlapped. In the controlled harness, branching alone gave about 1.0x (Claude 1.04x, Nemotron 1.01x). Single runs swing 30-55%, so he locks the hypothesis first, then repeats dozens of times. His advice: ask any benchmark how many runs, and whether the figure is a mean or the best one.
2. **Mental model: tokens ≈ turns × what each turn carries.** Every request resends the prompt, tools and everything read so far. Claude Code's first request was 17.6k tokens, 11k of it tools. Caching discounts resends, so in dollars extra turns hurt less than extra bytes.
3. **The invoice for Claude Code (cached $, vs without the item):**
   - Dead code in the edited file: 1.53x (25 KB of helpers).
   - 5.6x bigger file (9 → 52 KB, same behaviour): 1.38x dollars, 1.5-2.0x tokens. Agents started counting lines and taking more turns at around 1,700 lines.
   - Vague error message: 1.33x.
   - 142 pre-existing lint warnings: 1.29x.
   - A test your change breaks: 1.23x.
   - Stale function copy: 1.12x, plus silent bugs in about 10% of Claude runs.
   - Dead code in an unimported module: 1.02x. A rule copied 22 times: 1.01x, because Claude scripted all 22 edits. Models that edit by hand paid 1.7-1.9x.
4. **Setup beats spaghetti (short 9-10 request tasks):**
   - 200 idle MCP tools: **2.48x** in Claude Code (eager load), 2.20x in opencode (no deferral), but only **1.12x with ToolSearch** (deferred loading).
   - Separate plan mode then execute: 2.25x.
   - Forced early compaction (about 2 per run): 2.09x.
   - Explore subagent for a quick lookup: 1.70x.
   - Takeaway: don't slice small tasks across agents, and switch off MCP servers you don't use.
5. **Prompt lines (cost per run vs no line, Claude Code / opencode / pi):**
   - "Think hard" and "Write out your plan" cost 1.3-2.0x with no better output.
   - "Make no mistakes" cost 1.21x in Claude Code and caused failures (22/30 passed).
   - Vague advice ("be economical") is inconsistent: 0.79x / 0.96x / 1.30x.
   - A **concrete habit** ("grep and line ranges, never whole files") saved 20-29% everywhere (0.80 / 0.75 / 0.71x).
6. **Cheaper reads mean thinner tests, and the fix is one sentence.** With the grep rule, models wrote 15-25% fewer tests and caught about 25% fewer planted bugs. Adding "Include a test that checks the new rule everywhere it applies" took coverage of all 22 places from 3/153 to **152/153** runs, even under a 7-tool-call cap (132/135), for a few cents a run.
7. **Cheap wins and the refactor case:**
   - A pasted stack trace is the baseline (1.0x). Compared with it, a failing test cost 1.9x, a symptom with no location 2.0x and a vague complaint **3.1x** (9.6x in pi). All fixed the bug; the extra spend was tokens.
   - Batching 3 related changes in one prompt: $0.20 vs $0.36 across three sessions (-45%) in Claude Code.
   - Agents never refactor unasked (500+ runs, zero did). Asked, Claude Code refactored in 20/20 runs for about $0.28 and cut the package about 69%. Per-change cost fell from $0.135 to $0.086, so it **breaks even in about 5.7 changes** (4.9-6.7).
   - Pricing formula: debt bill = markup × your AI spend on that code (+38% for bloat, +53% for dead code in the edited file), plus the silent bugs.
8. **Caveats he gave:** the repos are synthetic and mostly one task family. Harness matters (opencode's edit tool failed about half of hand edits vs once or twice in Claude Code). Label dead code only if it really is dead: a "deprecated" marker on a live function made models fork it and leave a stale copy.


## Mentioned in the talk
Claude Code (2.1.312), opencode, pi, Nemotron, Qwen "flash", Amazon Bedrock, ToolSearch (MCP tool deferral), CLAUDE.md, tokentax.fyi, tokendiff.dev; cyclomatic complexity (CCN).
