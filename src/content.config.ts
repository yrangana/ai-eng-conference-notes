import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One markdown file per talk, stored as content/<year>/<event>/<talk>.md
const talks = defineCollection({
  loader: glob({ base: './content', pattern: '*/*/*.md' }),
  schema: z.object({
    title: z.string(),
    speakers: z.string(),
    day: z.number(),
    date: z.coerce.date(),
    time: z.string(),
    duration: z.number(),
    room: z.string(),
    summary: z.string(),
    topics: z.array(z.string()),
    highlight: z.boolean().default(false),
    officialPage: z.string().default(''),
    slides: z.string().default(''),
    slideCount: z.number().default(0),
    partlyFromCaptions: z.boolean().default(false),
    links: z.array(z.object({ name: z.string(), linkedin: z.string() })).default([]),
  }),
});

export const collections = { talks };
