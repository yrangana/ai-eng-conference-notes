---
title: "The State of Open Source AI"
speakers: "Raffi Krikorian (CTO, Mozilla)"
day: 2
date: 2026-12-08
time: "09:05"
duration: 18
room: "Keynote"
summary: "Open-weights AI is the web-vs-Internet-Explorer fight again: who gets to say no to what you build. A preview of Mozilla's State of Open Source AI report makes three claims: 1."
topics: ["sovereignty", "routing"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/raffi-krikorian/"
slides: "/2026/sydney/slides/day2-0905-raffi-krikorian-state-of-open-.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Raffi Krikorian", "linkedin": "https://www.linkedin.com/in/rkrikorian/"}]
---
## Summary
Open-weights AI is the web-vs-Internet-Explorer fight again: who gets to say no to what you build. A preview of Mozilla's *State of Open Source AI* report makes three claims:
1. Open models are now good enough that companies are switching, for **economics rather than ideology**.
2. The thing worth keeping is the **record of the work**: the prompts and the traces.
3. Open is **still hard to run**, and that is why people leave.

## Key takeaways
1. **Open weights are taking the growth.** On OpenRouter, **88% of the token-volume growth** between Sep 7 and Nov 22 was open-weight (+101.4T/week open vs +13.6T closed). The open share went 69.8% → 73.0% → **78.5% in November**. Closed volume stayed roughly flat.
2. **Cost gap of 30–50×.** For a long coding session (median, 50+ turns), DeepSeek v4.1 Flash cost **$0.14–0.23** against **$7.51–8.49 on Claude Opus 5.5**, across Hermes Agent, Claude Code and Kilo Code. Brett Taylor says OpenAI's "tokens are better", but at a 30–50× price gap you can simply iterate more.
3. **"Nobody here moved for ideology."** The case studies were about speed, cost and control:
   - **Airbnb:** a fine-tuned **Gemma 4 E2B** answers in a 35 ms median against a 200 ms deadline (frontier APIs took about 900 ms). F1 rose from 0.563 to 0.902 after adaptation, matching the best proprietary model, at about 1% of the cost.
   - **Shopify:** 6.5 s down to 0.87 s.
   - **Revolut:** time to first token 14.26 s down to 1.68 s.
   - **Duolingo:** $0.30 down to under 1¢ a call, a "100×" cut from self-hosting (said on their earnings call). They still pay for a frontier model on the few cases that need one.
4. **The 41-game experiment.** One one-shot prompt asked for a 13-feature HUD game. It ran on 6 open models × 4 harnesses, plus 14 closed runs and 3 controls.
   - At the median, open models built **13/13** features and closed models 12/13. 38 of 41 builds loaded.
   - **gpt-oss-120b never shipped.**
   - Kimi K3 (open, Jul 2026) roughly matched GPT-5.5/Codex (closed, Apr 2026), so open is about "one generation back". GPT-6 Astra is still visibly ahead.
5. **The frontier is jagged.** Open is level or ahead on terminal work (+2.0) and professional documents (−1.2), but trails badly on **repository-scale changes (−17.9)** and **scientific workflows (−30.5)**. For the "80% use case" of running a business, open is as good for a fraction of the cost.
6. **Traces are the IP.** He echoed Satya Nadella: prompts and traces are the work product. From the 41 games he could recover **no cost per build**, token counts from only one harness family, and timings for all but 6 runs. "The harness didn't change whether the game shipped. It changed what record I got back."
   - He builds on the **OpenTelemetry GenAI semantic conventions** (a draft), where prompts and tool I/O are opt-in only.
   - In one Claude Code run, **96% of the input tokens were the harness's own text**: tool definitions 66%, system prompt 30%, the actual task 4%.
7. **Mozilla's tooling for the record:**
   - **Otari** (mozilla.ai): a gateway that records time, tokens and cost per request, and can store no text. That makes it shareable with "an auditor, a regulator, the next team, a vendor".
   - **Morph** (alpha): "Git for prompts". It keeps the session behind each commit and **blocks a merge when the branch scores worse**, for example `cheaper-model 11, main 13`.
   - **Cairn** (Mozilla and Mila): a "LAMP stack for inference" meant to be as easy as apt-get install. Its repo opens this week. It targets the top reasons people quit open models: maintenance (33% vs 23%) and integration (27% vs 16%).


## Mentioned in the talk
Mozilla *State of Open Source AI* report, OpenRouter, Otari (mozilla.ai, otari.ai), Morph, Cairn (Mozilla and Mila), OpenTelemetry GenAI semantic conventions, Hermes Agent, Claude Code, Kilo Code, Codex, OpenCode, Kimi Code; models: DeepSeek v4.1 Flash / v4-pro, Kimi K3 / K3.1 Pro, GLM-5.3, MiniMax-M3, Qwen3.8, gpt-oss-120b, Gemma 4 E2B, Claude Opus 5.5, GPT-5.5, GPT-6 Astra, Gemini 4 Carbon, Muse Wonder.
