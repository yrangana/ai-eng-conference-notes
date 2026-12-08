---
title: "Robot Kintsugi: The Art and Design of Reengineering Old Hardware"
speakers: "Martin Kemka (engineer and designer, MLAI community, Melbourne)"
day: 2
date: 2026-12-08
time: "13:40"
duration: 18
room: "Research"
summary: "Old consumer robots whose cloud services were shut down can be revived with coding agents and cheap tooling, in the spirit of kintsugi: show the damage and the history instead of hiding it. His biggest finding was that the real loss is the engineering research and design intent behind the products, not the broken hardware, and that agents plus archived docs let you recover and build on it."
topics: ["evals"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/martin-kemka/"
slides: "/2026/sydney/slides/day2-1340-martin-kemka-robot-kintsugi.jpg"
slideCount: 2
partlyFromCaptions: true
links: [{"name": "Martin Kemka", "linkedin": "https://linkedin.com/in/mkemka"}]
---
## Summary
Old consumer robots whose cloud services were shut down can be revived with coding agents and cheap tooling, in the spirit of kintsugi: show the damage and the history instead of hiding it. His biggest finding was that the real loss is the engineering research and design intent behind the products, not the broken hardware, and that agents plus archived docs let you recover and build on it.

## Key takeaways
1. **Hardware was the hard part.** He first tried Sony AIBO dogs (ERS-7, about 23 years old; ERS-1000, about 8 years old). They have no USB and unsupported Wi-Fi. The ERS-7 needs a discontinued memory stick (about A$350 on eBay) plus a reader (about A$430). He gave up on them, and tracking the robots down on Facebook Marketplace and eBay was a journey in itself.
2. **Jibo was the pick.** It was a social robot from around 2016-17, cut off from its cloud in 2019, so it was "dead on arrival". He found one at an op shop with its full box and, importantly, a USB port.
3. **Loop 1, robot access, with "life as an eval".** The cycle was direction, attempt access over USB, a webcam photo of the robot, then a check for a green tick or a terminal. The result was summarised, a deep-research sub-agent wrote to a "docs and traces" long-term memory, and the loop repeated. The eval is a real-world action, not a software test. His prompt persona was the "ultimate hype man" ("never give up, I believe in you"). Runs lasted 12-14 hours across several frontier models (he was blocked by some) and local models without safeguards. Terminal access took about five days. He stressed it was a private experiment, not a security exercise.
4. **Loop 2, UI design with a "voice complaint" eval.** He built the OS UI while running local Whisper and giving live spoken criticism ("this is not good at all") as the end user, the opposite tone to loop 1. Updates were pushed over Wi-Fi in near real time. The finished features were:
   - a clock with touch-selectable themes
   - weather
   - ASCII art and animations
   - camera feeds streamed to the web
   - hand tracking that drives the servos
   - IKEA Home / Matter integration for lights and temperature, air-quality and motion sensors
5. **The reframe: docs and traces are the point.** Deep research over the Jibo revival wiki, the Discord and engineers' write-ups showed how much design intent had gone into the original: chipset choices, interaction design, early 2013-14 prototypes and MIT Media Lab's Nexi (2008). His line was that "losing research and engineering is the real damage". Mending means building on that knowledge, which is unlike usual software work where you start from user requirements.
6. **Where it's heading.** More Jibo repos and a drop-in cloud replacement now exist. He said a frontier model painted the Golden Gate Bridge on a cheap open-source SO-101 arm (a few hundred dollars; six or seven hours, "Attempt 04" on the slide), which he took as an early sign of a general-purpose robotics model. A Sony contact reportedly said more AIBO support is coming. He runs an open hardware space and classes with the MLAI community in Melbourne and wants to bring it to Sydney.


## Mentioned in the talk
- Hardware: Sony AIBO ERS-7 and ERS-1000, Jibo, SO-101 open-source robot arm, IKEA Home and Matter devices, USB webcam, Memory Stick and reader.
- Software: Whisper (local speech-to-text), unnamed "frontier models" and local models, deep-research sub-agents.
- Sources shown: the Jibo revival wiki (wiki.jiborevival.com), the Jibo Discord, YouTube documentaries of AIBO funerals, MIT Media Lab Personal Robots Group (Nexi).
- Community: MLAI (Melbourne open space, hackathon, classes).
