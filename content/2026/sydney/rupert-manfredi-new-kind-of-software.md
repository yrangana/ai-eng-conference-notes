---
title: "It's Time for a New Kind of Software"
speakers: "Rupert Manfredi (Head of Design, Telepath)"
day: 2
date: 2026-12-08
time: "10:05"
duration: 18
room: "Keynote"
summary: "The app (a fixed bundle of interface, behaviour and data, designed in advance for the \"average\" user) is a design decision that now holds users back. Both reasons for it, that computers only do what they're programmed to do and that programming is expensive, no longer hold."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/rupert-manfredi/"
slides: "/2026/sydney/slides/day2-1005-rupert-manfredi-new-kind-of-so.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Rupert Manfredi", "linkedin": "https://linkedin.com/in/rupertmanfredi"}]
---
## Summary
The app (a fixed bundle of interface, behaviour and data, designed in advance for the "average" user) is a design decision that now holds users back. Both reasons for it, that computers only do what they're programmed to do and that programming is expensive, no longer hold. Manfredi's alternative to "delegate everything to a superintelligence" is generated software that users shape themselves, with the interface, data and agents all malleable.

## Key takeaways
1. **Apps average out your users.** Designers distil many different problems into one shipped product, so it fits no one. Ordinary users also only think of what a computer can do as "what an app lets me do". Chat was the first intent-based software, but an agent still ends up tethered to apps through their connectors and loses rich, direct-manipulation UI.
2. **Telepath's "Television"** is the interface layer pulled out of apps. Any agent (slides show Claude Code, Codex, Pi) writes small web-code bundles into it: artifacts, channels, a JSON store, components and templates. The agent replies in software, not text. User quotes on screen include "I've told my agent to stop cluttering the chat with tables. Just use television." Uses range from project tracking to running whole companies on dashboards.
3. **Three ways to generate a UI, with trade-offs:**
   - **Direct code:** the full flexibility to solve any task, but slow, unpredictable and hard to constrain. The demo was a dinner-party planner.
   - **Composed from a component bucket:** this used OpenAI's decisions API with JSON Render, with 17 parts. It takes under a second and is consistent, but you're stuck when the need falls outside the bucket.
   - **Raw pixels:** the Flipbook tool. It is free of code and free-form, but slow and hard to steer, with "terrible UX".
   - Television mixes preset components, free-form code and saved templates.
4. **Decouple data from view.** In the demo, one national-parks dataset renders as a table, map or timeline. Dragging a friend's AFL trading-card view onto the data made the model work out the binding on the fly. The claim is that the data model is itself a personal interface, and that LLMs are good at gluing the two together.
5. **"Lotus" is an internal environment with no apps**, only data, interfaces, tools and agents. Examples: "Pulse", a message board that auto-clusters shared research links into tracked topics and is multiplayer, and a "themes" layer above the issue tracker that no off-the-shelf app gave them. Open questions he listed:
   - What replaces the app as a metaphor?
   - How do you steer the system beyond prompts?
   - How do you balance flexibility against predictability?
   - How do you package and share software that lives inside your own system?
   - He named AT Protocol "spaces" (private data), Iroh (peer-to-peer connectivity) and open models as enablers.


## Mentioned in the talk
Telepath, Television, Lotus (internal), Pulse; Claude Code, Codex, Pi; OpenAI decisions API, JSON Render; Flipbook; AT Protocol spaces, Iroh; ChatGPT and Claude apps.
