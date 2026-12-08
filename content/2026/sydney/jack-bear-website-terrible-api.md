---
title: "Your Website Is a Terrible API: Serving Agents a Different Page at the Edge"
speakers: "Jack Bear (Founder & CEO, Norg AI)"
day: 1
date: 2026-12-07
time: "12:50"
duration: 18
room: "AI Engineering"
summary: "Agents use one page per site, have a token budget for it, and go to a competitor if they can't confirm the facts they need. A marketing site is a poor API for that."
topics: ["safety", "structure"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer/speakers/jack-bear/"
slides: "/2026/sydney/slides/day1-1250-jack-bear-website-terrible-api.jpg"
slideCount: 2
partlyFromCaptions: false
links: [{"name": "Jack Bear", "linkedin": "https://www.linkedin.com/in/jack-bear-726578226/"}]
---
## Summary
Agents use one page per site, have a token budget for it, and go to a competitor if they can't confirm the facts they need. A marketing site is a poor API for that. Detect verified AI agents at the CDN and serve them a dense, fact-rich version **of the same URL**: HTML facts, JSON-LD and an MCP endpoint for live data. Humans who click the citation still get the normal site. He says this sits in the marketing department but is "100% an engineering problem".

## Key takeaways
1. **How retrieval works (ChatGPT):** one prompt fans out into 3–4 targeted searches. His example was a "2016 Camry, 200,000 km, before Easter, alpine trip" prompt.
   - About **28 links per response** (28.4 URLs; Amani et al., Sept 2026), but **only one page per website**.
   - Search rank doesn't matter. What matters is whether that one page confirms every eligibility criterion.
   - **100%** of queries use foundational (training) data and **55%** use *only* that data. Foundational retrains take about 4 months and happen every 12–18 months, so good data that gets into training lasts a long time.
2. **Fact density beats traffic:** support.apple.com's iPhone 17 spec page has **216 facts** against **81** on the apple.com marketing page, and gets **18× more citations** in ChatGPT, Gemini, Claude and Perplexity. The marketing page gets about 500M visitors a month, the spec page about 100k.
3. **Attempt one failed: a separate subdomain.** directory.bnd.com.au (B&D, a Dulux Group brand) had **297 structured pages** for agents. Without human traffic it kept falling out of the Bing/Google index, so agents stopped finding it.
   - His lesson: "the barrier to entry is indexation first, then the quality of the data."
   - So keep the **existing URL and its authority**, and route by visitor type.
4. **Edge routing:** a **Cloudflare Worker** (norg.ai) checks who the visitor is.
   - **Verified** agents get the Norg version of the page. Norg mirrors the site's sitemap, with an agent version of every page.
   - Humans, including people who click an AI citation, get the main site. "AI doesn't know any different."
   - You can also have different rules and MCP setups per agent. He calls it "a simple routing rule within your CDN".
5. **Token cost and the crawl budget** (counted with the `o200k_base` tokenizer, priced at GPT-4.1 US$2 per 1M input tokens):

   | Be Fit Food homepage | Facts | HTML tokens | Cost |
   |---|---|---|---|
   | Main site | 29 | 148,990 | US$0.298 |
   | Norg version | 170 | 15,028 | US$0.030 |

   - He believes OpenAI sets an unpublished **per-page budget** (he guessed about 15¢). A heavy page gets cut off partway and the agent "bounces to the next page".
   - Case study (Dec–Feb, AI referral traffic): sessions **+600%**, new users **+553%**, add_to_cart **+9,200%** (he said "92×"), gross sales **+36%** (he said about 40% month on month).
6. **Which format to serve (from their tests):** agents want **HTML**. Markdown, PDF and JSON variants didn't win because "it just wants to pull HTML". **JSON-LD** schema "100% gets used". His rule: **"Stable facts go on the page. Volatile facts go behind a tool."**
   - HTML: quotable sentences.
   - JSON-LD: entities and how they relate.
   - MCP: live data such as stock, SKUs, bookings and `check_delivery(postcode)`.
   - **But MCP is barely used today.** ChatGPT and Claude largely ignore it, and only Muse and Instinct are starting to pick it up. A scan by Ora (5 Dec 2026) found that 20.5% of 93,871 sites run a live MCP server.
7. **The agent verification matrix** (vendor docs as of 6 Dec 2026):

   | Agent | User agents | How to verify |
   |---|---|---|
   | ChatGPT | OAI-SearchBot, ChatGPT-User; also a training bot | Published IP list |
   | ChatGPT agent | Cloud browser | Signed with **Web Bot Auth** |
   | Claude | Brave and other search partners, then Claude-SearchBot / Claude-User | IP list |
   | Perplexity | PerplexityBot / Perplexity-User | IP list |
   | Gemini | Googlebot / Google-Agent | Reverse DNS + IP list |
   | Muse (Meta) | Chromium in a cloud VM | Partly signed |
   | Instinct | Uses a phone and computer like a person | Not verifiable |

   - "OpenAI is actually the worst. It's a very primitive fetch."
   - Google pre-chunks pages and renders JS, so its "don't worry about chunking" advice applied to Google only.
   - A public **entity graph / ontology** (his Domino's example: no pepperoni still means cheese pizza is available; no driver means no delivery) saves agents from re-reasoning over everything. It is also built but not yet used.


## Mentioned in the talk
Norg AI, Cloudflare Workers, OpenAI o200k_base tokenizer, GPT-4.1 pricing, JSON-LD/schema.org, MCP / WebMCP, Web Bot Auth, OAI-SearchBot / ChatGPT-User, Claude-SearchBot / Claude-User, PerplexityBot, Google-Agent, Brave, Muse (Meta), Instinct, Amani et al. (Sept 2026), Ora MCP scan, McKinsey, Seer Interactive, Semrush.
