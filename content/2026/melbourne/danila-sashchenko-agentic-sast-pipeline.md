---
title: "Agentic SAST: Building an AI Pipeline for Rule Synthesis and Root-Cause Vulnerability Analysis"
speakers: "Danila Sashchenko (Security Engineer, previously Offensive Security Engineer, TikTok)"
day: 2
date: 2026-06-04
time: "15:00"
duration: 18
room: "Software Engineering"
summary: "TikTok's security team uses a multi-agent pipeline to find, validate and exploit vulnerabilities in huge Electron codebases, then turns confirmed patterns into Semgrep rules and SDK protections."
topics: ["safety", "code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/danila-sashchenko.php"
slides: "/2026/melbourne/slides/danila-sashchenko-agentic-sast-pipeline/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Danila Sashchenko", "linkedin": ""}]
---
## Summary
Agents scan code in small chunks, trace each finding from source to sink, look for filters and write an exploit for a final judge to verify. Confirmed findings become Semgrep rules that cheaply scan the whole repository, and recurring patterns are blocked in the Electron SDK so developers cannot make the mistake. It has found real remote code execution, though IPC exposure and very large files remain hard.

## Key takeaways
1. **The problem: Electron apps plus a volume of code no pentester can cover.** TikTok runs many Electron.js desktop apps, which "introduces lots of vulnerabilities".
   - In one example, clicking a link can let someone run code on the machine.
   - He said nobody had focused on the security of these apps for about five years.
   - When he started pentesting them, manual review could not keep up: "The volume is just unreal".
   - The slides mention more than 1M lines of code, with standard tools unable to trace cross-module taint chains.
2. **How the pipeline grew (Project "Electrification"):**
   - **v0.1:** a basic CI/CD step running Semgrep with pattern rules. It produced too many false positives to triage by hand and needed too many hand-written rules.
   - **v1.0:** LLMs generating the Semgrep rules. This "works pretty good", but it produced a very large number of findings that all needed checking.
   - **Now:** a full multi-agent system that finds vulnerabilities, validates them and writes exploits. Dynamic validation is in progress.
3. **Four agent roles.** Everything runs in a Kubernetes cluster.
   - **Orchestrator:** manages workflow state and handoffs.
   - **Scanner:** finds issues using fine-tuning, skills, prompts and dynamic harnesses.
   - **Validator:** removes false positives.
   - **Exploit developer:** writes exploits that can be verified.
4. **Intake, scanning and pattern search.** The user supplies the branch, repository, access tokens and a "prompt type". Supported targets so far are Electron.js apps and TypeScript/Node.js web servers. The intake backend:
   - checks whether the repository is cached
   - matches files by path prefix in the git tree
   - splits them into "LLM-safe" chunks (2 files per chunk), because the context window "is not infinite"
   - Scanning runs asynchronously through an internal SDK built on **LangChain + LangGraph**. A separate step converts the results into a standard format "so the next model will understand it".
5. **LLMs confirm each finding, then Semgrep searches the whole repository.**
   - A verification node gives each finding a confidence score. When a finding is confirmed with confidence **above 65%**, security engineers get a notification.
   - The pipeline then **generates a Semgrep rule** and scans the whole repository for the same pattern.
   - Repo-wide LLM scanning is slow, while Semgrep "is just a grep", so this saves both tokens and time.
6. **Verification builds a source-to-sink chain.**
   - Each file is scanned on its own for dangerous patterns. For each finding, the validator works out the **source and sink** and links them into a **doubly linked list** chain. If the chain can't be built, the pipeline looks for the reason.
   - A "unify and generalise" step then rewrites the chain into a simple prompt for the next model.
   - That model looks for **filters** that would block exploitation, generates an exploit if none are found, and passes everything to a **final judge**.
   - The judge walks every node of the chain and tries to prove the vulnerability is real and that the exploit works.
7. **Harnesses are generated in real time at every step.** Without them, agents get vulnerability classes wrong. His example: the agent may label a server-side request forgery as an open redirect.
8. **The goal is to fix root causes with an SDK.**
   - A runner collects the results of each job, embeds the findings as vectors to classify their type, and sends JSON to **Elastic** (ELK).
   - Security engineers turn the patterns into **protections in the Electron SDK**, so developers simply can't do the unsafe thing: "developers, they are not security experts. They just need to ship new features."
9. **What works well:** accurate sink and source detection.
   - It found **remote code execution in internal and third-party products** with very large codebases.
   - The SDK fixes work too: the day before the talk, a developer reported that a new feature had stopped working because the SDK was blocking an insecure pattern.
   - Rule generation and MR scanning also run without slowing engineers down.
10. **Where models still break:**
    - **IPC blind spots:** Electron IPC sockets are sometimes exposed, but it is hard to tell which part of the app exposes them.
    - **Sink brute-forcing:** models waste compute forcing source/sink matches that don't exist.
    - **Context windows:** single minified files can exceed 1M lines. The team stores context per scan and per file on the backend and is testing a backtracking approach and vectorisation algorithms from Google. Results are "pretty good but still in the testing".

## Mentioned in the talk
Electron.js, Chromium
Semgrep (LLM-generated rules)
LangChain, LangGraph
Kubernetes, Redis Cluster
Elastic / ELK stack
An internal Electron security SDK
