---
title: "Should You Build a Software Factory? Tales from an Open-Source Maintainer"
speakers: "Harlan Wilton (open-source maintainer, Nuxt core team)"
day: 2
date: 2026-12-08
time: "16:00"
duration: 18
room: "Software Engineering"
summary: "\"You are a software factory. You're just single-threaded.\" A solo maintainer drowning in issues, PRs and CI built a background agent (\"Harlan Agent\") to take the mechanical work (triage, CI fixes, conflicts, review) so his main thread stays on features and decisions."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/harlan-wilton/"
slides: "/2026/sydney/slides/harlan-wilton-should-you-build-software-factory/"
slideCount: 6
partlyFromCaptions: true
links: [{"name": "Harlan Wilton", "linkedin": ""}]
---
## Summary
"You are a software factory. You're just single-threaded." A solo maintainer drowning in issues, PRs and CI built a background agent ("Harlan Agent") to take the mechanical work (triage, CI fixes, conflicts, review) so his main thread stays on features and decisions. His answer to the title question is "Automate the factory you already are", and to build only around your own workflow.

## Key takeaways
1. **The problem, from his own logs:** he counted the prompts he kept typing, including "continue" 1,225, "whats next" 880, "make a pr" 489, "fix all" 424, "watch ci" 243 and "check sentry" 83. His rule is to codify anything repeated into a prompt, then a skill, then a CLI, then an automation.
2. **Constraints:** no cloud services, **use existing subscriptions rather than API billing**, reuse GitHub, don't reinvent infrastructure, and it "must not speak for me" (clear when it's AI).
3. **Architecture:** GitHub Actions events go through a Cloudflare relay (OIDC) to a **home server** (Ubuntu, Minisforum MS-02 Ultra) running a bubblewrap-sandboxed worker pool. The pipeline is triage, CI, review, repair, then ship and verify. A cheap deterministic pre-flight check decides whether to start an agent at all ("0 tokens" if Sentry has no issues). Agents get brokered CLIs and allow-listed outputs. Build time was about 3.5 months, and the repo is `harlan-zw/pulld`.
4. **Scoring:** each finding gets an agent-reported confidence score. 0–40 is ignored, 41–80 is follow-up, over 80 requires a fix, and 80 is the merge gate. Across about 11,000 reviews:
   - 7% (785) required repair.
   - 61% (7,131) were follow-ups.
   - 32% (3,794) were junk.
   - Sensitive paths hold auto-merge for human review. He prefers asking for "confidence" over the RICE framework.
5. **Results and costs:**
   - About 2,317 merges a month on average (he said "2k PRs merged a month"), with the factory working while he was in China for three weeks.
   - Estimated API-equivalent spend is about US$2,009 a month, which he avoids by using subscriptions ("I would be bankrupt").
   - GitHub-hosted CI would have cost US$949 for 131,124 minutes over 3.5 months, so he self-hosts CI on 64GB RAM (the memory price spike limits upgrades).
   - Review gating: median time to PR-ready was 39 min with review on (491 PRs) and 4 min with it off (176 PRs). So he uses per-repo risk profiles (strict, balanced, frugal, rapid).
6. **Failure modes:** he caps open PRs (50 max) to force decisions and cap review-repair loops at 3 before handing to a human. A permissions slip (`allowed_owners` including `nuxt`) let the agent work through years of backlog across the Nuxt org while he was at lunch. Others on the team politely asked "is this normal?".


## Mentioned in the talk
GitHub Actions, Cloudflare relay, bubblewrap, CodeRabbit, Sentry, OpenCode automations, Claude `/ship`, Renovate, RICE scoring, `pulld`, `harlan-agent-kit`.
