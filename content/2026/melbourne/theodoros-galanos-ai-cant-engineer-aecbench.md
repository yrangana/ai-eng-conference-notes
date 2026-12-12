---
title: "Your AI Can’t Engineer (Yet)"
speakers: "Theodoros Galanos (Generative AI Leader, Aurecon)"
day: 1
date: 2026-06-03
time: "16:50"
duration: 18
room: "AI Engineering"
summary: "Models still confidently get physical engineering problems wrong, so aecbench builds whole task worlds with tools, verifiers and traces that both test models and feed their training."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/theodoros-galanos.php"
slides: "/2026/melbourne/slides/theodoros-galanos-ai-cant-engineer-aecbench/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Theodoros Galanos", "linkedin": ""}]
---
## Summary
Even with the formula given, frontier models fall back on pre-training or invent missing inputs, and no model saturates aecbench's first release. Theodoros argues trust comes from bindings such as units, standards, sources and review, and that every failure should be traced to the part of the task world that broke, verifiers included. The same pipeline exports datasets for fine-tuning, so evaluation becomes infrastructure.

## Key takeaways
1. **"Engineer" here means physical engineering, and models are out of distribution.** Aurecon has about 4,000 engineers working across Asia Pacific on bridges, tunnels, harbours, airports and data centres, and "none of them does software."
   - On an easy truss problem with every input and the formula given, Grok 4.3 "still missed by about 20%" (slide).
   - Instead of using the formula it "goes back into own pre training knowledge… very confidently gives a result. It's the wrong number."
   - Engineering answers always depend on methods, standards, regions and locations.
2. **Under partial information the model invents the missing number.** In a pedestrian-clearance task the prompt gave the distance but not the walking speed.
   - The model supplied its own speed and gave a different answer on each of three runs.
   - "There is no deception. There is no bad arithmetic… in a space of uncertainty, the model very confidently did the task."
   - He calls this a lack of "metacognitive capacity": models "don't really adjust their behavior during uncertainty and during complexity… They all attack the problem the same way."
3. **"We aren't really measuring models anymore. We are literally building worlds around them."** He built aecbench alongside his day job (harness engineering for real engineering problems).
   - He realised every score sits inside "a whole runnable setup": documents, tools, contracts, verifiers, traces and repair paths.
   - aecbench is meant to be "AI native": it creates and evaluates datasets and post-trains models in a few lines of code, rather than being a static library of solutions on Hugging Face.
4. **In engineering, perfect is a necessity, so trust has to be designed into the task.** No model saturates even the simple first release. On "bounded tasks, structured prompts, near-oracle tools," the best mean reward is 0.888 out of 1, and "this margin is exactly where you find liability and trust issues." Trust comes from bindings around the score:
   - **Unit**: the number has a dimension.
   - **Standard**: the clause can become a check.
   - **Source**: the revision can be checked.
   - **Contract**: the field carries a decision.
   - **Review**: the evidence survives handoff.
   - "A number earns trust only when its bindings survive review."
5. **The task world is a knot.** A task world is defined jointly by inputs, tools, contracts, verifiers, traces and repairs. It is "a knot. It's not a circle": each aspect embeds all the others.
   - "If you are doing harness engineering, you're already doing everything else in the screen. If you aren't, you're not doing it right."
   - Capability is therefore distributed between the model and the world built around it.
   - His example task checks whether the fire-alarm devices on a circuit fit within the power supply. It has inputs, a calculation contract, an answer schema and an explicit verifier.
6. **Scale of the first release.** There are 1,967 mapped tasks across 9 disciplines, with 5 disciplines in the initial release.
   - 184 templates were procedurally expanded into 552 task worlds.
   - These ran with 3 repetitions and 15 models, for 24,840 planned rollouts and about 375M tokens.
   - He said this kind of data "doesn't exist to my knowledge yet" for his industry, and he hopes future tasks will be crowdsourced from a community of peers.
7. **Ask which part of the world failed, not which model is best.** Every run keeps the answer, trace, verifier result, token use and behaviour labels. Example: a GPT-5.2 run scored about 50%, with two of four fields failing, traceable to the exact point in the trajectory. The same zero can have different causes:
   - **Retrieval**: wrong sheet or missing reference.
   - **Grounding**: the answer drifts off the artifact.
   - **Units**: a conversion or binding error.
   - **Standards**: a clause or table misread.
   - **Verifier**: "models said 2.22, the rule wanted 1.90". He found bugs in his own verifiers after the fact.
   - **Output contract**: a field missing or malformed.
   - Evaluation and observability are "not downstream" of building. They sit "at the core of actually doing the task."
8. **One reward number hides the story, and "reward is an engineering artifact."** Grok 4.3 (0.869 consistency-adjusted) narrowly beat Grok 4.2 and was much more token-efficient, a "very concise operator." Kimi K2.6 and DeepSeek V4 were close behind.
   - Re-plotting by tokens, tool calls and cost gives a Pareto frontier. On it, a Flash-tier model scored well at about 8× cheaper than the best model.
   - AEC work is "low volume, extremely high value," though, so teams usually pay for the top end.
   - Rewards carry assumptions, tolerances and blind spots: "audit the reward contract with the same care as the model."
9. **Evaluation becomes infrastructure, and the benchmark becomes the training loop.** The pipeline runs: raw run, verifier result, audit label, rectified score, dataset row, repair target.
   - Five `aec-bench` commands freeze a dataset, export it to Prime Lab environments, generate a training config, train, and evaluate the adapter on held-out templates (327 train tasks, 75 holdout tasks).
   - "My 2020 self trying to fine-tune models on TPUs and JAX would be absolutely mind blown."
   - A first adapter on a small 4B model "did not prove general engineering. It showed workflow learning: more submits, fewer empty failures, higher reward."
   - The point is that fine-tuning was "part of the process from the beginning," not an afterthought. "If our evals don't connect to real problems… or RL environments or post training, then I think they're not complete."
10. **"Capability is something we engineer into these models."** Models "really don't get there on their own." Domain experts have to build the worlds (evals, RL environments, data generation and specialised fine-tunes) for models to engineer in his sense.

## Mentioned in the talk
- aecbench (www.aecbench.com; `aec-bench` CLI), with rollouts on Hugging Face, an arXiv paper and his blog "the harness"
- Prime Lab / Prime Intellect (environment export and post-training)
- Developed with Aurecon and partners Nomic AI
- Models: Grok 4.2 and 4.3, Kimi K2.6, DeepSeek V4, GPT-5.2, GPT-5.5 (used to draw the knot diagram), a Flash-tier model, a 4B adapter
- TPUs and JAX (his 2020 fine-tuning experience)
