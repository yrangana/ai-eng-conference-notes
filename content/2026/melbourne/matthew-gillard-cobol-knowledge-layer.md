---
title: "COBOL and AI: Building a Self-Serve Knowledge Layer for 2,000 Batch Jobs"
speakers: "Matthew Gillard (Principal, V2 AI)"
day: 2
date: 2026-06-04
time: "13:20"
duration: 18
room: "AI Engineering"
summary: "Documenting 2,000+ COBOL batch jobs with Claude worked once the team built the context first: scheduler data, JCL, source repos and tribal knowledge."
topics: ["structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/matthew-gillard.php"
slides: "/2026/melbourne/slides/matthew-gillard-cobol-knowledge-layer/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Matthew Gillard", "linkedin": ""}]
---
## Summary
Matthew Gillard's team parsed the batch schedule before reading any COBOL, then layered in source, wikis and PDFs. They moved from manual prompting to headless runs on the Claude Agent SDK. Output passed self-checks, a rubric, deterministic validation and human spot checks before about 3,000 pages went to Confluence. He argues against auto-converting whole estates: document first, then strangle the highest-pain modules.

## Key takeaways
1. **The problem: a batch job fails at 2 a.m., and the knowledge is tribal.**
   - Gillard opened on a z/OS SDSF job-status screen ("translated for the rest of us": `tail -f` on a log).
   - On-call staff have to get context fast, and much of that context lives only in people's heads.
   - The estate had 2,000+ batch jobs, about 5M lines of COBOL and "40 years of patches". It was being handed to people with no history of the code or its business logic.
   - The client wanted to know whether LLMs could extract that business logic. Gillard wasn't sure at first, and the experiment "turned into a bit of a bigger job than we anticipated."
2. **Thesis: "The model isn't the bottleneck. Context is."**
   - The whole talk was about building that context layer by layer.
   - COBOL lives in regulated industries, so they used Claude on Amazon Bedrock in the Sydney region, which had just become available, plus Claude Code.
3. **Step zero: one repo holding all the gathered context.**
   - They started from a blank repo and a `CLAUDE.md` with a persona: "You are an elite mainframe batch operations expert...".
   - It sounds like a joke but works, because it steers output toward mainframe vocabulary instead of Docker containers.
   - The file grew by about 140 lines as they learned. The accumulated docs became a lasting resource for the client.
4. **Layer 1: read the scheduler before reading any COBOL.**
   - A small Python utility (`ljob_analyser.py`) parsed the CA-7 batch schedule export into a navigable model: job numbers, JCL paths, calendars (daily, Mon to Fri, month-end), predecessors and lead times, upstream and downstream jobs. That tells Claude where to look for each job.
   - A job is "rarely just 'a program'". The JCL names the program (`PGM=`), the input datasets, the database the job may access (PSB/PCB/DBD for IMS hierarchical databases) and copybooks (record layouts).
   - These are "multiple artefacts, independently maintained", which is the documentation problem.
5. **When source isn't local, the agent "learns to go look for itself."**
   - They cloned 10 to 15 COBOL repos locally.
   - For interfacing code that wasn't local (.NET, SOAP APIs via the CICS transaction gateway), Claude worked out how to call the Azure DevOps code-search API. Once documented in `CLAUDE.md`, that became a reusable skill.
   - Layer 3 was tribal knowledge ("the stuff that isn't in any file"): Azure DevOps wikis, Confluence pages via Atlassian's hosted MCP, and proprietary PDFs converted to markdown with Docling.
6. **Three stages of autonomy: manual → semi-automated → headless.**
   - First came hands-on prompting in the Claude Code CLI, then a `mainframe-batch-ops` subagent.
   - Subagents proved unreliable at scale ("sometimes it'll do the sub agent for half of them and not the other half").
   - So they moved to the Claude Agent SDK for full control, sending 100 jobs at a time in batches of 10 to 20, each with its own context window and its own markdown output.
7. **"How do you know it's correct?"**
   - Early hallucinations came from too little context and dropped as context grew.
   - The pipeline runs an agent self-check, then an automated validation pass (a rubric plus deterministic checks scoring about 5 categories), then a fix pass for weak areas, then human spot checks by people who know the systems.
   - He cited Tanya Dixit's talk the previous day on deterministic checks.
8. **The last mile: about 3,000 markdown files into Confluence.**
   - `upload_job_docs.py` validates Mermaid with `mmdc`, auto-fixes against 15 known error patterns and retries. It then converts markdown to Atlassian Document Format and pairs the Mermaid blocks with an Atlassian Labs Forge extension.
   - It uses the Confluence API, rate-limited and retrying on 429s, because the MCP can't upload plugin content like Mermaid.
   - Data-flow and sequence diagrams show at a glance what each job touches.
   - A demo ran the Claude Agent SDK on Bedrock AgentCore with a web front end over AWS's public mainframe sample repo, so business analysts can query jobs themselves.
9. **What worked, what he'd change, and cost.**
   - What worked: well-commented COBOL with dated business-rule history inline, dependency graphs from schedule data, database structure from JCL DDNAMEs, and grep/glob across repos.
   - What he'd change: put an AI gateway or proxy in front (the SDK has "no OTEL telemetry yet"), use Bedrock application inference profiles for cost attribution from day one, auto-regenerate docs when code changes, and ground the AI with deterministic static-analysis tools.
   - Token cost for the whole exercise was "about 2 k", which he called "pretty good value".
10. **Contrarian take: don't auto-convert 5M lines.**
    - Vendor demos (including Anthropic's COBOL-conversion post) are "not realistic for 99% of organisations". They assume the output is correct, that the business processes should be preserved, and that like-for-like replacement is the goal.
    - Batch-heavy designs reflect old constraints (tapes shipped between sites), not event-driven systems.
    - His path: document the estate, find the highest-pain modules (most failures, most maintenance, most blocking), and strangler-fig those into Python. Thoughtworks has used that incremental approach for years.
    - Example pain point: a US public service that is offline 4h each weeknight, 6h on Saturday and 8.5h on Sunday "because the scheduler says so."
11. **Takeaways.**
    - Experiment iteratively, then automate with validation.
    - "Find the person who knows where the bodies are buried."
    - Keep the agent focused on one activity, because "LLMs are like children... look over there." That advice held "until last Friday", when Anthropic released dynamic workflows, which could explore, inventory and fan out to 50 to 100+ agents.
    - Documenting the estate is step 1, and modernising it is the end game.

## Mentioned in the talk
- Claude (Anthropic) on Amazon Bedrock (Sydney region), Claude Code, Claude Agent SDK, subagents, skills, dynamic workflows
- Amazon Bedrock AgentCore, Bedrock application inference profiles, AI gateways
- AWS public mainframe sample repo (GitHub)
- IBM z/OS SDSF, JCL, COBOL copybooks, IMS (PSB/PCB/DBD), DB2, CICS transaction gateway
- CA-7 (Computer Associates) and Control-M schedulers
- Azure DevOps (code-search API, wikis), Confluence, Atlassian hosted MCP, Atlassian Document Format, Atlassian Labs Forge Mermaid extension
- Docling (PDF to markdown), Mermaid and the `mmdc` CLI
- Strangler-fig pattern (Thoughtworks)
