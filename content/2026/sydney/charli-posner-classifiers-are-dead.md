---
title: "Classifiers are dead. Long live classifiers!"
speakers: "Charli Posner (Builder, Stile Education)"
day: 2
date: 2026-12-08
time: "13:20"
duration: 18
room: "Research"
summary: "You no longer need to train a classifier for a task like this, because an LLM prompt gets you most of the way. The training-loop recipe still applies, though."
topics: ["routing"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/charli-posner/"
slides: "/2026/sydney/slides/day2-1320-charli-posner-classifiers-are-.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Charli Posner", "linkedin": "https://www.linkedin.com/in/charli-posner-41195b20a/"}]
---
## Summary
You no longer need to train a classifier for a task like this, because an LLM prompt gets you most of the way. The training-loop recipe still applies, though. You need a labelled dataset, a held-out test set and a score. The black box can be any software, and an **agent in an eval loop** replaces gradient descent as the tuner. Her message: "you should not be hand tuning your systems. Just build a loop and let an agent do the tuning."

## Key takeaways
1. **The naive LLM version failed.** Asked "which box is selected?", GPT-4o got prompt-injected by the question text and answered with the correct box rather than the ticked one. It had looked fine because she'd only tested it on herself, "the one student who always got the answer right". The fix was to hide the question text and have the LLM classify each box (tick, cross, dot, scribbled out, empty, other). Hand-written selection logic then decided what counted as selected.
2. **Hand-tuned LLM plus rules reached only about 80% accuracy**, after a lot of trial and error. That's about six wrong grades in a class of 30. The bar is **at least 99% on anything auto-marked**. The way to get there is not a better classifier but **flagging ambiguous questions for the teacher**. The two-part score is maximise accuracy on what's auto-marked and minimise flag rate, since over-flagging hands the work back to the teacher.
3. **The eval setup mirrors classical ML.**
   - About 2,000 hand-labelled questions, filled in by coworkers, teachers and students.
   - A dev set for tuning and a test set that is scored once.
   - Agents overfit like neural networks do: **about a third of the setups that hit 99% on dev fell below it on test.**
4. **Decision models beat LLM labels for flagging.**
   - An LLM returns one label ("TICK", or "OTHER" for a scribble). Its self-reported confidence was biased high and unusable.
   - A decision model (Jev, from Type Safe, which had just gained image support) returns a probability per label. A clean tick scores 0.96. A scribble is split (scribbled out 0.59, cross 0.25, shaded 0.14), and that split is the flagging signal.
   - Claude tried **400+ decision-model configurations over a couple of days for under $10**. The scatter plots compared Jev, Gemini and OpenAI models on accuracy against flag rate.
5. **Winning system:** ask the decision model about each box in isolation and about the whole question. If the two answers agree, auto-mark. If not, send it to the teacher. Result: **over 99% accurate on what it marks, with about 1 in 10 questions going to a teacher.**
6. **Data flywheel and model agnosticism.** Teacher corrections on flagged questions become fresh labelled eval data. When a new model ships, you run it through the eval and adopt it only if it provably wins.
7. **Second example, the DotCode scanner for the iOS app.**
   - Ground truth: videos of herself scanning worksheets, run through a very slow state-of-the-art scanner on every frame.
   - Claude tried one change at a time and kept only what improved, while staying real-time.
   - Codes found went from **63% to 99%**, and corner error fell from **14 mm to 1 mm** on average.


## Mentioned in the talk
GPT-4o, Claude (as the tuning agent), Jev decision model (Type Safe), Gemini and OpenAI decision-model baselines (slides), Stile "magic worksheets", DotCode barcodes, iOS app scanner.
