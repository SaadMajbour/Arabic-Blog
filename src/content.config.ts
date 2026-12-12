import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['feature', 'interview']),
    dossier: z.enum(['basketball', 'payments']),
    author: z.string(),
    order: z.number(),
  }),
});

export const collections = { articles };
