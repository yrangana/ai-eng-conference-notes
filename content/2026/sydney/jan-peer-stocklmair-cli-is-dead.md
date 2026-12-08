---
title: "The CLI is dead, long live the CLI"
speakers: "Jan Peer Stöcklmair (Senior Software Engineer, Sentry)"
day: 1
date: 2026-12-07
time: "12:50"
duration: 18
room: "Industry"
summary: "The human-only CLI is dead, and the \"resilient CLI\" replaces it. It's built for humans and agents at once, because agents can't see spinners, stall on prompts, treat errors as instructions and don't know your CLI."
topics: ["safety"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/jan-peer-stocklmair/"
slides: "/2026/sydney/slides/day1-1250-jan-peer-stocklmair-cli-is-dea.jpg"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Jan Peer Stöcklmair", "linkedin": "https://linkedin.com/in/jpeer"}]
---
## Summary
The human-only CLI is dead, and the "resilient CLI" replaces it. It's built for humans and agents at once, because agents can't see spinners, stall on prompts, treat errors as instructions and don't know your CLI. His view is that MCP isn't dead either: the CLI and MCP share one core, and the choice between them is mostly a matter of use case and personal preference.

## Key takeaways
1. **The rewrite went against the grain.** Sentry rewrote its CLI from Rust to TypeScript while everyone else goes the other way, and dropped the `-cli` suffix (`npm install -g sentry`). Reasons he gave:
   - Easier community contribution.
   - Easier to act as an interface.
   - It can ship an SDK for places that can't run Rust binaries (large enterprises, he said).
   - The old release had **17 assets**. The new CLI has **146 commands** and acts as a "second UI" for the product.
2. **Four agent behaviours, four CLI answers:**
   - Agents can't see a spinner, so output adapts to the reader. With no TTY it skips colour, spinners and the ASCII banner (wasted tokens) and offers `--json --fields` to cut output.
   - Agents stall on prompts, so prompts never block. `sentry project delete` with no TTY errors with "use --yes or --force".
   - Agents treat errors as instructions, so errors say what to do next (`Tip: sentry issue view <issue-id>`). The tip for `issue get` came from telemetry, because **85 users** were typing it. For the legacy `--org` flag his team skipped the tip and silently accepted the flag: "convenience over education", since the LLMs learned the old CLI.
   - Agents don't know your CLI, so skills ship in the binary (see 3).
3. **Skill in the binary is the CLI's answer to MCP tool descriptions.** `sentry cli setup` installs the PATH entry and an agent skill (`~/.claude/skills/sentry-cli`), opt-out. The SKILL.md is generated from the command tree at build time, so it never drifts. Its core rule is "just run the command", because the CLI auto-detects org and project, so the agent shouldn't list orgs and projects first.
4. **Deleted: their own agent inside `sentry init`.** It detected the platform, selected features, planned and applied changes, and cost **34,341 lines removed on 5 Nov**. Reasons: executing code needs guardrails, guardrails degrade the experience, and harnesses change daily. It now prints a guide for your own coding agent instead. The MCP server also dropped its agent mode.
5. **Escape hatch and Code Mode.**
   - `sentry api` (inspired by `gh api`) covers anything without a command and handles auth. It became the **second most-used command (8.7M)**, behind `sourcemap upload` at 10.8M. `issue list` is on 4.0M.
   - The generated TypeScript SDK (`createSentrySDK`, `sdk.issue.list()`, `sdk.run(...)`) enables Code Mode: one sandboxed script and one round trip instead of four, with only the final answer entering context.
   - Command promotion rule (Q&A): promote an API call to a first-party command when traces show many people using it. Specialised things like dashboards deserve a command too.
6. **MCP vs CLI, his table:**
   - Coding agent: both. He prefers the CLI because you can swap harnesses without re-authenticating.
   - CI: CLI.
   - Chat app: either. Their Slack bot "Junior" uses the CLI.
   - Many accounts: CLI.
   - Scoped access (one project or org): MCP.
   - No upgrades to manage: MCP. The CLI can take nightly builds.
   - The MCP server went from an agent mode (Oct 2025) to a tool catalog (Jun 2026) to no agent mode (Jul 2026) to all tools exposed (Nov 2026). He said harnesses now search tools in the background, so context overload is no longer the problem.
   - CLI, SDK and MCP now live in one monorepo (`getsentry/toolkit`) because they share so much code.
7. **Telemetry-driven loop.** Every CLI command and MCP tool call is traced into Sentry, tagged with the agent or client (e.g. `agent: claude`, `client: cursor`). After an error, `sentry cli feedback` lets the agent or human say what went wrong, and there's a matching MCP feedback integration. Lessons: tips from telemetry and the skill in the binary worked; good docs for humans and agents always matter; ask your users.


## Mentioned in the talk
Sentry CLI, Sentry MCP server, `sentry init`, `sentry api`, `gh api`, Code Mode, Junior (Sentry's Slack bot, open source), `getsentry/toolkit` monorepo, Claude Code skills, Cursor.
