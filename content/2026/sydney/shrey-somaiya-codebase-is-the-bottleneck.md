---
title: "Your Coding Agent Is Fast. Your Codebase Is the Bottleneck."
speakers: "Shrey Somaiya (Principal Engineer, Jira Frontend Platform, Atlassian)"
day: 1
date: 2026-12-07
time: "15:50"
duration: 18
room: "Software Engineering"
summary: "When agents make writing code fast, the bottleneck moves to validation, and a tightly coupled codebase makes every change expensive to verify. Jira Frontend fixed it with a deterministic static-analysis fact index, codemods and enforced layering."
topics: ["code"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/shrey-somaiya/"
slides: "/2026/sydney/slides/day1-1550-shrey-somaiya-codebase-is-the-.jpg"
slideCount: 4
partlyFromCaptions: true
links: [{"name": "Shrey Somaiya", "linkedin": ""}]
---
## Summary
When agents make writing code fast, the bottleneck moves to validation, and a tightly coupled codebase makes every change expensive to verify. Jira Frontend fixed it with a deterministic static-analysis fact index, codemods and enforced layering. Their principle: the codebase is the spec agents learn from, so don't give humans or agents room to make mistakes.

## Key takeaways
1. **The problem:** a one-line accessibility label on the Jira breadcrumbs triggered about 2h typecheck, 1h Playwright and 1h unit tests (48,672 tests) in CI. The frontend is about 19M lines, about 550k files and about 6,000 packages, and it roughly doubles every two years (1M in 2019, 16M projected for late 2026). There were about 33k `index.tsx`, 22k `test.tsx` and 10k `examples.tsx` files.
2. **Metric: downstream files per commit**, the files in the dependency graph that must be built, type-checked and tested for a change. The issue domain's P50 was about 139k in Dec 2025 (a breadcrumbs component had around 4,000 transitive dependencies). Impacts: slower validation loops, CI cost, and a bigger blast radius leading to hotfixes and incidents.
3. **Lever: static analysis.** An in-house Rust engine, **Facts Map**, parses each file's AST and extracts facts (imports, type imports, exports, used components and hooks, JSX, side effects).
   - A daemon/on-demand cache keyed by `(path, SHA)` reuses unchanged facts and re-parses only changed files (about 50 MB serialised).
   - It serves test selection, linting, build tooling and codemods. Dependency analysis dropped from 4–5 min to about 30 s.
   - Other uses: module graph and cycles, extracting feature flags/messages/atomic CSS, and uniqueness checks on event names and error keys.
4. **Deterministic refactoring at scale:** codemods flattened `Foo/index.tsx` to `Foo.tsx`, inlined styles and messages, and applied dependency levels L1–L4 (page views at L1, composers above leaves). About 12.5K codemod PRs since July 2025, hundreds of thousands of files touched, about 2,000 package cycles removed, and no production issue from any of them. New lint rules and CLI checks block cross-layer imports.
5. **No AI doing the migration itself, but AI writing the codemods.**
   - In a practice run, Claude Opus mocked out the issue view to make renaming tests pass, so the branch had no issue view and green tests. The error was invisible in a diff of over a thousand files.
   - Workflow: AI writes the codemod → run it → build + human review → merge, and on a failure or suspicious diff you decline the PR and revise the codemod. Extra guardrails, e.g. flag a PR with more test changes than file changes.
6. **Tech debt is costlier with agents:** "the codebase is the spec," agents copy any shortcut into 10 more places, and "nuance is where quality goes to die." Example: a quick fix made a navigation package copy Board's import of `ASC` from `sort-order.ts`, so one edit to that string selected about 90,000 tests. Agents also used graph theory to find slicing points for decoupling. Rule: "Don't give humans the space to make mistakes", and likewise for agents. Don't even permit ESLint "expect-error, fix later".
7. **Results:** downstream files (monthly P70 per changed package) fell from about 125k (Nov 2025) to about 13k (Dec 2026). CI P95 went from about 100 min to 12.5 min and P90 from about 82 to 10 min (partly from other investments). Enforced rules let CI skip work like file resolution. Lessons: don't boil the ocean, make old and new interoperate from day one, work in place rather than build a new "golden area", and **trust is the platform team's currency** (blocking merges costs it). Q&A: building a facts map is not hard, just parse, extract, store and cache; Sourcegraph and open-source code-graph tools are similar.


## Mentioned in the talk
Facts Map (internal Rust dependency-graph engine), Thunderstone (codemod effort), codemods, TypeScript AST parsing, watchman/daemon caching, ESLint, Playwright, Claude Opus, Sourcegraph (code graph); Jira history (Velocity, Soy, JSP, Marionette, Babel, Webpack).
