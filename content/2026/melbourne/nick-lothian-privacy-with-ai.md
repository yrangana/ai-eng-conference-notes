---
title: "Having your cake and eating it: An implementation guide for privacy with AI"
speakers: "Nick Lothian (Staff Engineer, N/A)"
day: 1
date: 2026-06-03
time: "13:30"
duration: 25
room: "Leadership"
summary: "Privacy-preserving AI is now feasible, but it means combining emerging techniques like federated learning, encryption, zero-knowledge proofs and private models yourself."
topics: ["safety", "sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/nick-lothian.php"
slides: "/2026/melbourne/slides/nick-lothian-privacy-with-ai/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Nick Lothian", "linkedin": ""}]
---
## Summary
Nick tours six techniques and judges each on what it protects, its trust model and its costs, with production examples like Apple's encrypted photo search and EU age verification. He is sceptical of trusted execution environments on their own. Open-weight models run locally are a practical option, and real solutions layer several technologies based on who you are protecting data from.

Slides: https://privacy-tech-talk-2026.nicklothian.com/

## Framing

- "2026: we can no longer ignore privacy." Consumers' #1 AI concern isn't being hacked. It's *legitimate companies using their data per the terms of service*. That is a different problem from security.
- **You CAN have your cake and eat it now.** Unlike security (mature products), privacy tech is emerging tech that you stitch together yourself, mostly from open-source libraries. Big tech does it, and the barrier is knowledge, not feasibility.
- Every technique is evaluated on the same axes: **Protects / Trust model / Lifecycle stage / Leakage risk / Performance cost**.

## The techniques (his tour)

### 1. Federated Learning: training without centralizing data
- Google GBoard (on-device model plus differential-privacy updates), **EU MELLODDY** (10 pharma companies)
- Healthcare: admission patterns across providers without releasing records
- Risk: gradient-leakage and model-inversion attacks if the coordinator is untrusted. Expensive but possible.

### 2. Multi-Party Computation (MPC): joint compute without revealing inputs
- **Anti-money laundering:** banks jointly detect transaction structuring without sharing customer data
- AdTech cookie replacement (Meta/Google), comorbidity studies, private location sharing (his paper, co-author now at Anthropic)

### 3. Homomorphic Encryption: compute on encrypted data ("only trust the math")
- **Apple Live Caller ID:** encrypted phone-number lookup, server never decrypts
- **Apple landmark photo search:** encrypted nearest-neighbour vector search in production. This means encrypted RAG retrieval exists at scale today.
- Cost: very high performance penalty

### 4. Zero-Knowledge Proofs: prove claims without revealing data
- Proof generation speed is up about 10,000× in 5 years (the crypto industry's contribution)
- **EU age verification:** a single signed mathematical proof ("over 18"), with no identity documents, no birthdate and no unique ID. In his words, "minimizing uniquely identifying data matters because of re-identification attacks".

### 5. Trusted Execution Environments: his sceptical take
- "Failed to live up to the promise." Trust chains signed by hardware vendors are **no longer safe**:
  - The US has used the NSA for commercial espionage (Airbus case), and there are court orders for keys (BitLocker cases).
  - A single key per CPU family is a catastrophic single point of failure.
  - There is a large quantity of bugs, and TEEs are **not quantum-safe and probably can't be**.
- OK as a *supplement*: Signal splits keys across multiple TEEs plus HE; Apple Private Cloud Compute (attested Apple-silicon enclaves, publicly verifiable stack)

### 6. Private Models: run it yourself
- Open-weight models are near frontier. "Elephant in the room: they're Chinese models", and whether that's a problem depends on your circumstances.
- **He wants an Australian provider and named Maincode (Melbourne) as the only local effort he knows.**
- Practical numbers:
  - DeepSeek v4 is roughly between Sonnet and Opus.
  - Quantized on a 128GB MacBook (about $10K), it is usable for one person.
  - About $200K to $300K of hardware gives reasonable sub-frontier business workloads.
- **"Invest in your evaluations."** He benchmarks hundreds of local models. The gap to frontier is real but closing.

## His closing guidance
- Almost all real solutions are **combinations** of these technologies (like security's layered "Swiss cheese" model).
- Start from what problem you are solving and who you are protecting *from*, then pick technologies.
- The deck has a "When to use what" decision table, available from the slides link above.
