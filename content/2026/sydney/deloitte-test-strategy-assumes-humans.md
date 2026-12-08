---
title: "Your Test Strategy Assumes Humans Write Code"
speakers: "Lee Simpson & Ethan McDonnell (Engineering Partner and Senior Software Engineer, Deloitte Australia)"
day: 1
date: 2026-12-07
time: "17:10"
duration: 18
room: "Software Engineering"
summary: "On a 13-month state government greenfield project with zero hand-written code, 7,137 tests did not stop the fixes piling up. Classic test strategy quietly assumes a human developer: one who knows the wider goal, changes code in small steps and doubts a green test."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/lee-simpson/"
slides: "/2026/sydney/slides/day1-1710-deloitte-test-strategy-assumes.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Lee Simpson", "linkedin": "https://www.linkedin.com/in/lee-simpson/"}, {"name": "Ethan McDonnell", "linkedin": "https://www.linkedin.com/in/-ethan-mcdonnell-"}]
---
## Summary
On a 13-month state government greenfield project with zero hand-written code, 7,137 tests did not stop the fixes piling up. Classic test strategy quietly assumes a human developer: one who knows the wider goal, changes code in small steps and doubts a green test. For agents, move trust from the agent's own tests to independent, rule-traceable, boundary-level checks.

## Key takeaways
1. **The numbers:**
   - 7,137 tests: 5,631 unit, 372 component, 1,134 integration, 215 E2E.
   - 2 developers, a median week of about 20k lines added and 10k deleted, and about two thirds of test files changing in a typical month.
   - Keeping tests in step cost about half the agent's effort (tokens and time).
   - **1,258 fix commits** over the project's life, with the suite in place throughout.
2. **Three diagnoses (pizza-delivery analogy: driver = agent, route = code, house = what the business wants):**
   - **Anchor:** tests tied to code structure (classes, method calls). Refactor commits changed over half the test files, often more than feature commits, so tests couldn't prove a refactor was safe.
   - **Author:** the same agent wrote code and tests, so tests mirror the code. It "goes to the wrong house, then correctly tests the wrong house." Examples: a test asserting a hard-coded `"report.pdf"` string, and three date tests that passed with three different date formats.
   - **Intent:** agents saw fragments of stories, with no holistic view of already-built stories and acceptance criteria.
3. **Fix 1, intent: consolidate stories into one set of rules in the repo.** Each rule gets an owner who settles conflicts and a reference number. Each test names its rule (e.g. `rule: hot-in-30`). Traceability also shows what is untested. They found existing defects this way.
4. **Fix 2, anchor: test at the doorstep.** Choose the smallest stable boundary holding the whole rule:
   - A calculation or decision: unit test.
   - What the API promises: contract test.
   - Data sent to others: test against the agreed format.
   - What a customer sees: journey/E2E test.
   - These are slower and harder to maintain, but stable: "new route, same doorstep check." Cited Farley and Huang et al. (DeepSWE).
5. **Fix 3, author: someone who isn't the driver.** A fresh-context testing agent writes the check from the rules. A person reviews the test, not the code. It is protected: the coding agent can run it but not edit it. "Counts as proof" means traceable to an owned rule, anchored at the boundary, independently written and not editable by the coder. Cited Konstantinou et al. and Sion & April.
6. **Unit tests become "scaffolding".** Keep them for feedback while building and for regression blast radius. The agent owns them and they are not trust. They answer "should we even have unit tests?" with yes, but not as proof.
7. **Inverted pyramid for effort, not counts.** Test counts stay pyramid-shaped. Human effort and trust go to the upper layers: "You're not testing the software is built correctly, that's an agent's job. You're testing it meets the intent." Close: "Before you trust the next green build, ask the customer whether the right pizza arrived."


## Mentioned in the talk
Pizza-delivery analogy; C# codebase (Shouldly-style assertions); Farley; Huang et al. (DeepSWE); Konstantinou et al.; Sion & April. A QR code on the last slide links to the research and slides.
