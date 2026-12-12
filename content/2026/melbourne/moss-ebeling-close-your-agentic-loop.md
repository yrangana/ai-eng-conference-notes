---
title: "Close your agentic loop"
speakers: "Moss Ebeling (Head of AI Engineering, Optiver Asia Pacific)"
day: 1
date: 2026-06-03
time: "13:30"
duration: 18
room: "AI Engineering"
summary: "Coding agents get far better results from automated feedback (tests, types, benchmarks) than from better prompts, so treat the agent as a controller that needs sensors."
topics: ["code", "evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/moss-ebeling.php"
slides: "/2026/melbourne/slides/moss-ebeling-close-your-agentic-loop/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Moss Ebeling", "linkedin": ""}]
---
## Summary
Moss Ebeling maps agent work onto control theory: prompting and re-running is an open loop, and adding sensors closes it. Bun's port to Rust and a 53% speedup of Shopify's Liquid both leaned on existing tests plus a quality measure. He lists types, visual checks, hooks, cross-model review, differential and property-based testing as sensors, while warning against brittle checks that become a burden.

## Key takeaways
1. **The whole thesis in one line:** "The biggest AI results aren't about better prompts, they're about better feedback."
   - Tuning prompts and re-firing the agent is an **open-loop system, like a toaster**: one dial, no correction path, and no observability of whether the output is burnt or blonde.

2. **Map your workflow onto control theory.**
   - Agent = **controller**, software or artifact = **plant**, output = what you observe.
   - The missing piece is a **sensor**: automated feedback that measures the plant's output and corrects the controller. Add it and you have a **closed-loop system**, "like a plane: a pilot doesn't fight every gust, they set the course and the flight system corrects automatically."
   - **Lesson 1: close your agentic loop by providing automated feedback.** "If you don't have this sensor component, you're gonna have a bad time."

3. **The Bun proof point.**
   - Bun maintainers went from a stray Zig to Rust migration-guide commit to a **shipped Rust port in about 8 days and about 1M lines (about 700K Rust), passing about 99.8% of the existing test suite.**
   - The sensor was the **unit-test suite and migration guide they already had.**
   - Counter-intuitive takeaway: AI is hyped for greenfield, but **"a valuable resource inherited from brownfield codebases are the tests, interfaces and contracts"**. They are ready-made sensors.

4. **One sensor isn't enough: "what you don't measure, drifts."**
   - Measure only test correctness and other dimensions (performance, security) silently degrade.
   - **Lesson 2: give the agent an objective composed of two sensor types.** Correctness (must stay true) plus quality (what "better" means): `maximize performance subject to tests still pass`.
   - Example: Shopify's **Liquid** templating library. An auto-research agent (Pi) held correctness via **974 unit tests** while benchmarks drove a **53% speedup** on a 20-year-old codebase in about 2 days, through many iterative micro-optimizations.

5. **The "sensor zoo": you choose the sensor (Lesson 3: be creative).** You can't be the only sensor: "in the loop every step → too slow; out of the loop entirely → you lose control; neither scales." Options:
   - **Type systems**: Rust and TypeScript catch error classes up front.
   - **Visual feedback**: Playwright lets the agent *see* UI changes and spatial layout.
   - **Hooks**: timely, fire on specific actions, precise.
   - **Adversarial review**: a different LLM reviews (for example Claude Code generates and Codex reviews). This is good for architectural issues, not just structural ones.
   - **Differential testing**: compare against a reference or previous implementation (Anthropic's C-compiler-vs-gcc, GPU kernels with heavy fuzzing).
   - **Property-based testing**: `hypothesis` for Python, `proptest` for Rust. Assert properties and throw thousands of generated inputs at them.
   - **Complexity and budget constraints**: Karpathy's "best LLM trainable in 5 min of compute", "best solution under 10 KB".

6. **More feedback means harder problems.**
   - On a chart of reliable output vs task complexity, "you only" reaches low complexity. "+ tests", "+ types & tools" and "+ the sensor zoo" each push the frontier further.
   - **Prediction: engineering swings back toward rigor and more formal verification.**
   - **Caveat:** don't let feedback become a burden. Over-strict checks create "a parallel skeleton to maintain". Prefer type systems and property-based tests over brittle case-by-case checks so the feedback stays maintainable.

## Mentioned in the talk
- Bun (Zig to Rust port), Shopify Liquid templating library, "Pi" auto-research agent
- Control-theory framing (open and closed loop, controller, plant, sensor)
- Rust, TypeScript (type-system sensors), Playwright (visual sensor)
- Claude Code and Codex (adversarial cross-review)
- Anthropic C-compiler-vs-gcc differential-testing project, GPU-kernel generation and fuzzing
- `hypothesis` (Python) and `proptest` (Rust) property-based testing
- Karpathy auto-research and "nanochat"-style compute-budgeted training
- Optiver (speaker's employer), pointer to Ryan's "One Tool to Rule Them All" talk (2:40 hallway), blog "Don't waste your back pressure"
