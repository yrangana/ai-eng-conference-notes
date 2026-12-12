---
title: "Designing Inference-Native Systems"
speakers: "Sajjad Kamal (CEO, OnSet Health)"
day: 2
date: 2026-06-04
time: "13:40"
duration: 18
room: "Software Engineering"
summary: "Instead of bolting chatbots onto old apps, build new systems around user decisions and intent, with loops that update their beliefs and verify results."
topics: []
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/sajjad-kamal.php"
slides: "/2026/melbourne/slides/sajjad-kamal-inference-native-systems/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Sajjad Kamal", "linkedin": ""}]
---
## Summary
Sajjad Kamal says the unit of software is shifting from files, pages and apps to decisions. He proposes an intent, context, action, reconciliation and verification loop in place of CRUD, interfaces generated on the fly, and observability data reframed as user intent. His surgical documentation example turns spoken notes into structured output that once took two people two days.

## Key takeaways
1. **TL;DR in three lines: "Don't build a chatbot. Start greenfield. Design around decisions."**
   - Bolting a chatbot onto an existing app is like moving the Titanic.
   - Use "speedboats" instead.
2. **From certainty to probability.**
   - "For the last seventy years we've built software with certainty at its core. In the next seventy years, we're gonna have to deal with probability."
   - Software runs `if age > 18: approve() else: reject()`, whereas humans observe, update beliefs, decide and act, and sometimes bend the rule.
3. **Standing on HCI legends.**
   - Vannevar Bush (1945, **Memex**: knowledge amplification)
   - J. C. R. Licklider (1960, **Symbiosis**)
   - Douglas Engelbart (1962, **Augmentation**)
   - Alan Kay (1972, **Dynabook**: personal intelligence)
   - Today, "let alone partnership, we're debugging minified JavaScript code" and navigating documentation. Inference is the first real glimpse of what they imagined.
4. **The abstractions have changed.**
   - The PC era's unit was files, the web era's pages, mobile's apps and cloud's services. **The inference era's unit is decisions.**
   - The maths moves from boolean logic, set theory, state machines and relational algebra to embeddings, vector spaces, matrix multiplication, probability distributions and belief updates.
   - Interfaces move from hand-drawn, pixel-perfect screens (Figma) to **intent**.
   - In healthcare, the patient's intent is "I just want my knee pain relieved" so they can play golf at the weekend, not to click through six screens.
5. **"Infer" defined.**
   - "To take signals, form an understanding, and decide what to do next."
   - That is input → process → output plus a **belief update**.
   - An inference-native system updates its beliefs (ideally on its own), decides on the user's behalf, and acts.
6. **New primitive: ICARV replaces CRUD.**
   - The loop is Intent → Context → Action → Reconciliation → Verification. Verification closes it by confirming the job got done to the user's liking.
   - "How difficult is it to put together a CRUD app with a Claude or a Codex session?" CRUD alone no longer cuts it.
7. **The three Cs.**
   - **Composable:** no more prescriptive, hand-drawn UIs. Interfaces generate on the fly, or the app is headless and no two users see the same thing. Claude and OpenAI's apps already mix text, editors and tables.
   - **Cognition:** "Don't Make Me Think". Put the cognition in the tool. OnSet's clinical scratchpad lets surgeons dump free text for a surgery template (for example "Lap Chole Template") and get a structured, formatted PDF at runtime. That used to take two people two days.
   - **Compound creativity:** early mobile had "I Am Rich" (an app that just glowed red) and websites squeezed into apps. Uber rethought the experience around GPS. Chatbots bolted onto apps are today's glowing red light.
8. **"User Stories are the new Database."**
   - Traditional software stores records, tables and rows. Inference-native software stores goals, intentions, decisions and narratives.
   - His "back door" to capturing them is to **turn observability into intent**. OTel (traces, metrics, logs, profiling), Langfuse, PostHog and ClickHouse together form a "narrative stack".
   - "User clicked button" becomes "user attempted to schedule surgery / submit a payment claim / relieve knee pain."
9. **Lower the latency: from Jira to runtime.**
   - The old flow was user story → Jira → engineer → code → deployment. In the new one, intent is served at **runtime**.
   - In healthcare, software feedback loops of six years are "not uncommon", and "that world cannot exist."
10. **OnSet Health example and design principles.**
    - For surgeons, a notoriously hard group to win over: the surgeon speaks, and the system listens, extracts the procedure, updates its beliefs (a per-surgeon memory index), suggests billing, verifies and learns.
    - The goal is a relieved patient. Today one surgeon relies on six human admin staff.
    - Design around **decisions, goals and feedback loops**, not screens, forms and CRUD. "Design Sprints ought to be reimagined."
    - The next generation of software emerges from composable cognition, shared memory (app-level plus per-user, where "n equals one" matters), decision engines and, ultimately, "human-machine symbiosis."

## Mentioned in the talk
- OnSet Health (Care Console, clinical scratchpad)
- OpenTelemetry, Langfuse, PostHog, ClickHouse ("narrative stack")
- Claude, Codex, OpenAI, Figma, Jira
- Memex (Bush), Symbiosis (Licklider), Augmentation (Engelbart), Dynabook (Kay)
- *Don't Make Me Think* (book), Google design sprint, "I Am Rich" app, Uber
