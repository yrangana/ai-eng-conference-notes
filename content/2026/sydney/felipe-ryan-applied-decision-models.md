---
title: "Applied Decision Models: A Closer Look at System One Models, and How and Where to Use Them"
speakers: "Felipe Ryan (Principal Solution Architect, Dev and AI, Cloudflare)"
day: 1
date: 2026-12-07
time: "16:50"
duration: 18
room: "Software Engineering"
summary: "\"When software needs a decision, not text, use a System One model.\" A System One model reads a state plus multiple-choice questions in one forward pass and returns calibrated probabilities over the allowed options, with no generated tokens. The pattern is: \"Clairic extracts, Clef decides, an LLM writes.\" Set a confidence threshold, auto-act above it, and send the rest to a person."
topics: ["routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/felipe-ryan/"
slides: "/2026/sydney/slides/day1-1650-felipe-ryan-applied-decision-m.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Felipe Ryan", "linkedin": "https://linkedin.com/in/feliperyan"}]
---
## Summary
**"When software needs a decision, not text, use a System One model."** A System One model reads a state plus multiple-choice questions in **one forward pass** and returns **calibrated probabilities** over the allowed options, with no generated tokens. The pattern is: **"Clairic extracts, Clef decides, an LLM writes."** Set a confidence threshold, auto-act above it, and send the rest to a person.

## Key takeaways
1. **What it is.** The idea comes from Kahneman's *Thinking, Fast and Slow*. You send a `state` plus up to **64 questions per request** of three types: yes/no (`noul` on the slides; returns P(yes)), `choice` (from options you define) and `score` (against an ordered rubric). "No free-form text, nothing to parse." The model can't answer outside the schema.
2. **A twelve-week-old category:**
   - TypeSafe named the class and launched Jev (15 Sep 2026).
   - Cloudflare released **Clef (27B)** and **Clef-flash (9B)**, open weights, Apache 2.0 (1 Oct).
   - Cloudflare previewed the extraction model **Clairic** on Workers AI (19 Oct), with open weights on Hugging Face (13 Nov).
   - Available via `env.AI.run("@cf/cloudflare/clef", …)` on Workers AI, or self-hosted.
3. **Clef-flash architecture.** The backbone is **Qwen3.5-9B, frozen**: 32 decoder blocks (24 Gated DeltaNet, 8 full attention), with a LoRA (spoken: rank 256) and a trained **joint schema head**.
   - A plain-code prompt builder turns the JSON into text and records where each question and option sits. In the example, that's 346 tokens.
   - The head pools the hidden vectors into five kinds: memory, per-question, option-in-context, option-words-only and global.
   - Evidence routing (2 attention layers) → **joint decoder** (4 layers; drafts per question "compare notes", e.g. urgency informs severity) → scoring (backbone prior + learned score) → softmax.
   - Why this matters: **no output tokens to pay for**, **all questions answered in one pass** (1 or 10 questions "shouldn't really affect the processing time"), and probabilities that are "a lot more believable" than LLM logprobs.
4. **Where it fits** (each with a Cloudflare production use):
   - **Smart if-statements:** classify, route, score, branch. The docs GitHub repo detects and closes spam issues.
   - **Agent guardrails before a tool call:** DLP scanning for PII such as government IDs.
   - **Triage and trust & safety:** the EmDash CMS moderates plugins for phishing.
   - **Real-time paths where latency is UX:** threat intel uses it to detect malicious domains. System One models are "a lot quicker than traditional LLMs even if they're small". **No latency or cost figures were given.**
   - **Bad fits:** open-ended text, anything you can compute in code (date or threshold checks), and irreversible actions without a second check.
5. **Less obvious fits:**
   - **Routing to a model:** "scoring the complexity of a prompt to choose which LLM", which he called common.
   - **Picking the tool or MCP server before the LLM sees any.**
   - **LLM-as-judge:** "cheap enough for every run"; eval libraries already have hooks (captioned as "dbval").
   - **RAG reranking:** score each chunk's relevance.
   - Calibrated event odds (e.g. churn before renewal), consensus-finding, chess (pick from the legal moves), and embodied AI.
6. **Fine-tuning for your own rules** (his personal experiment, not the official Cloudflare path):
   - **Data:** 1,500 CFPB complaints with 3 questions each, including an invented 4-queue triage rule; 500 later complaints held out.
   - **Method:** QLoRA with the backbone frozen in 4-bit on **one 24 GB L4, about 4 hours**; LoRA rank 32 on every linear layer plus the full head; label-smoothed CE plus a Brier term; questions and options shuffled and dropped.
   - **Results:** overall accuracy **0.567 → 0.788**; triage **0.62 → 0.856** (spoken "62% to 86%"); issue 0.342 → 0.706; ECE 0.164 → 0.078; Brier roughly halved. Merging the adapters back in cost almost nothing.
   - **Caveat:** at 95% precision it could auto-decide only **12%** of questions, and the checkpoint was chosen on the eval set, so the scores are slightly optimistic.
7. **Clairic, the extraction model.** It returns typed values: text spans with offsets, dates, lists, numbers (read or computed), durations, estimates (range plus median) and forecasts (up to 64 steps), each with a confidence and `p_null`.
   - **Invoice demo:** Clairic extracts the total of $1,080 (computed from 4×$250 + $80 shipping, conf 0.97), the due date, and a missing PO number (`p_null` 0.96). Clef then decides approve/review/reject → review (0.88). An LLM writes the email asking for the PO.
   - **Weak spots:** long arithmetic chains (e.g. a standard deviation over 400 values "falls over") and multi-step forecasts. "Totalling 40 line items? Extract them and add up in code."
   - Score questions get a separate **confidence**: if "small" and "large" both get high probability, confidence drops.


## Mentioned in the talk
Clef / Clef-flash (Cloudflare, open weights) · Clairic (extraction) · TypeSafe Jev · Qwen3.5-9B · Workers AI (`@cf/cloudflare/clef`) · Hugging Face · clef-finetune · QLoRA · NVIDIA L4 · CFPB complaints dataset (BEE-spoke-data, CC0) · Kahneman *Thinking, Fast and Slow* · Michael Lewis *The Undoing Project* · Cloudflare stack (Workers, Durable Objects, Containers, KV, R2, D1; Kimi, GLM, DeepSeek)
