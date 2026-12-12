---
title: "Growing on Purpose: The Work That Makes You"
speakers: "Jeremy Howard (Founding CEO & Co-founder, Answer.AI & fast.ai)"
day: 2
date: 2026-06-04
time: "09:10"
duration: 30
room: "Keynote"
summary: "AI can either build or erode the autonomy and mastery that make work fulfilling, so use it to learn and practise rather than to have work done for you."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/jeremy-howard.php"
slides: "/2026/melbourne/slides/jeremy-howard-growing-on-purpose/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Jeremy Howard", "linkedin": ""}]
---
## Summary
Jeremy Howard draws on self-determination theory to argue people thrive through autonomy and mastery. He warns that agentic coding can become addictive dark flow with little real progress. He places AI in the long line of tools for augmenting people, then demos Solveit: reimplementing a paper and learning CSS step by step, with the AI explaining rather than writing for him.

## Key takeaways
1. **Half psychology, half AI.**
   - Howard said "the first half of it's about psychology rather than AI."
   - His theme was "growing on purpose and the work that makes you": the work we all do is changing, and 50 years of research says something about how that work shapes us.
2. **Self-Determination Theory (SDT): people flourish through eudaimonia.**
   - He read the opening of an SDT review paper (30 years of research, hundreds of experiments). At their best, people are "curious, vital, and self motivated", but the human spirit "can be diminished or crushed".
   - Hedonia is "frictionless, pleasant ease". Eudaimonia means "fully actualizing your capacities", and that is what living well turns out to mean.
   - Authentic motivation improves performance, but it also improves vitality, self-esteem and well-being, which matter more than productivity.
   - Of the four drivers (autonomy, mastery, relatedness, purpose), he focused on **autonomy and mastery**.
3. **Depression research points the same way.**
   - Behavioural activation (helping patients take actions that give a sense of accomplishment) is among the most effective interventions, "even versus antidepressants, cognitive behavioral therapy".
   - So the same lever helps whether you start from depression or from doing fine.
4. **Flow versus "junk flow" or "dark flow".**
   - He used Csikszentmihalyi's definition of flow: skills match the challenge, inside a goal-directed, rule-bound system with clear feedback (his example: riding a motorcycle fast around Phillip Island).
   - Dark flow is an addictive, superficial version of flow that casinos design for, with an "illusion of control".
   - Rachel Thomas's "Breaking the Spell of Vibe Coding" argues that some AI coding interactions produce the same "pulling the slot machine lever" effect.
5. **Practitioners are reporting the dopamine trap.**
   - Armin Ronacher (creator of Flask) said "the dopamine hit from working with these agents is so very real", but the feeling is "decoupled from any external validation".
   - One developer got from 0 to 95% in five hours, was still not done 15 hours later, and asked whether he had achieved anything "other than that dopamine anticipation".
   - A fast.ai community member described "200k lines" of near-vibe-coded software. The team got slower as models improved and token spend went up, and quarterly reviews with management showed the results weren't good.
   - Slides also showed press headlines on "tokenmaxxing", and he mentioned Uber putting a strict budget on token use.
6. **AI can erode autonomy and mastery or build them.**
   - Erosion looks like answering an agent's "A or B?" architecture question without understanding either option.
   - Growth looks like using AI to learn, attempt and practise effortful work.
   - "AI is neither good nor bad for ... your psyche. But warning, the people getting you to use AI don't care about your autonomy and mastery. They care about your outputs." That includes model and harness vendors and bosses with "quarterly token maxing metrics".
   - "You need to look after yourself in this world."
7. **Computing history is about augmenting people.** He traced a line through:
   - Ivan Sutherland's Sketchpad (1963): a light pen with constraints
   - Douglas Engelbart's Mother of All Demos (1968): mouse, hypertext, real-time collaborative editing, video conferencing; the goal was "augmenting the human intellect"
   - Kenneth Iverson's APL and his Turing Award lecture "Notation as a Tool of Thought": APL's inner product can combine any two functions, and Conway's Game of Life fits in one line of APL
   - Bret Victor's explorable demos, including reactive documents and a "time machine" for code
   - Chris Lattner's ladder of LLVM, Clang, Swift Playgrounds, MLIR and Mojo

   His thesis is that AI continues this line. Answer.AI's mission: "augment human creativity, not to replace it". By contrast, AI marketing is "all about being done for you."
8. **Demo 1: reimplementing Recursive Language Models (RLMs) in Solveit.**
   - He loaded the RLM paper into Solveit and read it closely, asking about each figure. The AI pointed out that the three evals go "from a constant to a linear to a quadratic complexity", which the paper doesn't say.
   - He also had it read and summarise every cited paper ("don't move on ... until you get it").
   - He suspected an RLM is "just ... a normal tool loop that happens to have particular tools in it", so he used Solveit's sub-agent tool to act as one.
   - After debugging AI-written code together, it "correctly solved every one of the tasks", including the hardest quadratic ones, "in the space of a couple of hours."
9. **Demo 2: learning CSS by rebuilding Julia Evans' "Moving Away From Tailwind".**
   - He read the post in Solveit, asked about Tailwind Preflight and its alternatives, and tried CSS layers live in the browser environment.
   - He built badge and button components, then his own colour palette with a semantic mapping (for example, which colour means danger) and a type scale.
   - "The AI didn't write it for me."
10. **The whole talk was written in Solveit, but Solveit wrote none of the narrative or slides.**
    - He used it to find research and check his understanding of the SDT paper.
    - He says he ends each day "energized, excited" and still learning.
    - Solveit has been in beta for two years with 3,000 testers. Attendees got an early-access code plus links to the four dialogues.
    - His advice: "don't just read it ... Open it, ask questions, and engage, and then write some code."

## Mentioned in the talk
- Self-Determination Theory review paper
- Meta-analysis of behavioural activation for depression
- Csikszentmihalyi's flow research
- Dan Pink, *Drive*
- Rachel Thomas, "Breaking the Spell of Vibe Coding"
- Other slide headlines: "Thoughts on slowing the fuck down", "Agent Psychosis: Are We Going Insane?", "The Eternal Sloptember"
- People cited: Armin Ronacher (Flask), George Hotz
- Ivan Sutherland's Sketchpad, Douglas Engelbart's Mother of All Demos
- Kenneth Iverson, APL and "Notation as a Tool of Thought" (1979 Turing Award lecture), Conway's Game of Life
- Bret Victor, Chris Lattner (LLVM, Clang, Swift Playgrounds, MLIR, Mojo)
- Answer.AI
- Solveit (dialogue-based learning and coding environment with a sub-agent tool), and the slide linking his four dialogues: tinyurl.com/jhaieng
- Recursive Language Models (RLM) paper, CodeQA eval, Qwen3-Coder (on the slides)
- Julia Evans, "Moving Away From Tailwind", Tailwind Preflight, CSS layers
