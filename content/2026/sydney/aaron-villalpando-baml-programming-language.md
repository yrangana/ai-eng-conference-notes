---
title: "The BAML Programming Language"
speakers: "Aaron Villalpando (founder, Boundary)"
day: 1
date: 2026-12-07
time: "10:35"
duration: 18
room: "Keynote"
summary: "Programming-language trade-offs were made for human authors. Now that agents write and read most code, that cost disappears."
topics: ["evals", "code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/aaron-villalpando/"
slides: "/2026/sydney/slides/day1-1035-aaron-villalpando-baml-program.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Aaron Villalpando", "linkedin": "https://www.linkedin.com/in/aaron-villalpando-99284576/"}]
---
## Summary
Programming-language trade-offs were made for **human** authors. Now that agents write and read most code, that cost disappears. This is why everything is being rewritten in Rust:
- Cursor moved from VS Code to Rust.
- Bun went from Zig to Rust: 535k lines ported by agents.
- tsc-rs is a TypeScript-to-Rust compiler port done in 2 weeks of agent time.

Rust still has two problems for agents: **slow compiles**, which drive up CI bills, and a **toolchain that stops at publish**. Caching, deployment, observability and trace querying are each a separate pile of vendors. BAML is his answer: a language plus one toolchain covering the whole loop, from build and test through deploy, observe and query.

## Key takeaways
1. **"Traces are the most valuable information an agent has about your software."** This echoes Drew's point. Today you have to cobble together OTEL, Datadog, Langfuse, Prometheus and others just to let an agent look at one bug.
2. **Tooling built for agents:**
   - `baml describe`: the compiler tells the agent what a class or function is, its methods and its references. That replaces grep and opening several files, which clutters the context.
   - `baml run fn a=5 b=1`: runs any function directly, with no temporary test files left behind.
   - `baml test`: runs **only the tests affected by an edit**, ordered so likely failures run first ("8:49 before you find out" becomes seconds).
   - `baml code-quality`: scores code on cognitive complexity and pushes back on the agent. It can also run in CI as a GitHub Action.
   - `baml query`: a built-in trace store (local SQLite or cloud). In the demo, Claude used `baml query` plus `describe` to find a panic.
3. **Recording everything is cheap:** a span takes **32 bytes vs about 700 for OTEL** (25× smaller). It reads the CPU's hardware counter instead of making a system call for the time.
4. **Benchmarks from the speaker:**
   - Porting the BAML compiler from Rust to BAML took 5 hours and **cut CI time by 94%**.
   - Compiling takes under 1s vs 17s for Rust.
   - It handles about 94k requests/s vs about 100k for Rust.
5. **TypeScript deliberately chose not to be sound** (it's in the design goals). Aaron argues that's the wrong trade-off now that agents write the code.



## Cross-keynote theme so far (Day 1)
All four keynotes come back to **observability for agents**:
- swyx: let agents see their own cost, logs and errors.
- Drew: traces → spec → eval → implementation.
- Mike: AgentCore's optimisation and evals tooling.
- Aaron: a trace store built into the language.
