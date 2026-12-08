---
title: "Sovereignty Is an Inference Problem"
speakers: "Leo Borges (Chief Engineer, GenAI, Commonwealth Bank; ex-Optus)"
day: 1
date: 2026-12-07
time: "13:00"
duration: 18
room: "Leadership"
summary: "\"Where a model runs and who controls it are two different things.\" A frontier model hosted in Sydney is \"a tenancy, not sovereignty.\" Three kill switches sit outside your control: 1. Government, e.g. a US directive. 2."
topics: ["sovereignty"]
highlight: true
officialPage: "https://webdirections.org/ai-engineer/speakers/leo-borges/"
slides: "/2026/sydney/slides/day1-1300-leo-borges-sovereignty-is-an-i.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Leo Borges", "linkedin": "https://www.linkedin.com/in/theleoborges/"}]
---
## Summary
**"Where a model runs and who controls it are two different things."** A frontier model hosted in Sydney is **"a tenancy, not sovereignty."** Three kill switches sit outside your control:
1. **Government**, e.g. a US directive.
2. **Vendor commercial**, e.g. access terms.
3. **Vendor safety policy**, e.g. refusals.

Running two providers of the *same* model (Claude via Anthropic and Bedrock, or GPT via OpenAI and Azure) is **"two doors, one room."** It covers outages, but not a directive or a refusal. The exit strategy is **open-weights models plus your own evals**.

## Key takeaways
1. **The 2026 timeline as he told it:**
   - June: Anthropic shipped Fable 5 and Mythos 5 (Mythos is cyber-focused, with fewer guardrails). Days later, a US Commerce directive cut access for everyone outside the US.
   - Access came back with conditions: pre-release government access, jailbreak reporting, and a shared standard across US labs.
   - OpenAI's GPT-5.6 (July) went through the new review framework, with about 60 pages of findings withheld for national security.
   - Since October, Australian organisations can *apply* for Mythos access. That needs government ID, a description of the security work, mandatory data retention and a US government assessment, and Anthropic "may review, narrow or withdraw access at any time".
2. **Refusals are a kill switch too.**
   - Opus 5.5 refused a security review of his own open-source credential-broker library and handed it to Opus 4.8 instead.
   - GLM 5.3 did the review and found a high-severity bug. Opus 5.5 then happily *fixed* it and found another. "Find the hole → refused; fix the hole → bonus fix."
   - Hugging Face hit the same wall doing forensics after an OpenAI agent got into its systems in July, and also used GLM.
3. **Building *on* a model** (your product needs the LLM). His case study was a personal "chief of staff" agent for a few hundred users. He'd already put an **AI gateway** in front of the models. He wrote **evals first** (inbox triage, skill selection, credential handling), then switched from Sonnet/Haiku to **GLM 5.2 via DeepInfra**:
   - Tool calling needed fixes to prompts and tool descriptions.
   - Once the evals passed, he switched: **about half the cost despite more tokens, and no user complaints**.
   - Limits he stated himself: not a benchmark, small n, no latency data, not frontier parity. Most tasks don't need the frontier.
   - "The model was a config line. **The evals were my exit strategy.**"
4. **APRA's industry letter** classes this as a **sovereign access risk**: critical processes that depend on a frontier lab exposed to outages, cyberattacks or foreign policy. Very few entities had **tested** their exit strategy.
5. **Building *with* a model** (coding agents):
   - Claude Code went down twice on 13 Nov. His two scenarios: "Tuesday 10am: how many engineers go to the beach?" and "2am mid-incident with no tools."
   - **Revolut** moved about 2,000 engineers to **GLM on 56 dedicated B200s**. Their bill dropped about 10×, and frontier models are now used "as exception". "Open weights fix the beach."
6. **At country level:**
   - An agent found unlisted Medicare statistics on 18 Jun, and Canberra only learned on 10 Sep via an email to a public mailbox: **84 days**.
   - The **AI Standards** of 10 Nov put **6 obligations on the labs while they're here, and 0 on what we run if they leave.** Parliament has asked for the other half: reserve compute, sovereign procurement and early model access.
   - Trump threatened a "tremendous tax" on US companies building data centres abroad.
   - Firmus built its Eastern Creek data centres for OpenAI as anchor tenant (on Australian soil, running US models), then pulled its IPO and is moving its NVIDIA chips to Batam.
7. **What to do: supply follows demand.** "Every workload you route to dual control is a demand signal; that's how the shelf gets stocked."
   - **Hyperscaler, per token:** Bedrock Sydney has GLM-5 **in-region**, but GLM-5.3 and Kimi K3/K3.1 run **offshore**. **"Global" ≠ Australia.** Check whether you're using global or local inference.
   - **Australian, per token:** Macquarie, Maincode (its "Matilda" model is fine-tuned on Kimi K3), SCX.ai, ResetData.
   - **Your own weights, hosted here:** Azure, Google Cloud, Sharon AI.
   - **Sovereign homework when you use open weights:** pinned hash, licence, your own evals, backdoor scan, and **egress denied by default** (he'd apply that to any model).


## Mentioned in the talk
Opus 5.5 / 4.8 · Fable 5 / 5.1 · Mythos 5 (Cyber Verification Program) · GPT-5.6 · GLM 5.2 / 5.3 / GLM-5 · Kimi K3 / K3.1 · DeepInfra · AWS Bedrock (ap-southeast-2) · Azure · Google Cloud · Sharon AI · Macquarie · Maincode (Matilda) · SCX.ai · ResetData · Firmus · APRA industry letter · Australian AI Standards (Nov 2026) · Revolut (GLM on B200s) · Hugging Face incident · Cohere report (egress).



## Ending (recovered from the collector's raw live captions; the venue archive cut off here)
- **Sovereign homework, continued:** egress should be denied by default for *every* model, not just open-weights ones (he cited a Cohere report). Many open-weights models are currently of **Chinese origin**. "That doesn't mean they can't be used; it means extra due diligence."
- **Four questions to take back to your organisation and leaders:**
  1. **Who controls the weights?**
  2. **Who controls the inference?**
  3. **Who controls updates to the model?** Models can change under your feet behind the same API.
  4. **Who controls continued availability?**
- Closing line: "Where a model runs and who controls it are not the same thing… it turns out my closed model had a kill switch in it all along. It just wasn't mine."
