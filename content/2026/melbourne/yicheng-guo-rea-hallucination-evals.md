---
title: "Our AI Hallucinated in Production: How We Fixed It With Evals"
speakers: "Yicheng Guo (Senior Machine Learning Engineer, REA Group)"
day: 1
date: 2026-06-03
time: "15:50"
duration: 18
room: "AI Engineering"
summary: "REA's AI property highlights invented details for about 5% of listings until a three-layer eval system (rules, human labels, an aligned LLM judge) began checking every generation in real time."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/yicheng-guo.php"
slides: "/2026/melbourne/slides/yicheng-guo-rea-hallucination-evals/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Yicheng Guo", "linkedin": ""}]
---
## Summary
The feature summarises a listing into three highlights, and in production it made claims like stone benchtops where the photos showed laminate. The fix layered deterministic format checks, human factual/non-factual labelling, and an LLM judge aligned to those labels that runs in the live pipeline, retrying and then blocking bad output. User-reported hallucinations dropped to zero and engagement rose 10%.

## Key takeaways
1. **The feature: "Property Highlights", an AI summary of a listing into exactly 3 distinctive features.**
   - Each has a title and short description, generated from the listing description text.
   - Motivation: information overload. **Only 15% of users click "Read more"** to expand the text wall, so the important text-only facts were being missed.
   - "On paper it sounds very simple... people in this room might be able to hack together a demo in like ten minutes. And it will look great in your stakeholder meetings. However, when we try to ship this to production, we had more issues than we first expected."
2. **Model choice: third-party API over self-hosting, driven by speed-to-market and cost (early 2025).**
   - They spiked both directions and landed on the **Google Gemini API**. At the time Gemini Flash had just released and was "way cheaper than any other model on the market... even comparable to self-hosting."
   - Explicit caveat: "If we were to make the same decision today... the token price has increased so much, we might make a different decision."
3. **About 5% hallucination rate in front of real users.**
   - The model confidently invented small property details. Canonical example: highlights claimed **"stone benchtops" when the actual listing photo showed laminate**.
   - This surfaced *after* shipping to thousands of users, despite heavy prompt iteration, in-prompt reviews, internal testing and spot checks.
   - "It looked great internally. But it's up until we shipped it to thousands of users that the small edge cases started to surface... we can't just rely on prompt engineering to guard us against hallucination. We need a real, proper evaluation system that is reusable and scalable."
4. **The three-layer eval system (the core of the talk).**
   - **Layer 1, software metrics:** deterministic, rigid rules. Exactly 3 highlights, each within a character limit. Cheap to test, and catches structural failures.
   - **Layer 2, human judge:** they built an internal tool showing description and highlights side by side. Human experts label each highlight **factual / non-factual**, collecting labels.
   - **Layer 3, scalable LLM-as-judge:** once enough labels exist, **align the LLM judge to human judgment** so it makes similar decisions, then replace the human in the loop. "We were able to ship the LLM judge into our real-time pipeline."
5. **Real-time guard with retry-then-block.**
   - On listing upload, highlights are generated and evaluated in real time.
   - If the judge flags a problem, it returns feedback and the generation is **retried multiple times**. If it keeps failing, the highlight is **blocked so the user never sees it**.
   - Hard-block cases are rare, mostly genuinely contradictory listings (for example "title says three bedrooms, description says four, even a human can't tell").
6. **Results: hallucination 5% → 0%, with honest caveats.**
   - "0% hallucination isn't impossible. And you're right, this is only theoretical because we don't know what we don't know."
   - Measured proxy: **zero user-reported hallucinations since rollout.**
   - Plus **+10% engagement** (the feature's business metric: users dwelling on highlights rather than skipping).
   - A **fast, repeatable eval loop gives clear direction for model and prompt iteration** ("every time we change something on the model or the prompt, we can run really quickly through our eval system").

## Mentioned in the talk
- REA Group / realestate.com.au, "Property Highlights" feature
- Google Gemini API (Gemini Flash, early 2025), the chosen production model
- Internal human-labelling tool (description vs highlights, factual/non-factual labels)
- LLM-as-judge aligned to human labels, deployed in the real-time generation pipeline
- No formal papers cited, as this is a practitioner case study
