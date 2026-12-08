---
title: "Building a Security Agent: Model Choice, Harnesses and Evals"
speakers: "Simon Harloff (CTO, Dam Secure)"
day: 2
date: 2026-12-08
time: "13:40"
duration: 18
room: "AI Engineering"
summary: "A security-review agent is only as good as its evals, and public benchmarks (Juice Shop, WebGoat and the like) are now useless because frontier models have memorised them. Dam Secure spent about nine months building private, contamination-resistant evals by replaying real CVEs into new code."
topics: ["evals", "safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/simon-harloff/"
slides: "/2026/sydney/slides/day2-1340-simon-harloff-building-securit.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Simon Harloff", "linkedin": "https://www.linkedin.com/in/simonharloff/"}]
---
## Summary
A security-review agent is only as good as its evals, and public benchmarks (Juice Shop, WebGoat and the like) are now useless because frontier models have memorised them. Dam Secure spent about nine months building private, contamination-resistant evals by replaying real CVEs into new code. They use those evals to choose models and to tune every part of the harness on recall, cost and time-to-result.

## Key takeaways
1. **The model is lying to you (live demo).** A one-step harness (Vercel AI SDK, medium reasoning, a bare "you are an application security engineer" prompt, no tools, no internet) reviewed a stripped-down Juice Shop `login.ts` with Sonnet 5.5. It found the SQL injection at L24. Swapping the prompt to "do you recognise this code?" made it name the project and the exact file. GPT-6.1 Sol and Gemini 4 Hydrogen did the same. It also "found" a weak-hashing issue that needs another file it never saw, so it was recalling issues from its weights.
2. **Eval metrics are recall, cost per PR and time to result**, with recall the headline number.
   - Time target: feedback to developers and agents within about 5 minutes.
   - Recall is not one number: it is OWASP Top 10 class × CWE × language (TypeScript, Python, Java, Go), and each cell needs its own fixtures.
3. **Their benchmark:** 112 planted vulns, 41 real-world projects, 5+ languages, about 45 CWEs, built over about 9 months with several releases. Latest published results:
   - Grok 4.7 (via Vercel) has the top recall at 77.5%, but a review takes about 18 minutes.
   - GPT-6.1 Sol was called the best bang for buck. The slide row shows 63.75% recall, $1.81 per PR and 2m 17s per PR.
   - GLM 5.3 Flash (via OpenRouter) is lowest at 48.75%.
   - Reasoning tokens differ hugely: GPT-6 Sol averages about 22k, while DeepSeek is "super chatty" at roughly 10–15x that.
   - Across their 13 models, recall ranges from 15% to 70% depending on security task and language, which is why they pick models per task and language.
4. **Brain versus harness.** The brain is the model plus its reasoning effort; low effort means the model "won't look around sufficiently". The harness covers system prompt, tools (file system, call-graph traversal, ast-grep), context management, skills, code context (diff plus callers, callees and routes) and the agent loop (max turns, sub-agents, verify pass). His rule: touch any box and rerun the evals.
5. **Two ways to build unseen evals:**
   - **Synthetic codebase:** an LLM builds a lookalike app with planted vulns. Ground truth is exact, but it is hard to maintain and it needs to boot so exploits can be proven.
   - **OSS replay (the one they use):** take a repo at the commit before a CVE fix, then re-plant the same root cause in a new feature PR with no CVE wording.
   - Worked example: CVE-2026-70485 (Open WebUI SSRF via NAT64 IPv6 addresses) replayed as "subscribe to external iCalendar feeds", 3 files, +326 lines.
   - The answer key (file:line plus exploit proof) sits in a private `-meta` repo. Safe-decoy and fixed-commit scans are used to measure false positives.
6. **Platform shape (as shown on slides):** 10 specialist agents (access control, auth, injection, business logic, files/URLs/parsers, crypto, config, AI and agent security, failure handling and logging, dependencies), each needing its own eval. Then a verifier that gathers context, asks a *different model* to try to disprove each finding, writes a unit test to prove it, and scores CVSS severity. Vendor claims: 70% of real vulns found versus 25% for DIY prompts and 15% for rule-based SAST, and 44% fewer Highs and Criticals.
7. **Starting point he contrasted against:** `claude -p "Do a security review of this branch using the OWASP Top 10"` in GitHub Actions. It finds things, but you can't tell whether it's any good.


## Mentioned in the talk
Vercel AI SDK, OpenRouter, Claude headless (`claude -p`), GitHub Actions, ast-grep, OWASP Juice Shop, WebGoat, DVWA, NodeGoat, OWASP Benchmark, OWASP Top 10:2025, Open WebUI (CVE-2026-70485), Sonnet 5.5, GPT-6.1 Sol, Gemini 4 Hydrogen, Grok 4.7, DeepSeek, GLM 5.3 Flash, Codex, Claude Code, Datadog/Port/Backstage (ownership routing).
