---
title: "Half Our Handoffs Are the Bot's Idea"
speakers: "Adeline Yaw (AI Integration Specialist, Automattic)"
day: 2
date: 2026-12-08
time: "15:30"
duration: 18
room: "Leadership"
summary: "There are two kinds of handoff: the user asks for a person, or the bot decides on its own to stop. Her talk covers the second kind."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/adeline-yaw/"
slides: "/2026/sydney/slides/day2-1530-adeline-yaw-half-our-handoffs.jpg"
slideCount: 2
partlyFromCaptions: true
links: [{"name": "Adeline Yaw", "linkedin": "https://www.linkedin.com/in/adelineyaw/"}]
---
## Summary
There are two kinds of handoff: the user asks for a person, or the bot decides on its own to stop. Her talk covers the second kind. Automattic's bot **checks whether it should be answering at all before every reply**, rather than handing off only after its answers fail. The handoff rule is a team decision, not something the model works out, so someone has to own it.

## Key takeaways
1. **Check first, then answer.** Most bots answer, fail, retry, and only then offer a person, so the user sits through every failed attempt. Theirs runs a gate on every message, so a handoff can happen on message one or mid-chat. The gate asks four questions, **all about the user and none about the answer**:
   - Has the user asked for a person?
   - Have they asked before?
   - Have they contacted us about this problem before?
   - Is this a topic the bot should never handle alone?
   - Her line: model confidence is "a weak clue", while "contacted us five days ago about the same thing" is a strong one.
2. **Three reasons the bot stops on its own:** a person must check it (something only a person can see or do); there is no answer the bot can trust; or the user tried the fix and it is still broken. These cases are where the "about half" of handoffs come from.
3. **Three tiers for where the line sits.** People wrote the lists, not the bot.
   - **Straight to a person** with no questions: legal questions and account closure, because a wrong answer is hard to undo.
   - **Solve it** for most chats, using the same support guides as the human team, with visibility of the user's site and account.
   - **Try once, then step aside** when the user wants a person but a quick fix looks possible. In testing, "many problems were solved with one extra step", and users who still wanted a person got one without asking again. She said try-once is only fair if stepping aside *always* happens.
4. **History overrides try-once.** In the contact-form chat the bot saw the same problem raised five days earlier (plus a related chat from June). It skipped the questions, said "I won't ask you to go over it again", and offered a person in one step. Asking "can you give me a few details?" there would be "the worst thing it could say". They have since changed it: the bot now uses history to ask whether this is the same problem or a new one, and skips the questions only if the user says they have already been in touch.
5. **Two ways to be wrong, and the metric trap.** Too early shows up fast in the support queue. Too late is easy to miss because "users who give up don't send a ticket". If you only count chats the bot kept, a late handoff looks like success. Lowering the handoff rate can mean a better bot or a person that is harder to reach, and the numbers look identical. Split the number by who initiated the handoff, and decide which error you would rather make.
6. **The handoff is part of the product.**
   - The bot's message names the problem, says a person is available, and lets the user choose. It explains why a person is the right next step ("a closer look on the back end") rather than apologising.
   - The human gets the full chat plus a short summary, so they start from the problem and not from "How can I help you today?" Next time, the bot can see what happened before.
   - Her review method is reading real chats against three questions: right help, reached a person when needed, did they have to ask twice. The contact-form handoff worked, but the wait afterwards took about 90 minutes and moved to email, and the user said live chat "takes up too much time".


## Mentioned in the talk
WordPress.com support assistant (Automattic); blog post at wordpress.com/blog/2026/08/19/support-assistant; talk site handoffs.adelineyaw.blog. No models, frameworks or papers named.
