import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cases = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    eyebrow: z.string(),
    summary: z.string(),
    problem: z.string(),
    solution: z.string(),
    result: z.string(),
    year: z.number().int(),
    status: z.string(),
    featured: z.boolean(),
    order: z.number().int(),
    technologies: z.array(z.string()).min(1),
    capabilities: z.array(z.string()).min(3),
    evidence: z.array(z.string()).min(1),
    repositoryUrl: z.url(),
    demoUrl: z.url().optional(),
    cover: z.string().optional(),
    theme: z.enum(['gateway', 'copilot']),
    confidentialityNote: z.string().optional(),
  }),
});

export const collections = { cases };
