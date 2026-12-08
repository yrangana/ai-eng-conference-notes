---
title: "Sovereign AI Across the Stack: From Infrastructure to Inference"
speakers: "Daniel Apps (Head of Solutions, ResetData)"
day: 2
date: 2026-12-08
time: "12:20"
duration: 18
room: "Software Engineering"
summary: "\"Data residency ≠ sovereignty.\" - Residency is where the data and compute physically sit. - Sovereignty is ownership, legal jurisdiction, operational control, technology dependencies, and access to capacity. Under the US CLOUD Act (2018), \"jurisdiction follows the provider, not the data centre\": data held in Sydney by a US-controlled provider can be compelled."
topics: ["sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/daniel-apps/"
slides: "/2026/sydney/slides/day2-1220-daniel-apps-sovereign-ai-acros.jpg"
slideCount: 3
partlyFromCaptions: false
links: [{"name": "Daniel Apps", "linkedin": "https://www.linkedin.com/in/daniel-apps/"}]
---
## Summary
**"Data residency ≠ sovereignty."**
- *Residency* is where the data and compute physically sit.
- *Sovereignty* is **ownership, legal jurisdiction, operational control, technology dependencies, and access to capacity**.

Under the **US CLOUD Act (2018)**, "jurisdiction follows the provider, not the data centre": data held in Sydney by a US-controlled provider can be compelled. As AI becomes **critical business infrastructure**, guaranteed access to capacity becomes a business-continuity issue. Closing line: "Sovereignty is not simply where AI runs. **It's how much control you retain over it.**"

## Key takeaways
1. **The CLOUD Act point.** Providers subject to US jurisdiction can be legally compelled to disclose data in their "possession, custody or control" regardless of where it physically is. Australian region ≠ Australian control. He also cited the identity requirements for frontier access (Mythos and Fable need ID, giving the vendor line of sight down to the end user) and Ukraine's dependency on Starlink as an example of capacity being withdrawn.
2. **AI is becoming critical infrastructure.** Organisations move through four stages: **experimentation → productivity assistants → embedded business processes → critical business infrastructure**. He cited Microsoft's M365 outage about three weeks ago: losing email was bad, but losing AI embedded in core processes, through an outage, a bad deploy, an expired certificate or a policy change that deprioritises you, would be worse.
3. **What his customers ask for:**
   - **Cost certainty:** clarity, consistency, containment, predictability. New models and pricing appear constantly. A "3× faster" model can mean 3× the tokens and 3× the cost for the same task.
   - **Sovereign control:** ownership, jurisdiction, operational independence, **guaranteed access to capacity**. They want assurance they won't be "too far down the food chain" when capacity is tight.
4. **How demand has changed:**
   - About 2 years ago it was infrastructure-led (GPU clusters).
   - Last year it was API-led. Australia is very cloud-centric, so ResetData started offering open-weights inference endpoints.
   - Late 2026 it's **workload-led**: what are you trying to achieve, and what capacity does it need?
5. **Not all inference is the same:**
   - **Human-led** (chat, human in the loop) needs fast time to first token, guaranteed response, and a low **cost per interaction**.
   - **Agentic** workloads need quality of response and a low **cost per outcome**.
   - Serving both well is the infrastructure challenge.
6. **On Chinese open-weights models:** the open-weights market is shifting fast, with labs from France, South Korea and the US, and even OpenAI. In his personal view, the Hugging Face breach story (open models used to defend after closed ones were part of the attack) "completely shifted the narrative" on open weights. You don't need all-encompassing models for every task; smaller tuned or adapted models built for agentic work change how you consume AI.
7. **His five questions for builders:**
   1. Who ultimately controls the AI stack you're building on?
   2. Can you guarantee access to capacity?
   3. What happens when a new model changes behaviour, or geopolitics or policy shifts?
   4. Can you swap models and providers easily (OpenAI- or Anthropic-compatible APIs)?
   5. "Who actually controls the infrastructure I'm building on?"
   - **Q&A:** asked whether hyperscalers count as sovereign, he said no, and repeated Leo's "two doors to the same room" point about multi-cloud resilience.


## Mentioned in the talk
ResetData (sovereign GPU capacity and open-weights inference endpoints) · US CLOUD Act (2018) · Mythos / Fable access with ID requirements · Hugging Face breach · Microsoft M365 outage · Starlink and Ukraine · OpenAI- and Anthropic-compatible APIs.
