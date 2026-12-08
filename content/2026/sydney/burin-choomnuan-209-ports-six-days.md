---
title: "209 ports in six days, in a language the model barely knew"
speakers: "Burin Choomnuan (Principal Engineer / Team Lead, NewsCorp Australia)"
day: 1
date: 2026-12-07
time: "16:30"
duration: 18
room: "Software Engineering"
summary: "A model that barely knows a language cannot rely on memory, so make the task smaller and let it ask the running program. Burin had an agent port raylib examples to jank (a Clojure dialect on LLVM, in development since 2014) and Jolt (Chez Scheme Clojure, first commit June 2026)."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/burin-choomnuan/"
slides: "/2026/sydney/slides/day1-1630-burin-choomnuan-209-ports-six-.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Burin Choomnuan", "linkedin": "https://linkedin.com/in/burinc"}]
---
## Summary
A model that barely knows a language cannot rely on memory, so make the task smaller and let it ask the running program. Burin had an agent port raylib examples to **jank** (a Clojure dialect on LLVM, in development since 2014) and **Jolt** (Chez Scheme Clojure, first commit June 2026). Three things made it work: one-line C bindings, a live REPL, and failures turned into written rules.

## Key takeaways
1. **The numbers:** 209 `.jank` examples in six working days (Jul 1–5 plus Jul 11), with commits per day of 14, 25, 57, 22, 16 and 60. The same ports also exist in other dialects: 213 in jank, 187 in Jolt, 113 in JVM Clojure, and the two games in babashka. He also mentioned iOS and Android ports. The code is open source at `github.com/burinc`.
2. **Why a Lisp:** the model "stays the same, each try gets smaller". Slide claim: on languages a model hasn't seen, first-try pass rates are **0 to 1%**. He cited MIT/Berkeley work on Lean (the model falls back to the Lean 3 it knows). "Code is data" means the agent can read and rewrite programs directly.
3. **Idea 1, make a C function one line.** Calling C from Rust needs generated bindings, a build script and a wrapper. Go needs a C compiler in every build. Java before 22 needs hand-written glue code. His line: "build files are where agents get stuck". The same C line `RLAPI float GetFrameTime(void);` becomes `(ffi/defcfn get-frame-time "GetFrameTime" [] :float)` in Jolt and `(cpp/GetFrameTime)` in jank, with no binding at all.
4. **Each port teaches the next.** The body of a port is identical Clojure in every dialect and only the C-calling line changes. A finished port is therefore the worked example for the next runtime.
5. **"Ask, don't remember":** the agent queries the program instead of recalling APIs. It reads `(:arglists (meta #'rl/draw-mesh-instanced!))`, runs `macroexpand-all` to see why a macro failed, and calls a function to see whether it actually runs.
6. **Idea 2, a live REPL (nREPL) inside the game process.** The agent sends one form and gets one value back, and the game loop never restarts. `step` and `draw-state!` are looked up by name every frame. The demo, a Doom-style raycaster, redefined colours and shading, and `poke!`ed health to 25 in the live window. This replaces "edit, build, restart, get back to the state, read logs".
7. **Errors are free grades, and every failure becomes a rule.** Examples: "Mismatched 'if' branch types 'Color' and 'nil'", `cpp/float` needing a cast first, and raylib's byte order (`r | g<<8 | b<<16 | a<<24`) differing from hex `0xRRGGBBAA`. The compiler's error text goes into the rule word for word so the agent can match it, and the rules are refactored over time. Final advice: "generate everything but the work, and check for drift", with the project itself kept as a data file.


## Mentioned in the talk
jank, Jolt, Clojure (JVM), babashka, raylib, nREPL, Claude (Claude Code), the MIT/Berkeley Lean research (uncited).
