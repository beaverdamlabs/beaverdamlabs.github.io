import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { people } from './data/people';

const projects = defineCollection({
  loader: file('src/data/projects.yaml'),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    status: z.enum(['active', 'shipped', 'archived', 'idea']),
    year: z.number().int(),
    home: z.boolean().default(true),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

const authors = Object.keys(people) as [keyof typeof people, ...(keyof typeof people)[]];

const notes = defineCollection({
  loader: glob({ base: './src/notes', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    authors: z.array(z.enum(authors)).min(1),
    draft: z.boolean().default(false), // never published
    unlisted: z.boolean().default(false), // published, but only reachable by its link
  }),
});

export const collections = { projects, notes };
