---
title: "How to Count to One Hundred (CBCL: a language for composing multi-agent protocols)"
speakers: "Hugo O'Connor (R&D Engineer, Anuna Research)"
day: 2
date: 2026-12-08
time: "13:40"
duration: 18
room: "Software Engineering"
summary: "Many agent failures are input-handling failures: what one agent says is not what another hears. The boundary is exactly where LangSec says exploits live."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/hugo-oconnor/"
slides: "/2026/sydney/slides/day2-1340-hugo-oconnor-how-to-count-to-o.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Hugo O'Connor", "linkedin": "https://www.linkedin.com/in/hugo-o-connor-43512a3a/"}]
---
## Summary
Many agent failures are input-handling failures: what one agent *says* is not what another *hears*. The boundary is exactly where LangSec says exploits live. Treat an LLM as a Turing-complete machine, treat every prompt as a program, and put a *recogniser* for a restricted, decidable language in front of agents. His project CBCL (named after McCarthy's Common Business Communication Language) does this for multi-agent protocols.

## Key takeaways
1. **Say/hear gap.** Thought, said, heard, understood (Patterson & Sassaman, Black Hat 2010). His shopping-agent slide: the buyer thinks "spend at most $50", says "keep it cheap", and the agent understands "cheapest at any cost". Cited claim: DARPA estimates about 80% of CVE-listed vulnerabilities relate to parsing and input handling. The opener was a viral clip of three AI assistants failing to count to 100 together.
2. **LangSec argument.**
   - Unrestricted (Chomsky Type 0) input means a Turing-machine recogniser and the halting problem, with no decidable "is this input valid?".
   - The prescription is to restrict protocols to decidable grammars so illegal states are unreachable.
   - Otherwise inputs can drive "weird machines" through states nobody designed.
3. **Why LLMs fall in the bad class.** Context window, pending tokens and tool calls act as an unbounded tape. He cited Lewandowski, Machado & Schuurmans (2026) on universal computation in LLM decoding. Kleinberg & Mullainathan (2024), "generation in the limit": a generator that produces a valid subset of a language cannot recognise the whole language, so incoming strings like prompt injections can't be assumed to be in its subset. Slogan: "full recognition before processing". He put a recogniser in front of the agent, which accepts or rejects the whole message before any action.
4. **CBCL design.** It is a language for agents to create and teach distributed stateful objects at runtime, with no central authority or global message order and pessimistic assumptions. He described it as peer-to-peer smart contracts over CvRDTs.
   - Example: a lunch-poll dialect with `(extend ...)`, `(shape ...)` and `(protocol ...)` forms, per-signer last-writer-wins ballots and a histogram tally.
   - Messages go through three nested stages: parses, then signature authenticated, then role and causal evidence confirmed. A message with a missing predecessor is "unknown" (strong Kleene logic), and a wrong predecessor type is a violation.
   - History is a Merkle DAG, and three read modes exist: live snapshot, threshold, and causal freeze (CLOK, after LVars/Freeze After Writing).
5. **Safe runtime dialect teaching.** Agents teach each other dialects peer to peer. Install checks: no direct or mutual recursion, resource bounds (e.g. max-depth 12, max-expansion-size 2048, max-string 280), and core verbs (tell, ask, reply, hello, bye, ok, error, cancel, ship) can't be redefined, aside from each agent's own trust policy.
6. **Choreography without a choreographer.** One shared protocol is projected into per-role local monitors (multiparty session types, Honda/Yoshida/Carbone). The title demo is a dialect that is one `tick` message repeated 100 times, with state as the furthest position reached in any valid chain. The butter-burger restaurant: a customer talks to an LLM agent whose *only tool* issues conformant dialect messages. A waiter can't serve before the chef cooks, and a bounded counter means a burger can't be paid for twice.
7. **His takeaways:** treat LLMs as universal computers whose inputs can program weird machines; treat prompts and all untrusted input as programs and fully recognise them before enforcing permitted actions; and see bad AI as bad AI engineering built on known problems. Free software under Apache 2.0, with an NPM package, Rust traits, Erlang and C bindings, and docs at cbcl-docs.anuna.io (from captions; exact spelling uncertain).


## Mentioned in the talk
CBCL (Anuna Research), McCarthy's Common Business Communication Language, LangSec, Patterson & Sassaman (Black Hat 2010), Kleinberg & Mullainathan (2024), Lewandowski/Machado/Schuurmans (2026), Kuper & Newton LVars, multiparty session types (POPL 2008), CvRDTs, Merkle DAG, strong Kleene logic.
