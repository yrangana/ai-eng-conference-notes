---
title: "Not Everything Needs an LLM"
speakers: "Dave Hall (Principal Consultant, Dave Hall Consulting)"
day: 2
date: 2026-06-04
time: "12:00"
duration: 25
room: "Leadership"
summary: "Support-ticket routing works better and far cheaper on a fine-tuned BERT classifier than on a big LLM prompt, with small cheap LLMs kept for prioritisation and summaries."
topics: ["routing", "structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/dave-hall.php"
slides: "/2026/melbourne/slides/dave-hall-not-everything-needs-llm/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Dave Hall", "linkedin": ""}]
---
## Summary
A growing routing prompt turned into whack-a-mole, so Hall built Gata, which trains BERT on months of closed tickets labelled by the team that closed them. For 100,000 tickets a year he estimates about US$212 against about US$30,000 for an all-Opus setup. His rule is to climb from if statements to classical ML to text classifiers, and use an LLM only for messy problems.

## Key takeaways
1. **Ticket misrouting is a complexity problem, not a training problem.**
   - Support agents "are not reading past the second sentence of the ticket. They're just scanning for keywords."
   - His example: "On my laptop the sales reporting dashboard isn't loading properly. It works fine on my phone." The audience guessed desktop or mobile support, but it belongs to CRM support.
   - The organisation had already done training and documentation: "Training isn't going to solve the problem. The issue is the complexity in what they're dealing with."

2. **Misrouting benchmarks.**
   - At his client, 28% of tickets went to the wrong team first time.
   - Figures he found: 40% misrouted is the bottom of "normal" ("you're not running a support organisation, you're running a casino"), about 20% is the midpoint, and 10% is high-performing.
   - He had expected to need at least 95% accuracy.

3. **A big routing prompt turns into whack-a-mole.**
   - A prompt works for three buckets.
   - Large organisations have dozens of overlapping teams (several mobile-app teams, regional website teams for EMEA, North America and APAC, sector sites), and the prompt grows until the model gets confused.
   - You fix one section, then find a bug in another.

4. **Gata: open-source Zendesk ticket routing on fine-tuned BERT, not an LLM.** The name is the Greek word for cat, and he says it also stands for "Your Automated Ticket Allocator".
   - Why BERT: text classification is fast, the model is small, fine-tuning on 30 to 40k tickets takes about an hour on a GPU, and inference runs on CPU.
   - Ticket history is already labelled data. The label is the group that closed the ticket, the input is the subject and body, and only closed tickets are used, with data prep to unwind escalation chains.
   - He trains on about three months of data so the model keeps up with change.
   - When there are many small groups, a first BERT model hands them off to a second one.
   - Upkeep comes down to making sure the closing group is correct.

5. **The cost comparison is the main argument.**
   - Routing inference runs on AWS SageMaker Serverless. At 1 to 3 seconds per ticket (he budgets 3), that is about 6 US cents per 1,000 tickets, plus about US$1 per training run and some workflow costs.
   - The same routing on Opus 4.8 (about 8,000 prompt tokens plus about 2,000 ticket tokens) is about 5 cents a ticket, or $50 per 1,000. On Sonnet it is about $30 per 1,000.
   - For 100,000 tickets a year, an all-Opus system costs about US$30,000. BERT plus task-appropriate LLMs costs about US$212, "less than a thousand bucks once you factor all that in."

6. **Use LLMs only for the jobs they suit, and pick the cheapest model that works.**
   - **Prioritisation.** Requester-set priority is unreliable: executives' tickets are "always high or critical", and priorities change after stand-ups. A tightly constrained prompt asks Amazon Nova Micro for a single word, about 400 tokens plus the ticket, at about 42 cents per 1,000. If the "bit of a rubbish model" returns something invalid, he just retries. Opus would cost over $60 per 1,000.
   - **Summarisation.** A summary is added as the last comment so agents can scan similar past tickets. The prompt is about 300 tokens and costs about 64 cents per 1,000, against about $210 per 1,000 on Opus.

7. **Evals are "yes, but…".**
   - You need a representative ticket set, and an LLM may or may not pick one well, so someone ends up curating it by hand.
   - Evals over a lot of data are expensive.
   - And "you actually need [an] eval for your judge", so "it kind of ends up being turtles all the way down."

8. **Climb the ladder only as far as you need.** An LLM is a complicated neural network, a neural network looks like "a decision tree with a load of math", and a decision tree is a pile of if statements. Start with an `if` (or ten), then classical ML, then a text classifier, and use an LLM as the last resort: "Your budget will thank you." His decision flow:
   - Known inputs and outputs: use `if`.
   - Labelled data and known outputs: use classical ML.
   - Labelled text and known outputs: use a text classifier.
   - Messy problems: use an LLM.

## Mentioned in the talk
- Gata (his open-source ticket router), Zendesk (ticket JSON and API)
- BERT (Google): bidirectional encoder representations from transformers
- AWS SageMaker Serverless, Amazon Nova Micro
- Claude Opus 4.8 and Sonnet (as cost baselines), ChatGPT (as the "obvious" 2024 approach)

## Q&A
- AJ Fisher's observation: many engineering teams went from classic engineering straight to LLMs and missed 20 years of ML and NLP. Dave agreed. The big-data and classic-ML wave was handled by a different group of people. Sometimes "just regex will actually get us what we need", and people have "forgotten everything that we've learned so far."
- On organisations going "all in on AI": "AI for the sake of it is the wrong approach… define the problem, evaluate solutions, and then go with the cheapest and fastest option rather than the shiniest one."
