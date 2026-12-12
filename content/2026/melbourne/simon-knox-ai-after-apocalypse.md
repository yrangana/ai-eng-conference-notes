---
title: "AI After an Apocalypse"
speakers: "Simon Knox (Computer Programmer, apartments.com.au)"
day: 2
date: 2026-06-04
time: "15:20"
duration: 18
room: "Software Engineering"
summary: "Cloud AI can disappear through outages, lockouts, price or sanctions, so learn one local model runner, run small models first and escalate to the cloud only when needed."
topics: ["sovereignty"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/simon-knox.php"
slides: "/2026/melbourne/slides/simon-knox-ai-after-apocalypse/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Simon Knox", "linkedin": ""}]
---
## Summary
Knox points to patchy connectivity as normal and urges simple, repairable tools you can fix yourself. He recommends picking one runner such as llama.cpp, choosing models that fit your laptop like small Qwen or Gemma, and using an adviser loop that retries locally before escalating. He also covers disk-space traps, running a model at home, and linking devices without upstream internet.

## Key takeaways

1. **"*An*" apocalypse, not "*the*" apocalypse.** This is not about doomsday prepping. It's about what happens when the cloud AI you depend on goes away.
   - Simon sorts problems into two groups: ones worth worrying about, and ones that are "too bad or not our problem".
   - A single request travels through a cell tower, servers, "under the ocean" and other data centres before it reaches an agent. Any step can fail.
   - The model provider could block you or get "prohibitively expensive", you could lose your phone or be locked out of your login, a government could demand ID, or a country could be banned or hit by sanctions.
   - "None of that happens in your bubble. In your bubble, you're safe."

2. **Why it matters: patchy connectivity is normal.**
   - Simon grew up in country Victoria with no phone reception, and his parents now use satellite internet.
   - Melbourne trains have dead spots, and "we still just don't have apps that are built for this": streaming responses get cut off and break.

3. **Keep tools simple and repairable, because you have to fix them yourself.**
   - His first tip is to "pick up a damn book".
   - He carries the 2004 *Linux Pocket Guide* (Daniel Barrett) to learn the shell commands he used to approve without reading when an LLM ran them.
   - Choose tools you can change or fix when they break.
   - He likes that modern AI tooling (memories, skills, plugins, workflows) has become "everything is just files" that you can open and read.

4. **Pick one local LLM runner and learn it.** Options:
   - **GUIs:** LM Studio, Unsloth Studio, and a new one he called Odysseus. GUIs are the easiest start, but they "randomly break": his LM Studio window no longer opens and he can only reach it through the CLI.
   - **CLIs:** his favourite is **llama.cpp** (installed via `brew` or llama.app). Simon Willison's **`llm`** tool with `llm-mlx` or `llm-ollama` suits Python and uv users, and **mlx-lm** is a separate project.
   - "Pick a thing and use it." You don't want to be "reading the handbook when [the] real apocalypse scenario happens".

5. **The harness matters less than the runner.**
   - He mentioned **Pi** and **OpenCode** as easy to modify.
   - Point the harness at the local server instead of the cloud.

6. **Watch your disk space.**
   - Testing models filled his drive: the slide showed about 4 GB free of roughly 500 GB, and file sync and other apps quietly stopped working.
   - Models increasingly share the Hugging Face cache, but small web apps that each download their own voice or ML model can add up to "400 gig of model files".
   - If your web app downloads a model into someone's browser, be careful with their storage.

7. **Choosing a model for a laptop.**
   - **llmfit** (and similar online lists) tells you what fits your hardware.
   - Small **Qwen** models are "pretty great": the 3.5 family up to **27B** runs on a 32 GB laptop, and 4B and 7B models are "ample for a lot of stuff".
   - **Gemma** is useful because it takes images. Image and audio input is what made local models appealing to him ("I got tired of typing").
   - Small reasoning models can "get stuck in little loops of self doubt".

8. **Local first, with escalation (the "adviser loop").**
   - Try the small local model and retry up to three times. If it still fails, escalate to a bigger model, which can be a cloud call.
   - **llama-swap** lets you switch between local models.
   - On the train this means most work runs locally, and the rare cloud calls work during "the like 30% of the trip that I actually have internet".

9. **Owning your data and running a "cloud at home".**
   - He suggests frontier models may be better partly "because we've been feeding them all our secrets and hopes and dreams for years".
   - Instead, he runs a larger model on a home machine (laptops get hot and loud with LLMs on your lap) and uses disposable dev containers for safety.

10. **Connecting machines with no upstream internet.**
    - **Chained QR codes** do the key exchange between two devices on the same LAN without a signalling server. He sent several kilobytes this way.
    - **Wi-Fi HaLow** links extend a home LAN to "a few 100 meters" or up to about a kilometre with line of sight.
    - **LoRa** radio meshes were the next idea ("LoRa for LoRA"). He stopped there because Australian radio use needs a licence.

## Mentioned in the talk
- *Linux Pocket Guide* (Daniel Barrett, O'Reilly, 2004)
- LM Studio, Unsloth Studio, Odysseus
- llama.cpp and llama.app, `llm` with `llm-mlx` and `llm-ollama`, mlx-lm, uv, Ollama
- Pi, OpenCode (agent harnesses)
- Hugging Face cache, llmfit, llama-swap
- Qwen 3.5 (up to 27B), Gemma
- Dev containers
- Wi-Fi HaLow, LoRa
