import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // One measured or concrete result, shown on cards.
      result: z.string(),
      summary: z.string(),
      category: z.enum(['robotics', 'perception', 'embedded', 'cloud']),
      period: z.coerce.string(),
      role: z.string(),
      team: z.string().optional(),
      stack: z.array(z.string()),
      metrics: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .default([]),
      repo: z.url().optional(),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      video: z
        .object({ name: z.string(), alt: z.string(), webm: z.boolean().default(true) })
        .optional(),
      featured: z.boolean().default(false),
      coursework: z.boolean().default(false),
      // Slug of a larger project this one is part of.
      partOf: z.string().optional(),
      order: z.number().default(100),
    }),
});

export const collections = { projects };
