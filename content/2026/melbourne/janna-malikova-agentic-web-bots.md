---
title: "Engineering for the Agentic Web When 50% of Your Traffic is Robots"
speakers: "Janna Malikova (Software engineer, Tomato Elephant Studio)"
day: 1
date: 2026-06-03
time: "15:30"
duration: 18
room: "Software Engineering"
summary: "Bots now make up about half of web traffic, so sites need edge challenges to stop bad scrapers and a deliberate plan, like llms.txt and Markdown, for the AI bots they welcome."
topics: []
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/janna-malikova.php"
slides: "/2026/melbourne/slides/janna-malikova-agentic-web-bots/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "Janna Malikova", "linkedin": ""}]
---
## Summary
Janna shows a client case where scrapers from Ireland and Norway flooded small Australian sites, and how CDN proof-of-work challenges or self-hosted Anubis turned them away. Good bots identify themselves and follow robots.txt, while bad ones hide; a sitemap-only canary page helps catch them. Protecting images from AI training with cloaking tools has largely failed.

## Key takeaways
1. **Bots are now the majority of traffic, and the spike looks like an attack.**
   - Real client case: a Cloudflare alert showed "75% of today's traffic was just robots" and "48% of all traffic for the last 30 days is bots."
   - Two Australian marketing sites (SE Queensland audience) suddenly saw traffic dominated by Ireland (over 50% one day) and Norway (45.98k of 106.01k total in 24 hours): "constant pounding, 500 requests a minute."

2. **Good bots vs evil bots: know the signatures.**
   - Good bots (search crawlers, AI assistants, archivers, social, monitoring) have **identifiable user agents, resolve under reverse DNS to big data centres, follow `robots.txt`, and behave predictably.**
   - Evil bots (scrapers and spiders) come as **direct traffic with no referrer, unusual location or time, unusual volume, ignore `robots.txt` and `rel="nofollow"`/`noindex`, and fall into crawler traps** (deep facet scanning).
   - Tells: a "valid" user agent string from 2014, and spikes of thousands of requests every 12 hours.

3. **Mitigation is edge-first, then origin.**
   - Use a CDN (Cloudflare, CloudFront, F5, Fastly). The "baseball bat" against bad bots is the **managed challenge or proof-of-work**: small non-interactive JS challenges that gather browser signals.
   - If you have no CDN, self-host **TecharoHQ/anubis** (open source).
   - After challenging Norwegian traffic for 7 days: **280.73k 403-Forbidden vs 751 200-OK**. The scraper kept asking but failed the challenge.

4. **It's Whac-A-Mole.**
   - Ban or challenge by property, and bots move and retry from new locations ("goodbye Norway and Ireland, this is NOT Eurovision"). One example dropped 15K requests to about 1K mitigated.
   - The **"Canary" trick**: put one high-value page in the sitemap only, and `noindex` it. Humans never find it, scrapers hit it fast, and you ban them.

5. **Have a deliberate content strategy for AI ingestion, not just blocking.**
   - Emerging standard `/llms.txt`: plain text or Markdown, a curated concise summary, no nav, ads or JS, so it is cheap for models to read.
   - AI bots don't use it by default, so you **force them via `robots.txt`** (`Allow: /llms.txt`, `Disallow: /` per user-agent).
   - The `ai-robots-txt/ai.robots.txt` GitHub list tracks **150 AI bots and counting** (it was 141 two weeks prior).
   - Also **serve Markdown, not HTML, to bots** via content negotiation (`Accept: text/markdown`). Cloudflare ships a "Markdown for Agents" toggle.

6. **Defending content and images from AI training is a losing battle.**
   - Non-standard proposals: `noai` and `noimageai` meta tags, and the `X-Robots-Tag: noai` header (DeviantArt's NoAI).
   - Image-cloaking tools (Glaze, Nightshade from Dr Ben Zhao at U Chicago, Overlai, Mist) are largely abandoned and were defeated (Nightshade by LightShed).
   - "It's like DRM in the early 2000s... there's more money in using AI than protecting from AI."

## Mentioned in the talk
- Cloudflare (Super Bot Fight Mode, Crawlers Dashboard, Markdown for Agents), CloudFront, F5, Fastly
- TecharoHQ/anubis (open-source proof-of-work challenge)
- `/llms.txt` standard, `ai-robots-txt/ai.robots.txt` GitHub list (150+ AI bot user agents)
- Glaze, Nightshade, LightShed (anti-Nightshade), Overlai, Mist (image-protection tools)
- DeviantArt NoAI, `noai`/`noimageai` meta tags and `X-Robots-Tag: noai` header proposals
- Google Analytics, named bots: GPTBot, ClaudeBot, PerplexityBot, Bingbot, AmazonBot, ByteDance
