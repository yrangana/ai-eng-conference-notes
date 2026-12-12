---
title: "Panel: Governance & Ethics"
speakers: "Andrew Murphy (CEO, Debugging Leadership); Aubrey Blanche (Founder, The Mathpath); Hamish Songsmith (Founder, ryora.ai); Nick Lothian (Staff Engineer, N/A)"
day: 1
date: 2026-06-03
time: "14:00"
duration: 25
room: "Leadership"
summary: "AI ethics works when it becomes structured decision making that engineers can verify, not principles that sit in Confluence, and adoption speed should match the use case."
topics: ["sovereignty", "people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/aubrey-blanche.php"
slides: "/2026/melbourne/slides/panel-governance-ethics/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Andrew Murphy", "linkedin": ""}, {"name": "Aubrey Blanche", "linkedin": ""}, {"name": "Hamish Songsmith", "linkedin": ""}, {"name": "Nick Lothian", "linkedin": ""}]
---
## Summary
The panel covered bringing under-represented voices into governance, the case for more Australian models, and moving from moral vibes to ethical frameworks with stated trade-offs. Panellists called go-fast-or-fall-behind a false choice and discussed conscientious objection to AI at work. They named common rollout mistakes: assuming one compliance exercise covers everything, making productivity the goal, and following the latest trend.

## Key takeaways
1. **Getting under-represented voices into AI governance (Blanche).**
   - Her track record: Atlassian went from 6% to 17% women in engineering, and Culture Amp reached 32% female engineers. "So don't tell me it's impossible."
   - Ethics and governance people skew "more female, more queer, and more brown" and get less intellectual respect than coders.
   - Her ask to technical people is to "open a door and pull up a seat": bring them in early, steer discussion back to the ethical point, and enforce idea attribution ("Hey, John. I'm so glad you agree with Aubrey").
2. **Model bias and the case for Australian models.**
   - Murphy (AI health tech) described evals where one provider's model stopped producing output on gender-affirming care and another's on "Beijing in June 1989".
   - Lothian argued against a single government "Australian model" and for *more* Australian models. Diversity is a strength, as with ensemble methods.
   - He also warned that restricting training on Australian data risks "losing Australian culture."
   - Maincode (Melbourne, training on AMD hardware) has opened a beta sign-up for its Matilda model.
3. **Local values vs universal engineering discipline (a "Marvin" question).**
   - Blanche: "good engineering should be an enabler for good ethics". Good engineering is what makes local values enforced and useful.
   - Songsmith: you need "a mechanism to verify" that intended values are actually being followed, using lightweight frameworks customised to the organisation's or nation's needs.
4. **"Vibe ethics" vs structured ethics.**
   - Lothian gave the example of a 1960s to 1970s Hong Kong governor who refused to collect economic data so he wouldn't just optimise what's measurable: "Can you measure ethics?"
   - Blanche: "morality is more vibes... ethics is about structured decision making, which is something engineers are actually really exceptional at."
   - Responsible-AI principles often "sit in Confluence and do jack shit." The discipline is moving "moral vibes into ethical frameworks" and stating the trade-offs you accept. Engineers already have "80% of the skills." She cited *The Ethical Algorithm*.
   - Lothian added that differential privacy gives a *quantifiable* privacy-loss measure for exactly these decisions.
5. **"Go fast or get left behind" is a false binary.**
   - Songsmith called the economy "K shaped": fast movers have "a lot of blind acceptance of risk" and need governance tooling, while timid organisations need to start experimenting and "accept the risk of the unknown."
   - Blanche: "there's not nothing and sprinting." The Ethics Centre's six-month adoption plan starts with governance but allows sandboxed play straight away ("go for a jog... in six weeks, you'll get to sprint").
   - Safe speed depends on the use case. Health care is not calendar scheduling.
6. **Conscientious objection to AI at work.**
   - Blanche advises clients on opt-out policies and expects regulation in this area. Quoting Dr Simon Longstaff, conscientious objection "doesn't exempt you from repercussions".
   - Manage by outcomes, not task lists. Someone who opts out but still hits their outcomes is fine. Someone who can't meet role outcomes without AI raises a capability question, and reasonable-accommodation law already exists.
   - For government clients, a job change of more than 10% triggers labour consultation.
   - Most companies lack clear job descriptions and objectives, so "improve your people governance systems" too, because these are sociotechnical systems.
7. **Are AI labs investing in privacy? (Lothian.)**
   - Mostly not. OpenAI has released PII-redaction models. DeepMind/Google and Meta have done federated-learning work, mostly in ad tech and often driven by regulation.
   - He has "not seen anything from Anthropic" here.
   - Chinese labs ship open weights (with "mixed" motives), and Google's Gemma small models are very good.
   - He has built a data-engineering platform that runs entirely in the browser on browser-based models, so no data goes to the cloud.
8. **Gated frontier models (Mythos / Glasswing).**
   - Blanche sees gating as mostly economic: higher-order models go behind paywalls "to figure out how to pay for the data centers", and ethics is "not the primary motivator."
   - Murphy recalled OpenAI's "too powerful to release" GPT-3 delay.
   - Lothian is concerned about "limiting intelligence to approved people", although "the problem is the insecure software, not the model that's finding it." He also asked what Australia does if it isn't on the approved list "from China and from America."
   - Open-weight models trail by roughly 3 to 9 months, but whether that gap is growing or shrinking is disputed: "we don't know how high the roof is."
9. **The most common rollout mistake (closing round).**
   - **Songsmith:** naivety about risk. Organisations apply ISO 42001 to one implementation and assume it covers every other use in the organisation.
   - **Blanche:** making productivity or efficiency the *objective* rather than a tactic. It scares staff (psychosocial-risk litigation), and because productivity is measured by output, "you create a lot of slop". Lead with customer value or mission impact instead, and stop token-maxing.
   - **Lothian:** "vibe based rollouts" of "whatever they saw yesterday on Twitter", or at the other extreme "rolling out Microsoft Copilot and thinking you've got AI."

## Mentioned in the talk
- OpenClaw (Murphy's "Marvin" agent)
- Maincode and Matilda (Australian model, beta), AMD, NVIDIA
- OpenAI (PII-redaction models, GPT-3 release delay), Google DeepMind, Google Gemma, Meta, Anthropic, Grok
- Mythos, Glasswing (gated model access)
- ISO 42001, differential privacy, federated learning
- *The Ethical Algorithm* (book)
- The Ethics Centre, Dr Simon Longstaff
- Microsoft Copilot
