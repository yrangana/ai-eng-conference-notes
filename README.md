# Conference notes

Unofficial notes from AI engineering conferences, written up talk by talk. Each talk has a short summary, the main points, a few slides from the room, a link to its official page and links to the speakers.

**Live site:** https://ai-eng-conference-notes.pages.dev

| Event | Talks | Notes |
|---|---|---|
| [AI Engineer Sydney 2026](https://ai-eng-conference-notes.pages.dev/2026/sydney/) (7 and 8 December) | 90 | [`content/2026/sydney`](content/2026/sydney) |
| [AI Engineer Melbourne 2026](https://ai-eng-conference-notes.pages.dev/2026/melbourne/) (3 and 4 June) | 73 | [`content/2026/melbourne`](content/2026/melbourne) |

Besides the talks, each event has a summary of what the speakers agreed and disagreed on, a schedule, a replay of the day, a map of ideas and a short story-style version. Every speaker has a page at `/speaker/<name>/`, which also lists their talks at the other event.

## How these were made

An AI agent wrote the notes from each conference's live captions and slide text, which the organiser publishes through [AgentPass](https://agents.conffab.com/aie-syd-26), then they were tidied and spot-checked. They may contain transcription mistakes: speech-to-text sometimes mishears product names and numbers. Each talk links to its official page on Web Directions, which has the abstract.

These are not official notes and aren't endorsed by the organisers or the speakers. Thanks to [Web Directions](https://webdirections.org/) for running the events.

## Corrections and removals

Anyone can help keep these accurate.

- **Something wrong?** [Open a correction](../../issues/new?template=correction.yml), or edit the talk's markdown file and open a pull request.
- **Speaker and want your notes, slides or link removed?** [Open a removal request](../../issues/new?template=removal.yml). Removals happen first and get discussed later.

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Repo layout

```
content/
  events.json                 one entry per event
  2026/sydney/*.md            one file per talk (frontmatter + notes)
  2026/sydney-overview.json   summary themes, quotes, where speakers agreed and disagreed
  2026/sydney-speakers.json   speakers, roles and links
  2026/sydney-headshots.json  official headshots by name
  2026/melbourne*             the same for Melbourne
public/2026/<event>/
  slides/<talk>/              2 to 6 slides per talk, full size and thumbnail
  photos/, speakers/          speaker photos
  og/, quotes/                share images
  slide-text.json             slide text for search
src/                          the Astro site
```

Each talk file starts with frontmatter (title, speakers, day, time, room, topics, official page, speaker links) followed by the notes in markdown.

## Running it locally

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # static site in dist/
```

The site deploys automatically to Cloudflare Pages when changes are merged to `main`.

## Forking it

The built site and everything it needs is in this repo, so a fork builds as it is. To publish your own copy, change these:

- `site` in `astro.config.mjs`, so canonical links and the sitemap use your address
- `REPO` and `MAINTAINER` in `src/data/site.ts`, and `content/contributors.json`
- the `google-site-verification` tag in `src/layouts/Base.astro` (remove it or use your own)

The scripts that turn the raw captures into notes and images, and the raw captures themselves, aren't in this repo. You can edit notes and add events by hand, as described in [CONTRIBUTING.md](CONTRIBUTING.md).

## Licences

- **Code:** [MIT](LICENSE).
- **Notes:** [CC BY 4.0](LICENSE-CONTENT.md). Share and adapt them, including commercially, with credit.
- **Slides and photos:** they belong to their owners and aren't covered by either licence. See [LICENSE-CONTENT.md](LICENSE-CONTENT.md).

## Maintainer and contributors

Site built and maintained by [Yasiru Rangana](https://yasirurangana.com). Contributions are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md). Contributors are listed on the [contributors page](https://ai-eng-conference-notes.pages.dev/contributors/).
