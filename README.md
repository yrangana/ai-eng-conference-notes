# Conference notes

Unofficial notes from AI engineering conferences, written up talk by talk. Each talk has a short summary, the main points, a few slides from the room, a link to its official page and links to the speakers.

**Live site:** https://ai-eng-conference-notes.pages.dev

| Event | Talks | Notes |
|---|---|---|
| [AI Engineer Sydney 2026](https://ai-eng-conference-notes.pages.dev/2026/sydney/) (7 and 8 December) | 90 | [`content/2026/sydney`](content/2026/sydney) |

## How these were made

The notes were written with AI help from the conference's live captions and slide feed (the [AgentPass](https://agents.conffab.com/aie-syd-26)), then cleaned up and spot-checked. They may contain transcription mistakes: speech-to-text sometimes mishears product names and numbers. Recordings, when published, are on [Conffab](https://conffab.com/) (some need a paid plan). Each talk links to its official page on Web Directions, which has the abstract.

These are not official notes and aren't endorsed by the organisers or the speakers. Thanks to [Web Directions](https://webdirections.org/) for running the event.

## Corrections and removals

Anyone can help keep these accurate.

- **Something wrong?** [Open a correction](../../issues/new?template=correction.yml), or edit the talk's markdown file and open a pull request.
- **Speaker and want your notes, slides or link removed?** [Open a removal request](../../issues/new?template=removal.yml). Removals happen first and get discussed later.

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Repo layout

```
content/
  events.json              one entry per event
  2026/sydney/*.md         one file per talk (frontmatter + notes)
public/2026/sydney/slides/ one image per talk (2 to 4 slides stacked)
src/                       the Astro site
```

Each talk file starts with frontmatter (title, speakers, time, room, topics, official page, speaker links) followed by the notes in markdown.

## Running it locally

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # static site in dist/
```

The site deploys automatically to Cloudflare Pages when changes are merged to `main`.

## Licence

Code is [MIT](LICENSE). Notes are [CC BY 4.0](LICENSE-CONTENT.md). Slide images belong to their owners and aren't covered by either licence; see [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
