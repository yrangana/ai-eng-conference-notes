---
title: "AI Janitor: Making Architecture Review Executable for Coding Agents"
speakers: "Dave Currie (Principal Engineer, Square Peg)"
day: 1
date: 2026-12-07
time: "16:10"
duration: 18
room: "Software Engineering"
summary: "Long markdown rule files get followed \"100% of the time, that works 60% of the time\". Instead of asking agents to behave, encode architecture rules as lint and CI gates that the agent cannot pass without actually fixing the code, and write the failure message for the LLM."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/dave-currie/"
slides: "/2026/sydney/slides/day1-1610-dave-currie-ai-janitor.jpg"
slideCount: 3
partlyFromCaptions: true
links: [{"name": "Dave Currie", "linkedin": "https://www.linkedin.com/in/david-currie-52398617/"}]
---
## Summary
Long markdown rule files get followed "100% of the time, that works 60% of the time". Instead of asking agents to behave, encode architecture rules as lint and CI gates that the agent cannot pass without actually fixing the code, and write the failure message *for the LLM*. His image is a screw-sorting gate: the generator can keep producing bad screws because "we simply do not accept it".

## Key takeaways
1. **Fail with feedback.** A custom ESLint rule (`squarepeg/enforce-agent-slack-boundary`) blocks `nativeSlackPost` because raw markdown breaks Slack tables. The error has four parts:
   - What broke.
   - Why it matters.
   - The exact fix (`slackAstPost(channel, slackTable(rows))`).
   - A banned shortcut ("don't wrap it, exempt it, or disable this rule").
   - He often has an LLM write these messages. Giving the *why* makes the agent "weirdly good" at choosing an alternative; without it, it guesses the shortest path. Rules in CLAUDE.md are followed sometimes. Lint at the moment of the mistake is much more likely to be acted on.
2. **Enforced monorepo boundaries.** Apps/workers (`apps/goose`, `apps/agents`, `apps/mcp`) can't import each other. Shared packages (`@sp/design-system`, `@sp/access-auth`...) sit above leaf packages (`@sp/schemas`, `@sp/obs`, `@sp/design-tokens`), and packages never import apps. `scripts/**` is a "banned dumping ground". The agent reacts to a blocked import by creating a new shared package. `turbo gen worker` stamps new Workers with the rules built in. Scale: 19 apps, 58 packages, 1.6M lines, he cites about 40 rules shaping that behaviour.
3. **A green check can mean nothing ran.** 12 Terraform tests (staging 4, prod 2, okta 6) were skipped because CI ran only `terraform validate` (exit 0, tests run: 0). The prose lesson failed twice. The fix is a fail-closed disk scan: every `*.tftest.hcl` must be wired into `terraform test`, otherwise exit 1. It immediately caught 6 Okta security tests that were green and never running. "Who watches the watchmen?"
4. **Give tools nuance, not just a verdict.** Knip flagged dead code after removing mock fixtures broke an entrypoint edge, and the agent ran `knip --fix` and deleted half his front end. Now a finding is "a reachability diagnosis, not a deletion instruction". `/knip` says: fix the config if the code is still used, delete only if dead, add a narrow ignore only for outside callers, and "not sure? stop and ask a human".
5. **Delete gates the agent can game.** 80% coverage produced 6,887 agent tests "full of mocks" that tested the mocks. He fixed 1,643 mocks across 314 files overnight. A lint-forces-good-tests plus overnight Sonnet refactor produced no fixed bugs. His keep/delete test is: "Can the agent pass it without fixing the problem?" If no, keep (import boundaries, Slack formatting, fail-closed CI). If yes, delete (coverage, max file length, style nitpicks).
6. **What actually catches bugs (his own code-base analysis):** live/staging/dev 29.0%, CI gates/lint/typecheck 27.6%, prod telemetry 17.3%, evals and code review 13.8%. Unit tests "didn't really pick up that much". His one hot take: end-to-end observability given to the agent is "a superpower".
7. **Rule provenance and costs.** Of 74 rules, 49% shipped with new features, 27% came from prod fixes and 12% locked in refactors. For a refactor he writes the rule first and lets it fail on the code, then has the agent fix it. His advice is "automate settled structure, keep novel design and taste human". Lint theatre costs money: two weeks of work took CI from about $400/day to $100. He now "almost rubber-stamps" PRs when the gates pass, which he admits he "probably shouldn't say".


## Mentioned in the talk
ESLint custom rules, Knip, Terraform (`terraform test` vs `validate`), Turborepo (`turbo gen`), Vitest, Cloudflare Workers, AWS Lambda, Slack, Claude Code (CLAUDE.md), Gemini, Sonnet, Okta (tests).
