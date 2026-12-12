---
title: "Three Lanes Below One Millisecond: A Rust SDK for Gemini Live"
speakers: "Vamsi Ramakrishnan (AI Lead Engineer, APAC, Google Cloud)"
day: 1
date: 2026-06-03
time: "11:00"
duration: 20
room: "Keynote"
summary: "For voice agents the latency budget is the architecture, so the real-time audio path belongs in Rust while Python handles research, evals and batch work."
topics: ["structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/vamsi-ramakrishnan.php"
slides: "/2026/melbourne/slides/vamsi-ramakrishnan-rust-sdk-gemini-live/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Vamsi Ramakrishnan", "linkedin": ""}]
---
## Summary
Audio frames arrive every 20ms and voice users forgive no delay, so Ramakrishnan rebuilt Google's ADK in Rust for the hot path. It runs contact centres handling about a million outbound calls a day in Indian languages. He also handles deterministic conversation steps, such as compliance consent checks, with state machines and regex instead of an LLM.

## Key takeaways
1. **"The latency budget IS the architecture" for voice agents.** Audio frames arrive every 20ms (50 per second), with one round trip per frame and no slack.
   - With text agents the user is reading and the model is thinking. Voice has **zero UX forgiveness**, so the runtime language matters.
2. **Python ADK is fine, just not on the real-time hot path.** The division of labour:
   - Python: exploration, notebooks, research, evals, batch work, ecosystem breadth.
   - Rust: the millisecond-budget audio path.
   - He rebuilt Google's ADK in Rust for this.
3. **Production scale proof:** about 1M outbound and 100K+ inbound calls a day, from contact centres operating in vernacular Indian languages. These are demanding, real deployments.
4. **You don't always need the LLM in the loop.** State machines and regex handle deterministic conversational segments (for example debt-collection compliance: "repeat to consent" verification).
   - "A regex of a million patterns can do what a small capable LLM can do" on the transcript, with zero latency cost.
   - This echoes the day's recurring theme: determinism where possible.
5. **Frontier-lab SDKs lack deterministic control loops** (DAG-style "these 3 steps before step 4") because they haven't seen customers at this scale yet.
   - "It's the Wild West; eventually these capabilities get absorbed back into the product."
6. **Open source:** the repo is shared (Apache 2.0, and it will stay Apache 2.0), and he is looking for contributors.
