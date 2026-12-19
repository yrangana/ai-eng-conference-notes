# Contributing

Thanks for helping keep these notes accurate and complete. Anyone can fix a mistake, fill a gap or add an event.

## Licences

By contributing, you agree that:

- notes and other written content you add (`content/**`) are shared under [CC BY 4.0](LICENSE-CONTENT.md)
- code you add (`src/`, config, scripts) is shared under the [MIT licence](LICENSE)

Slides and photos aren't covered by either licence. They stay with their owners.

## Fixing a mistake

1. Find the talk's file in `content/<year>/<event>/`. The file name matches the talk's URL.
2. Edit the notes or the frontmatter.
3. Open a pull request saying what was wrong and, if you can, where the right version comes from (the recording, the slides or the speaker).

If you'd rather not use git, [open a correction issue](../../issues/new?template=correction.yml).

## Removal requests

If you're a speaker, or you represent one, and want notes, slides or a link removed, [open a removal request](../../issues/new?template=removal.yml). You don't need to give a reason. Content is removed first, and anything else is discussed afterwards.

## Adding an event

1. Only add an event whose organiser has agreed to notes being published. Say so in your pull request.
2. Add the event to `content/events.json`, including its `published` and `updated` dates.
3. Put one markdown file per talk in `content/<year>/<event>/`, using an existing talk file as the template.
4. Slides go in `public/<year>/<event>/slides/`. Only add slides you're entitled to share.

When you change existing notes, update that event's `updated` date in `content/events.json` so search engines see the change.

## How notes are written

- **Independent and unofficial.** Don't present notes as official, or say or suggest that organisers or speakers endorse them.
- **General, not personal.** Write for any reader. Keep your own opinions and any promotion out of the notes.
- **Factual and attributed.** Report what the speaker said. Quote only where the recording or slides support it, and check names, products and numbers.
- **Speakers own their talks.** The notes summarise; credit ideas to the speaker.
- **Personal details.** Don't add anything beyond what speakers published themselves (name, role, employer, public profile links).
- **Plain style.** Short sentences, sentence-case headings, no filler.

AI help with drafting is fine, but a person must check the result against the source before opening a pull request.

## Getting listed

Add yourself to [`content/contributors.json`](content/contributors.json) in your pull request to appear on the [contributors page](https://ai-eng-conference-notes.pages.dev/contributors/).

## Before you open a pull request

```sh
npm install
npm run build   # must finish without errors
```

Pull requests are reviewed before merging, and nothing goes live until it's merged to `main`.
