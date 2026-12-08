---
title: "The State of Linear Attention"
speakers: "Harrison Vanderbyl (CTO, Featherless.ai)"
day: 2
date: 2026-12-08
time: "16:20"
duration: 18
room: "AI Engineering"
summary: "Linear attention layers keep a fixed-size state per sequence instead of a KV cache that grows with every token. That makes very large batches (256 to 8,000) cheap on one GPU."
topics: ["routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/harrison-vanderbyl/"
slides: "/2026/sydney/slides/harrison-vanderbyl-state-of-linear-attention/"
slideCount: 2
partlyFromCaptions: true
links: [{"name": "Harrison Vanderbyl", "linkedin": "https://www.linkedin.com/in/harrison-vanderbyl-83a367167/"}]
---
## Summary
Linear attention layers keep a **fixed-size state per sequence** instead of a KV cache that grows with every token. That makes very large batches (256 to 8,000) cheap on one GPU. It also gives you a new fine-tuning surface: **train the starting state itself**, which costs almost nothing to serve. His pitch is that the "office brain" of many agents on one local box becomes practical once you use these two properties, which the new hybrid models mostly don't exploit yet.

## Key takeaways
1. **Lineage and where models are now.** He grouped the work into three families: state-space (Mamba), RWKV, and GLA/DeltaNet. **DeltaNet / Gated DeltaNet** is the one now used in the big models. The scatter plot covered native linear, native hybrid and converted models. Labelled ones included Kimi K3 (about 3T params), Ling/Ring-2.5-1T, Qwen3.5, Qwen3-Next, Qwen4-35B-A3B, Nemotron 3 Super/Ultra, MiniMax-01, Jamba 1.5 Large, Granite 4.0-H, Falcon-H1, RWKV-7 and Mamba-3 (research).
2. **Converting a transformer is cheap (RADLADS, COLM 2025).** Replace each softmax layer with an RWKV-style mixer, align it layer by layer (100M tokens), distil the whole model (250–700M tokens), then extend the context (100M tokens at 16k). The total is 350–700M tokens, under 0.005% of the teacher's pretraining. Converting Qwen2.5-72B cost **under $2,000 on 8× MI300X (54 h for distillation)**. The result is O(1) memory per token, with no KV cache. These are the QRWKV/"Qwerky" models.
3. **256 agents on one GPU.** Qwen4-35B-A3B (FP8) ran on one RTX PRO 6000 (96 GB). All agents shared a 100,083-token prefix of the vLLM repo, prefilled once in 9 s. Each agent then forks with a fixed GDN state of about 62 MB.
   - Memory used was 32.5 GiB of the 53 GiB per-sequence budget. Private prefix copies would have been 504 GiB, and 1.9 TiB with full attention in all 40 layers.
   - **Decode at batch 256: 82.1 ms/step at about 100k context, against 77.9 ms at 1.6k.** Decode ran at 3,118 tok/s and 1,606 tok/s end to end. Time to first token was p50 about 34 s and max 64 s. All 256 finished in 141 s.
   - It produced 2,470 findings. He called quality mixed: the first 3–5 items per list are strongest, and one spot-checked bug was real. He said it is unoptimised and he sees a 10× headroom from MTP speculative decoding and fused kernels.
4. **State tuning instead of LoRA.** Train only the initial state S₀ of the 30 GDN layers (10 blocks of 3 GDN + 1 attention). That is 15.7M numbers, or 60 MiB per tune. Weights stay frozen, with no optimizer state or grad buffers (about 1–2% extra memory over inference). Serving a tune means copying S₀ into the slot that already exists, so mixed tunes in one batch are free.
   - Cited quality: it beat LoRA by +10.8 pp on HumanEval on Qwen3.5-4B, tied on Falcon-H1-7B, and lost on GLUE in an earlier Mamba study. The attention layers are not tuned.
5. **256 personas demo.** He distilled 371-token persona prompts into states (KL against the prompt-in-context teacher, 8 epochs). With an empty context the answers matched the prompted ones. He showed GPU memory for 256 distinct prompts: **1.9 GiB at 371 tokens, 41 GiB at 8k and 165 GiB at 32k**, against a 37.7 GiB KV pool. 256 LoRAs cost 7.8 GiB extra and 256 state tunes cost 0. All 256 answered in 29.7 s, at about 3,000 tok/s at full batch.
   - Caveat on the slides: stored tunes are about 63 MB each, so the saving is GPU memory and prefill, not disk.
6. **Claimed scope.** The techniques should transfer to trillion-parameter hybrids (Kimi K3, Ling) at batch sizes of thousands, and a state tune is "basically free" to train. The hardware he cited was RTX 6000 Pro-class, which he compared to about four 3090/4090s.


## Mentioned in the talk
- Models: Kimi K3, Kimi Linear, Ling/Ring-2.5-1T, Qwen3.5, Qwen3-Next, Qwen4-35B-A3B, Nemotron 3 Super/Ultra, MiniMax-01/M1, Jamba 1.5, Granite 4.0-H, Falcon-H1, Hymba, Zamba, RWKV-4 to RWKV-7 "Goose", Mamba / Mamba-2 / Mamba-3, QRWKV ("Qwerky"), LoLCATs, Mamba-in-the-Llama.
- Architectures: GLA, RetNet, DeltaNet / Gated DeltaNet / Kimi Delta Attention, S4.
- Papers: RADLADS (arXiv 2505.03005); state-tuning vs LoRA (arXiv 2604.01168); a Mamba LoRA study (arXiv 2410.09016).
- Hardware and software: RTX PRO 6000 (96 GB), AMD MI300X, vLLM (used as the target codebase), MTP speculative decoding, FP8, S-LoRA/Punica (named as the LoRA comparison), CUDA graphs.
- Featherless.ai (inference platform, QR code on the closing slide).
