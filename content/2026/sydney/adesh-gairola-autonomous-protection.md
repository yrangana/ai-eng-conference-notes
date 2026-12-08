---
title: "Autonomous agents need autonomous protection"
speakers: "Adesh Gairola (Founder & CEO, raxIT Labs)"
day: 2
date: 2026-12-08
time: "16:20"
duration: 18
room: "Software Engineering"
summary: "Everything around an agent is getting more autonomous (labs, models, market pressure), so \"a human approves every action\" doesn't scale. His answer is to earn trust at every release with two principles: deterministic checks (models are non-deterministic) and self-learning, where every incident or human rejection is converted into a new deterministic rule."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/adesh-gairola-2/"
slides: "/2026/sydney/slides/day2-1620-adesh-gairola-autonomous-prote.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Adesh Gairola", "linkedin": "https://www.linkedin.com/in/adeshgairola/"}]
---
## Summary
Everything around an agent is getting more autonomous (labs, models, market pressure), so "a human approves every action" doesn't scale. His answer is to **earn trust at every release** with two principles: **deterministic checks** (models are non-deterministic) and **self-learning**, where every incident or human rejection is converted into a new deterministic rule. He frames this as "autonomous-ish", and he closed by saying it is "not totally autonomous… but we're getting there".

## Key takeaways
1. **Two questions, two layers.** *Build time:* is the agent built to do the right thing (risky patterns in code and traces)? *Run time:* does it stay in bounds? His lifecycle is Plan→threats, Build→checks, Test→evals, Ship→access, Run→policy, Observe→incidents, looping "every release". He quotes Meta: "The stochastic tier finds the edge case; the fix moves it to a deterministic tier."
2. **Incident → threat pattern → static rule.** His worked example is the **Cline incident (17 Feb 2026)**:
   - Anyone opens a GitHub issue whose title carries a command.
   - A Claude triage agent in CI runs it (Bash allowed, no approval).
   - A publish token leaks through the shared cache.
   - `cline@2.3.0` ships and is live for 8 hours.
   - He writes this up in an AWS-style threat grammar (source, prerequisite, action, impact, asset), then as an **ast-grep** rule that flags prompts built from `github.event.issue.title`. The slide says the rule "stops it here".
3. **A threat-intel KB behind the rules** (vendor claim). The KB links records, threat patterns, AI security controls and an AI model BOM (CycloneDX), and is "kept current every day". The graph slide shows **11,250 records across 207 techniques** (the "6,000" in the talk blurb was a 4 Dec screenshot). It feeds **about 150 ast-grep rules**; Semgrep and Opengrep are also named as rule engines. He plans to distil the dataset into a small model.
4. **Runtime bounds live outside the agent.** His example is a support agent that reads customer email "from anyone" and can use customer records, email and refunds. The model can be talked into the unintended action, and you can't review every call. So a security engine holds **policy plus session state** and returns, for every call, **allow / modify / step up / defer / deny**. He says this matches the **AARM** (Autonomous Action Runtime Management) spec, and lists NVIDIA OpenShell, AWS Greenlight, Meta Muse's Sentinel and an open-source Cedar + Dogwood stack as similar designs.
5. **Session taint tracking is the interesting bit.** The policy is plain YAML (raxit 0.0.12, default block). In the demo trace:
   - `send.external` is allowed at first, then denied after `db.query` has read PII.
   - `send_email` is modified (the body is redacted).
   - Refunds are rate-limited ("2/10m", so the third refund is denied).
   - `delete_customer` is denied because it was never listed.
   - Every row is a hash-chained audit record.
6. **Fleet learning across tenants** (vendor claim). The loop is: a person rejects a risky combo, such as `read .env → github.create_issue`; the team replays it against fleet spans; it becomes a signed, tested signature (`secret-to-allowed-sink`, action step up); it is pushed to every runtime in observe mode first. "Learned rules only tighten", it shares patterns not your data, and it is opt-in. His line: "One tenant's near-miss protects every tenant."
7. **Macro context.** He lists reasons not to trust the model layer: recursive self-improvement, hidden reasoning, unfaithful chain of thought, and evaluation awareness. Human oversight is "a flashlight, not an MRI". Banks, he says, rarely run always-on agents on sensitive data without a human in the loop. He cited a KPMG stat, but the transcript is too garbled to quote it.


## Mentioned in the talk
- ast-grep, Semgrep, Opengrep (rule engines)
- raxIT runtime policy engine (open source; docs.raxit.ai), AARM spec
- NVIDIA OpenShell, AWS Greenlight, Meta Muse Sentinel, Cedar + Dogwood
- CycloneDX (model BOM), OWASP, MITRE ATLAS and NIST (logos only)
- Meta "Guardrails for Coding Agents" ([un]prompted 2026); Lee Robinson, "How always-on agents work"
- Cline incident, Feb 2026
