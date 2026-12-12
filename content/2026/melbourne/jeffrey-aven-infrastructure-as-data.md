---
title: "Treating Infrastructure as Data: Building an AI-Native Control Plane"
speakers: "Jeffrey Aven (Maintainer, StackQL Studios)"
day: 1
date: 2026-06-03
time: "16:10"
duration: 18
room: "Software Engineering"
summary: "With agents changing cloud resources at machine speed, the live cloud API, not a state file, should be the source of truth, queried like data."
topics: ["structure", "safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/jeffrey-aven.php"
slides: "/2026/melbourne/slides/jeffrey-aven-infrastructure-as-data/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Jeffrey Aven", "linkedin": ""}]
---
## Summary
Jeffrey Aven argues infrastructure-as-code assumed one human writer and rare drift, both now false. He proposes querying live state before every change, idempotent desired-state assertions, separate views of what is, was and should be, every mutation logged as an event, one query interface across clouds, and policy gates instead of human review. His demo used StackQL agents with a Kafka audit log.

## Key takeaways
1. **Every assumption IaC was built on has inverted in the agentic era.**
   - IaC assumed humans author changes, at human timescales (minutes or days), with one writer per environment, and that drift is an exception.
   - Now **agents and humans author, changes arrive at machine speed (dozens a minute), multiple uncoordinated writers touch the same resource at once, and drift is the default state.**

2. **"Drift isn't an error, it's a signal."**
   - 2015 drift is a binary alarm you reconcile back to flat ("log it, page someone").
   - 2026 drift is "a continuous waveform... telemetry, not an error."
   - Agents must decide per drift: remediate, escalate, or accept.

3. **Four places the IaC model strains:**
   1. **Single-writer state.** "State files cache what one tool did; they represent intent, not reality." If a human and an agent touch a resource simultaneously, the state file is automatically invalid. The fix isn't better locking: "the source of truth is what the cloud APIs are telling you."
   2. **Plan/apply expects a human.** Review was the safety mechanism, but autonomous agents don't wait, "they're wired to keep going."
   3. **Opinionated abstractions.** Every IaC tool's own DSL and resource model is "a new surface the agent needs to learn" and can get wrong.
   4. **Plane-bounded.** IaC is built for the control plane and the data plane is a bolt-on, but agents must traverse both in a single decision, and cloud provider APIs are converging anyway.

4. **The reframe: infrastructure-as-~~code~~ context.**
   - IaC (2015): code is intent, and *you wrote it*.
   - Infrastructure-as-Context (2026): reality is data, and *agents query it*.
   - "Code doesn't disappear. It just stops being the contract."

5. **Live demo, "Edge Autopilot":** a Cloudflare zone in front of an origin taking real traffic (legitimate users, AI crawlers and bot scanners).
   - Two agents, built on the Anthropic SDK with `claude-sonnet-4-5`, use the **StackQL MCP server**.
   - A recon agent reads live zone analytics and the current rate-limit rule (Cloudflare **data-plane and control-plane queries through one SQL interface**).
   - A second agent tightens the requests-per-period threshold and logs the decision.
   - A **Kafka topic (Confluent) is the audit substrate**: every call records what and why. **DuckDB** reads the logs.
   - StackQL is a "universal, protocol-agnostic interface exposing cloud control- and data-plane APIs as data sources you query or update with SQL, without the provider's SDK," covering all CRUD and lifecycle operations.

6. **Six patterns that hold up in the agentic era.** None is new alone, but combined they are "the new contract":
   1. **Query before mutation.** Inspect live reality (the API), not the state file, on every decision.
   2. **Idempotent assertions.** Declare desired state so retries and resumes are safe and converge.
   3. **Bi-temporal (really tri-temporal) view.** Keep *what is* (observed now, API ground truth), *what was* (event trail, drift history) and *what should be* (declared intent) as separate queryable views. Then "drift becomes diagnosable instead of alarming".
   4. **Agents as event sources.** Every mutation by any author is an event. "The audit log stops being a separate artefact, it becomes the substrate... what happened and why are the same record".
   5. **Universal interfaces.** Use one query shape across providers, otherwise "you waste most of your tokens on plumbing" learning a different SDK per cloud.
   6. **Policy gates replace review cycles.** Budget ceilings, region locks, change-rate limits and resource-count caps are evaluated against the agent's intent before it acts. "Policy is not a compliance artefact. It is the new safety loop."

**Key takeaways slide:**
- Static state was an artefact of slow infrastructure, not a permanent design choice.
- Agents need safe access to both control and data planes (the split is going away).
- **Treat cloud APIs as your data layer, not your deployment target. Build for query, not for code.**

## Mentioned in the talk
- StackQL and StackQL Studios (universal SQL interface over cloud control and data planes, includes an MCP server; stackql.io; member of the Agentic AI Foundation)
- Steampipe (referenced as adjacent, from Bojan's prior talk)
- Anthropic SDK and `claude-sonnet-4-5` (demo agents)
- Confluent and Kafka (audit substrate and event log)
- Cloudflare (demo target: rulesets API and zone analytics)
- DuckDB (log analysis)
- Cedar and OPA (referenced as the policy-gate layer, callback to Bojan's talk)
