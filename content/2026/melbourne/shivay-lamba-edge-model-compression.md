---
title: "Deploying AI at the Edge: Model Compression and Hardware-Aware Optimization"
speakers: "Shivay Lamba (Senior AI/ML Engineer, Qualcomm)"
day: 2
date: 2026-06-04
time: "12:00"
duration: 18
room: "AI Engineering"
summary: "Running models on phones and small devices means trading accuracy, latency, memory and power, with quantization as the biggest single win."
topics: ["sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/shivay-lamba.php"
slides: "/2026/melbourne/slides/shivay-lamba-edge-model-compression/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Shivay Lamba", "linkedin": ""}]
---
## Summary
Shivay Lamba walks through shrinking models for offline edge use: try post-training quantization first and quantization-aware training only if evals break, with pruning and distillation as secondary tools. Optimise for the exact hardware you ship on and for memory bandwidth, using operator fusion and memory planning. Common mistakes are measuring only accuracy, benchmarking on a desktop and optimising before profiling.

## Key takeaways

1. **Why the edge is hard.** Datacenters have abundant memory, powerful GPUs and constant connectivity. Edge devices (Raspberry Pis, phones, laptops) have limited RAM, power and thermal limits, strict latency targets, and often must run fully offline.
   - Offline matters for privacy-sensitive domains such as medical and insurance, where customer data should never reach a server.
   - Lamba was talking about going smaller than "local-first" laptop LLMs (Ollama, Docker Model Runner), down to Raspberry Pi and smartphone scale.

2. **Four constraints, always in tension: accuracy, latency, memory, power.** "Optimizing one usually hurts another. Real engineering is balancing all four."
   - There is no "magic recipe". For some use cases you accept more power draw to get accuracy and latency.
   - Memory budgets are often 8 to 16 GB, and 2 to 3 GB on smaller IoT devices.

3. **Where model size comes from.** Parameters (weights, the bulk of static size), activations (live tensors during a forward pass), the KV cache (grows with context length) and intermediate tensors.
   - Precision drives size: the same model is 4 GB at FP32, 2 GB at FP16, 1 GB at INT8 and 0.5 GB at INT4.

4. **Quantization is "the biggest win in edge AI."** Representing weights (and optionally activations) at lower precision gives smaller models, lower memory bandwidth and faster inference, at some cost in accuracy.
   - Pick the scheme with an accuracy drop your organisation can accept.
   - There are many variants (symmetric/asymmetric; layer-, channel- or group-wise; weight-only vs weight-and-activation), and the right one depends on the architecture (for example mixture-of-experts).
   - PyTorch and ONNX have built-in support.
   - A quantization flow slide ran from W8A8 ("best performance") through W8A16 and mixed precision to float ("best accuracy").
   - His rule of thumb: quantization can take a laptop-class Llama model of about 4B parameters down to roughly 512 MB to 2 GB, small enough for modern phones.

5. **PTQ first, QAT if you must.**
   - Post-training quantization is fast and cheap and needs no retraining, but loses some accuracy.
   - Quantization-aware training simulates quantization during training so the model learns to be robust to it. It keeps the most accuracy but needs a training pipeline and more compute.
   - His practical rule is to always try PTQ first and move to QAT only if the accuracy drop breaks your eval benchmarks.

6. **Pruning and distillation are secondary tools.**
   - Pruning removes weights (connections) or whole units (neurons, convolutional filters) from over-parameterised networks. It predates LLMs (back to AlexNet-era deep learning), but at Qualcomm they have found quantization more effective.
   - Knowledge distillation trains a small "student" to mimic a large "teacher's" responses and output distributions for a domain-specific use case: "Transfer capability without transferring size."

7. **Hardware-aware optimization: "Same model, different hardware, different performance."**
   - CPUs are flexible but have limited parallelism, GPUs give throughput, and NPUs are purpose-built for low-power matrix maths.
   - Optimise for the exact target you ship on, not just NVIDIA CUDA GPUs.

8. **Runtime optimizations, because edge inference is memory-bound, not just compute-bound.**
   - Operator fusion (for example collapsing conv + bias + ReLU into one kernel).
   - Graph optimization (constant folding, removing dead nodes, folding batch-norm into conv weights).
   - Memory planning (reusing short-lived buffers to reduce peak RAM).
   - Kernel selection (for example direct vs Winograd convolution chosen by tensor shape and silicon).
   - The end-to-end pipeline is train → export → distil → quantize → runtime-optimise → deploy.
   - An illustrative benchmark showed roughly 3.5x faster and 5x smaller ("watch the trend, not the exact numbers").

9. **Common mistakes.**
   - Measuring only accuracy.
   - Ignoring memory bandwidth, "often the real bottleneck".
   - Benchmarking on a desktop instead of the target device.
   - Optimizing before profiling: "Profile first. Guess later."

10. **Where it's heading.** Smaller foundation models, better dedicated NPUs, hybrid edge-cloud systems, more multimodal workloads and more private experiences. He recommended trying Gemma 4 as a capable fully-offline model, noting its Apache 2.0 licence.

## Mentioned in the talk
- Ollama, Docker Model Runner (local LLM runners)
- PyTorch, ONNX / ONNX Runtime, ExecuTorch, TensorRT, TVM, Qualcomm QNN
- NVIDIA CUDA; CPU / GPU / NPU targets; Raspberry Pi, OpenCV
- Llama 3 (about 4B example), Gemma 4 (Apache 2.0), AlexNet (historical pruning reference)
- Techniques: PTQ, QAT, W8A8 / W8A16 mixed precision, weight/unit pruning, knowledge distillation, operator fusion, Winograd kernels
