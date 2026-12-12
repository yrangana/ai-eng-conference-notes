---
title: "What If You Never Needed an API Key Again? Building a Mesh LLM From Spare Compute"
speakers: "Mic Neale (Principal Engineer, Block)"
day: 2
date: 2026-06-04
time: "10:00"
duration: 20
room: "Keynote"
summary: "Mesh LLM pools idle consumer devices into one local, OpenAI-compatible API, so you can run large models without an API key or a datacentre."
topics: ["sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/mic-neale.php"
slides: "/2026/melbourne/slides/mic-neale-mesh-llm-spare-compute/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Mic Neale", "linkedin": ""}]
---
## Summary
Neale argues inference is now the bottleneck and lots of compute sits idle. Mesh LLM splits models by layer across machines, uses speculative decoding to cut round-trips, and prefers racing several smaller models and arbitrating between them, which tolerates internet latency. It ran a roughly half-trillion-parameter model on commodity hardware over Ethernet, though it remains experimental.

## Key takeaways
1. **Idle consumer devices add up to a lot of compute.** "Compute is all around us. It's in this very room … A lot of it's idle."
   - Inference, not training, is now the bottleneck: "you train once and you do a lot of inference over and over," and it's getting expensive.
   - A rough chart put all consumer compute (Apple devices and others) against the 2025 AI-datacentre fleet to show how much capacity sits idle.
   - Mesh LLM tries to pool it.
2. **Four reasons to do it:**
   - **Sovereignty**, meaning choice over where things run: "your data doesn't have to" go down the fibre from Bondi to California.
   - **Zero marginal cost:** "would you do things differently if you had zero marginal cost?"
   - **Model choice:** nobody changes your model without your permission.
   - **A real need he saw while working on Goose:** people in fields like chemical and drug engineering wanted local models but had underpowered laptops.
   - Neale also cites better home and mobile networks, Starlink, and the spread of unified-memory machines. He compares the moment to the '90s move from bespoke Unix boxes (Solaris, E10Ks) to commodity Linux.
3. **For the developer it's one command.** A single app discovers a mesh, joins it, and works out what you can contribute and use.
   - You get a local OpenAI- or Anthropic-compatible API (`localhost:9337/v1`) and a web console (`localhost:3131`).
   - A public mesh exists "just for fun" with "no guarantees" ("This is not a scam"); you can also run or join a private one.
   - The project is on GitHub as `Mesh-LLM/mesh-llm`. Its bluebottle logo is a colonial organism, "itself decentralized and distributed."
4. **The hard problems are trust, efficiency, latency and very mixed hardware.**
   - On hardware variety: a GPU that "just bricks" over a certain temperature, many operating systems, many compile targets.
   - Datacentre inference relies on very fast interconnect such as NVLink, where "ten microseconds is high latency", and unified-memory machines are similarly tightly coupled.
   - A mesh runs over the internet (IP, UDP, QUIC), which "was built for things not to be reliable."
   - So the design has to "build on the strengths and avoid the weaknesses."
5. **The model is split by layers across machines (pipeline parallelism), not by tensors.** Each "stage" is a group of layers.
   - Nodes gossip to agree on a layout based on what each can handle, then download only their pre-computed stage files from Hugging Face, never the whole model.
   - Prefill fans out in parallel and isn't latency-sensitive.
   - In the decode loop, activations hop from stage to stage, so per-hop latency limits tokens per second.
   - On Ethernet (millisecond latency) that is workable, and nodes stay free for other work in between.
6. **Speculative decoding ("drafting") cuts round-trips.** A small, fast, "often wrong" draft model near stage 0 guesses about 8 tokens ahead.
   - The stages check the guesses in parallel while computing the real next token, so several tokens can come out per round-trip.
   - A wrong guess costs only a little compute: "very similar to CPU branch prediction."
   - They built "Skippy", a latency-aware inference layer on llama.cpp, to do this.
7. **Grouping hot experts of a mixture-of-experts model works, but it fails in strange ways.**
   - You can pre-compute the experts that get used most for a domain, put them on one node with the trunk, and route sessions there, so there's no inter-node latency.
   - But without the other experts the model "can inexplicably get really stupid … It will forget what the capital of France is."
   - He suspects users sometimes see this from hosted models that use routing behind the scenes.
8. **His preferred approach is a mixture of agents, which is really a mixture of models.** Many nodes run smaller standalone models.
   - A gateway sends requests to a pool of workers (tool results are handled differently from prompts) and races the models against each other.
   - It then arbitrates: "I sent out three requests, two came back, they agree, that's enough." If they disagree, a stronger model produces the answer.
   - Because no activations travel between nodes, this tolerates latency and failures and "can span internet scale."
9. **The engine watches its own output and asks other nodes for help.**
   - Hooks in the C++ inference engine look for signals such as an entropy spike, which can mean the model is about to hallucinate or is lost.
   - When that happens the node pauses and asks the network "can you check my work here?"
   - This reduces hallucination and repetition loops.
   - All of it is exposed as one "virtual LLM" API.
10. **Results so far.** A roughly half-trillion-parameter model ("probably … Frontier a year ago") ran on commodity hardware over ordinary Ethernet with "really great" throughput, leaving CPU and GPU to spare.
    - Across interstate links tokens per second "drop a lot" but it still works.
    - The project is "very much an emerging and experimental project" with contributors from several companies.

## Mentioned in the talk
- Mesh LLM (github.com/Mesh-LLM/mesh-llm); Skippy (latency-aware inference layer built on llama.cpp)
- Goose (Block's open-source agent project)
- Hugging Face (hosts pre-split model stages); QUIC, UDP, gRPC; NVLink; Cerebras; Apple unified memory; Starlink
- Techniques: pipeline vs tensor parallelism, prefill/decode, KV cache, speculative decoding/drafting, mixture of experts, mixture of agents, entropy-based hallucination detection
- TurboQuant (mentioned as an example of new KV-cache compression work)
- Models shown on the slides: GLM-4.7-Flash, Qwen2.5-3B
- Stratechery, "The Inference Shift" (shown on a slide)
