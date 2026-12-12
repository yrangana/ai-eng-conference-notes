---
title: "Edge AI with Direct Device Control"
speakers: "Jeremy Kelaher (AI Enablement Architect, SBS)"
day: 2
date: 2026-06-04
time: "13:00"
duration: 18
room: "AI Engineering"
summary: "Edge AI is limited mostly by memory and prefill, not token speed, and a small Qwen model on a cheap NPU can still add useful AI to any keyboard and editor."
topics: ["sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/jeremy-kelaher.php"
slides: "/2026/melbourne/slides/jeremy-kelaher-edge-ai-device-control/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Jeremy Kelaher", "linkedin": ""}]
---
## Summary
Jeremy built OniProxy, a device that sits between a real keyboard and mouse and the computer, injecting local AI for chat, shell commands, dictation and translation. Mitigations include preloading models, using the smallest workable quant, short system prompts and single-shot tasks. He used Claude Code to refactor the firmware, which fixed real concurrency bugs but needed instructions to curb over-engineering.

## Key takeaways
1. **Edge AI means "AI systems that do not rely on cloud inference."** Kelaher noted that NVIDIA's latest financial results define "edge computing" in much the same way, as everything that isn't cloud.
   - He was candid that "Edge AI is objectively hard... one of the more difficult engineering disciplines," but "it's become more fun."
   - The core question is which models run well on local hardware.
2. **Memory is the enemy.** His slide: "your biggest enemies are memory capacity, memory bandwidth, memory fragmentation and being 'beyond the CUDA monoculture'." The issues:
   - You quantize by default, and only some quant formats are supported.
   - The KV cache, context window and prefill are tiny.
   - Model architectures are limited (some kernels and "some maths you cannot do on some of this hardware"), so the newest models often won't run.
   - Memory fragments.
   - The token rate isn't the main problem. The prefill lag is.
3. **Mitigations.**
   - Preload models and never unload them (load order can matter).
   - Use the smallest quant that works: INT4 if the hardware supports it, otherwise INT8.
   - Generate short, dynamic system prompts rather than "war and peace system prompts".
   - Prefer single-shot tasks, engineer prompts aggressively, and summarise responses for text chat to manage the context window.
4. **The project: OniProxy, a HID proxy.** It "sits between real keyboards and mice and 'injects' local AI capabilities." It presents itself to the computer as a USB or Bluetooth keyboard and mouse, so it works with any editor (vi, Vim, ed) and with a shell.
   - The hardware is an M5Stack ESP32 module, a separate USB host module, and an Axera AX630C SoC ("very like a Raspberry Pi but with an NPU": 12 TOPS at INT4, 3 GB of inference memory).
   - His advice: use a USB host module rather than the SoC's own port, which your upload tooling needs, and pick hardware with a good support library.
   - He singled out Oleg's USB host library.
5. **Model choice: Qwen 2.5 1.5B, used for what it's good at.** It is well supported on the Axera Pulsar2 toolchain.
   - He prefers Qwen for edge work because it was "designed for it" by Alibaba Cloud, especially for translation and multilingual tasks, rather than shrunk "as a hobbyist exercise".
   - Older Llama models also work and are useful for fine-tunes.
   - His slide said not to attempt the DeepSeek distillation ("waste of time").
   - The limits: a prefill of 128 or 256 tokens and a total KV cache of 1,024 tokens, so "I'm not building a complicated coding agent with this thing."
6. **Capabilities that work on-device.**
   - Chat inside any editor with simple tools (a calculator, a local wiki).
   - A "shell tools" mode, where you say "encode this video to 480p" and it proposes the full FFmpeg command for you to confirm.
   - Dictation, using Sherpa's streaming Zipformer for real time. Whisper is good but has startup and prefill latency.
   - Spell check and translation.
   - An experiment in grounding facts: a downloadable Wikipedia `.zim` file as a deterministic local tool.
   - An example edge tool prompt (`CALC(expr)`, `WIKI(topic)`, "If no data, say 'I don't know'") looks nothing like a textbook function-calling prompt but works well for Qwen.
7. **Porting the firmware with Claude Code: wins.** He moved from PlatformIO on VS Code (chosen over Arduino for VS Code tooling and multi-target dependency management) to Claude Code to refactor an unwieldy codebase before open-sourcing it.
   - The results were better-factored code, better docs, and consistent symbol formatting (no more mixed snake_case and camelCase from copied examples).
   - More surprisingly, it fixed "very severe problems with reentrance" between the device's two cores (an RTOS core interrupting the main loop).
   - It is "really good at understanding and controlling hardware".
8. **Misses, and the instructions he added to fix them.**
   - "Claude loves object theatre" in embedded code that is really singletons over hardware registers.
   - It over-uses anonymous inline callbacks, which leaves a beautiful main loop but an "objectively horrendous" setup function.
   - Its documentation reads "more like Claude's thoughts", which he fixed with the instruction "documentation for deployers and forkers of my code".
   - It also leaves comments about development "phases" that go stale.
   - Heed its warnings: ignore "the code seems to be getting a bit big" and you eventually run out of flash space.
9. **Hardware lessons.**
   - A portable home-lab router (GL-iNet AC1300) saves reconfiguring Wi-Fi on screenless devices.
   - Don't assume you need an edge GPU or TPU: "sometimes what you want is a very nice ARM CPU with a lot of memory."
   - A Raspberry Pi 5 with 16 GB is "one of the only valid use-cases" he sees for that model, for highly quantised and MoE models.
10. **What's next.**
    - OniKB, an open-source AI-powered split mechanical keyboard based on Silakka54, with the module in the middle (a Kickstarter version was shown).
    - B-Roll, a portable production assistant for solo filmmakers.
    - The StackChan robot head.
    - ESPclaw ("claw" functionality for ESP32, to be added to OniProxy).

## Mentioned in the talk
- Hardware: Axera AX630C SoC (Pulsar2 toolchain), M5Stack, ESP32, USB host module (Oleg's library), Raspberry Pi 5 16 GB, GL-iNet AC1300, ARM NEON SIMD
- Models: Qwen 2.5 1.5B, Llama (older), DeepSeek distillation (not recommended), Whisper, Sherpa (sherpa-ncnn streaming Zipformer 20M), YOLO (on the intro slide)
- Dev tools: PlatformIO, Arduino, VS Code, GitHub Copilot, Codex, Claude Code, Unsloth
- Other: Wikipedia `.zim` offline dumps, FFmpeg, Silakka54 keyboard
- His projects: OniProxy, OniKB, B-Roll, StackChan, ESPclaw
