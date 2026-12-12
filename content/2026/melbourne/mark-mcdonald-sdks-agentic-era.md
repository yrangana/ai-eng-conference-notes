---
title: "Building SDKs in the Agentic Era"
speakers: "Mark McDonald (Gemini Developer Experience, Google DeepMind)"
day: 2
date: 2026-06-04
time: "12:20"
duration: 18
room: "Software Engineering"
summary: "Models keep writing code for SDKs that predate their knowledge cutoff, and a small, evaluated agent skill fixed that for Gemini far better than instructions, llms.txt or docs alone."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/mark-mcdonald.php"
slides: "/2026/melbourne/slides/mark-mcdonald-sdks-agentic-era/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Mark McDonald", "linkedin": ""}]
---
## Summary
After Google replaced its Gemini SDK, models kept generating the deprecated one, so the first thing users saw was failure. Mark compares long instruction files, Markdown docs with llms.txt, a docs MCP and agent skills. He shows the skill raising correct-SDK use sharply across 117 test prompts. Lean skills scored better, and skills go stale, so they should be updated and evaluated like code.

## Key takeaways
1. **The knowledge-cutoff gap.**
   - Frontier model training runs dataset curation, then pre-training (where the knowledge cutoff freezes), then post-training, then evals, sometimes cycling.
   - "You end up with six to potentially twelve months from when a dataset is frozen to when the model is actually in your hands", and datasets get reused across generations, which stretches it further.
   - Stable projects (his example: Vim) don't suffer. Bleeding-edge libraries do.
2. **A new SDK is much worse than a new major version.**
   - After a major version bump, a model can still write working code for the previous version.
   - Google instead deprecated its legacy SDK (`google-generativeai`, launched with PaLM 2 in May 2023) and replaced it with a brand-new one (`google-genai`, Feb 2025), then added the Interactions API (Dec 2025).
   - Models only started "seeing" the legacy SDK around Gemini 1.5/2.0.
   - Even Gemini 2.5 Flash, asked to connect to the Gemini API, still wrote legacy-SDK code with a Gemini 1.0 model ID that had already been shut down. "The first experience the user has is that it fails."
3. **Option 1: direct instructions (`AGENTS.md` / `codegen_instructions.md`).**
   - Each SDK repo shipped a `codegen_instructions.md`, the same prompt AI Studio's build mode uses internally. Its "Golden Rule" is to use `google-genai`, because the legacy library is deprecated.
   - It works very well and is backward compatible with older models.
   - But almost nobody found it, users had to copy-paste it, and at about 6,000 tokens it is "sent on every request", even when editing CSS.
4. **Option 2: `llms.txt` plus Markdown docs.**
   - Google updated the docs to serve Markdown versions of every page (`*.md.txt`) and added an `llms.txt` navigation index.
   - The docs are always fresh and setup can be a single URL.
   - The downsides: 2+ requests for simple tasks and often 5+ for complex ones, models reading both the API reference and the narrative guides, the need for meta-prompting, and poor discoverability, since agents tend to prefer web search.
5. **Option 3: a docs MCP (Context7).**
   - It already exists, it is token-efficient because it returns only relevant snippets, and it enables "serendipity": users who never named the product can still find it.
   - For most people "you can probably stop here."
   - For Google, though, a third-party service raises supply-chain and integration concerns, for example shipping it in Antigravity.
6. **What they shipped: agent skills.**
   - This was Google's first published skill. It loads only about 100 tokens of front-matter until activated, then about 1,500 tokens.
   - Contents: current model IDs, the SDKs, a hello-world per SDK, and links to key doc pages.
   - There are three skills: `gemini-api-dev`, `gemini-interactions-api` and `gemini-live-api-dev`.
   - They install with Vercel's `npx skills add google-gemini/gemini-skill`, and Vercel's "find skills" skill helps users discover them.
7. **Eval the skills like code.**
   - The set has 117 prompts, from a plain hello world, to one naming a model ID strongly tied to the old SDK, to a TypeScript MP3-summary task that needs deep SDK knowledge. Each was scored on whether the new or old SDK was used ("scrappy", not a full framework).
   - With the skill vs vanilla: gemini-3.1-pro-preview **96.6% vs 28.2%**, 3-flash-preview 87.2% vs 6.8%, 3.1-flash-lite 84.6% vs 5.1%, 2.5-flash 52.1% vs 0%, 2.5-pro 24.8% vs 0%.
   - That averages **92%** across the 3-series.
8. **Lean skills win.**
   - A PM had added a clause telling agents to always fetch the REST discovery spec. Each spec URL is over 80,000 tokens.
   - Removing it held or improved almost every model, and **2.5 Flash jumped from 53.8% to 70.1%**. Only 3 Flash dipped slightly.
   - Lesson: "keep your skills lean" and respect the user's context.
9. **Skills go stale too.**
   - Nothing warns that a skill is twelve months old, so run `npx skills update`.
   - Bonus data: **Gemini 3.5 Flash** scores **70.9%** with no skill, helped by a newer cutoff and SFT on the SDK, and **93.2%** with the skill.
   - Even with SDK-aware post-training, the skill is still needed.
10. **Three closing asks:**
    - Update skills now.
    - Write skills for any knowledge models get wrong, not only SDKs.
    - Test and eval them.

## Mentioned in the talk
- Gemini models (PaLM 2 → Gemini 1.0/1.5/2.0/2.5/3/3.1/3.5 Flash), Google AI Studio build, Antigravity
- SDKs: `google-generativeai` (legacy), `google-genai`, `@google/genai`, Go `genai`
- Interactions API, Gemini REST discovery spec (v1beta/v1)
- AGENTS.md, GEMINI.md, CLAUDE.md, `codegen_instructions.md`, `llms.txt`
- Context7 (docs MCP)
- Agent skills, Vercel `npx skills` CLI (add/update) and find-skills skill, Vercel's research on direct instructions
- Agents listed in the installer: Amp, Antigravity, Cline, Codex, Cursor
- Earlier work: Google Maps SDKs, TensorFlow
