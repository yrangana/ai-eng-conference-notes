# Contributing

Thanks for helping keep these notes accurate.

## Fixing a mistake

1. Find the talk's file in `content/<year>/<event>/`. The file name matches the talk's URL.
2. Edit the notes or the frontmatter.
3. Open a pull request saying what was wrong and, if you can, where the right version comes from (the recording, the slides or the speaker).

If you'd rather not use git, [open a correction issue](../../issues/new?template=correction.yml).

## Removal requests

If you're a speaker, or you represent one, and want notes, slides or a link removed, [open a removal request](../../issues/new?template=removal.yml). You don't need to give a reason. Content is removed first, and anything else is discussed afterwards.

## Adding an event

Add the event to `content/events.json` and put one markdown file per talk in `content/<year>/<event>/`, using an existing talk file as the template. Slides go in `public/<year>/<event>/slides/`. Only add slides you're entitled to share.

## Ground rules

- Keep notes factual and attributed. Quote speakers only where the recording or slides support it.
- Don't add personal details beyond what speakers published themselves (name, role, employer, public profile links).
- Pull requests are reviewed before merging, and nothing goes live until it's merged to `main`.
