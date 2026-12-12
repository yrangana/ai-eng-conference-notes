---
title: "Stop vibing your agents to production: applying ML discipline to agent development"
speakers: "Justin Barias (Lead AI Engineer, Australian Government)"
day: 2
date: 2026-06-04
time: "15:40"
duration: 18
room: "Software Engineering"
summary: "Treat agents like ML models: define them as versioned configuration, use evals as the loss function, and start with deterministic graders."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/justin-barias.php"
slides: "/2026/melbourne/slides/justin-barias-stop-vibing-agents/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Justin Barias", "linkedin": ""}]
---
## Summary
Justin Barias found his team spent most effort on infrastructure, shipping two of several experiments. Borrowing ML practice, engineers now write agents, experiments and test cases in YAML, record eval runs and ship through deterministic code generation, cutting the first experiment to four weeks and letting other teams run their own. He open-sourced the approach as HoloDeck, with automatic tuning planned.

## Key takeaways

1. **What "vibing" looked like.** Teams stood up a full front end and back end just to test whether an LLM was fit for a use case.
   - They then had to work out SDKs (chat completions, Responses, Anthropic Messages, each cloud's own), eval libraries and tracing themselves. Or they nearly handed the whole lifecycle (runtime, evals, telemetry, even CI/CD) to their cloud provider.
   - The result: **6 to 8 experiments**, each taking **10 to 12 weeks**, with **60 to 70% of the effort spent on infrastructure** rather than agent logic.
   - Only **two shipped to production**, and his team "became the bottleneck".

2. **A platform engineer's lens.**
   - He comes from platform engineering: developer tooling, distributed systems and internal developer platforms.
   - As he puts it, the goal of developer experience is to make it easy for engineers to "make the right choice", which means being opinionated.
   - His first attempt at an agent platform was missing something, which he found in ML practice.

3. **Borrow the ML engineering playbook.** In ML, "everything is configuration".
   - You assemble a model from standard blocks rather than writing transformers from scratch, and you version it.
   - Training settings (learning rate, AdamW betas) are configuration. You search them (grid search) instead of tuning by hand, and ship the winner deterministically.
   - The playbook from his slide: agent as configuration; version your artifacts; record eval runs historically; hyperparameter everything; ship and deploy deterministically.
   - **"The big one": evals as the loss function.**
   - "Anyone know what the loss function is for a autoregressive transformer model? … It's cross entropy."

4. **The internal stack (a .NET shop).**
   - **Foundation:** Azure to start (AKS / Web Apps, Azure OpenAI), with AWS Bedrock added recently ("I get to access Claude finally"), plus Redis, SQL and Postgres.
   - **Language and frameworks:** .NET with **Semantic Kernel** (a year ago, "probably the only mature framework"), now **Agent Framework**. A TypeScript/Vue front end talks to agents over **AG-UI**.
   - **Top layer:** engineers write agents, experiments, eval settings and test cases in **YAML**. Results go to **Microsoft.Extensions.AI.Evaluations**, which the team extended with deterministic metrics (translation-style scores that work well on free text when you have a good ground-truth dataset).
   - **Shipping:** the same artifacts feed **deterministic .NET source generation** into a production API ("We're not using AI to generate the code").

5. **The trade-offs.**
   - **Config vs code:** config won. Every AI engineer should be able to write an agent loop, but in a large organisation you don't rewrite it each time.
   - **Managed vs self-hosted:** self-hosting matters because dependence on one cloud provider is "a systemic risk".
   - **Framework vs harness:** "you might not need another agent framework". Harnesses such as the Claude Agent SDK, OpenAI Agents SDK and OpenCode SDK are more battle-tested agent loops.

6. **Start evals with deterministic code graders.** His slide ranks the options:
   - Human eval: expensive, slow, gold standard.
   - LLM judges: medium cost, non-deterministic, "use sparingly".
   - Code graders: cheap, fast, deterministic, **"start here"**.
   - The team started with LLM-as-judge and had to invest in deterministic graders.
   - LLM judges are expensive, like end-to-end integration tests, and domain experts are still needed to write the ground truths.
   - The term "graders" comes from Anthropic's post *Demystifying evals for AI agents*.

7. **Results.**
   - The first experiment under the new approach took **4 weeks** (the slide says "from 8 to 10 weeks"), about **3 times faster** than before.
   - **Two other teams** adopted the toolchain and now run their own experiments: "we're no longer the bottleneck".
   - It is **inner-sourced**, so any team can contribute.

8. **HoloDeck, the open-source version.**
   - He can't show internal use cases, so he rebuilt the ideas (with Claude's help) as **HoloDeck**: an MIT-licensed, self-hosted, CLI-first Python tool.
   - Agents and evals are YAML files and ship as a Docker container.
   - The CLI choice is deliberate: "if you're gonna build agents using agents, what better tool can you … give them … than a CLI?"

9. **Demo: a financial assistant built on the ConvFinQA dataset.** The agent's YAML holds the model, instructions, eval settings and three tools (two maths tools and a search tool). Test cases live in a separate YAML file.
   - **Eval run** on 10 multi-turn cases: a 50% pass rate, with per-turn metrics, tool-call arguments and results, reasoning output, assertions on which tools must be called, and a history dashboard.
   - **`holodeck serve`** exposes an AG-UI API, used by a **CopilotKit** front end, with GenAI-tagged traces and spans.
   - **`holodeck deploy`** builds a container, pushes it to a registry and runs it on **Azure Container Apps**. AWS App Runner and GCP Cloud Run support is planned, and deployment is optional.

10. **Coming next: automatic agent tuning ("it's not machine learning if there's no stochastic gradient descent").**
    - Numeric settings (temperature, top-k, minimum similarity scores) are tuned by **Bayesian optimisation** (**Optuna TPE** on the slide).
    - Prompts are tuned by **TextGrad-style critic agents**.
    - Each accepted change becomes the new baseline. The sample run on the slide cut loss from 0.234 to 0.171 (+27%).
    - Closing takeaways: **own your lifecycle** ("you wouldn't outsource your unit test framework"), **evals are the loss function**, and start with deterministic graders.
    - Also: "build it once, hand it to everyone". In a large organisation, this is what to ask your platform team to build.

## Mentioned in the talk
- HoloDeck (github.com/justinbarias/holodeck, useholodeck.ai)
- Semantic Kernel, Microsoft Agent Framework, Microsoft.Extensions.AI.Evaluations, .NET source generation
- AG-UI protocol, CopilotKit, Vue 3, Aspire (traces view in the demo)
- Azure OpenAI, AKS, Azure Container Apps, AWS Bedrock, AWS App Runner, GCP Cloud Run
- Claude Agent SDK, OpenAI Agents SDK, OpenCode SDK
- Anthropic, *Demystifying evals for AI agents*
- ConvFinQA dataset (arXiv)
- Optuna (TPE), TextGrad
- PyTorch, nanoGPT (Andrej Karpathy), GPT-2
