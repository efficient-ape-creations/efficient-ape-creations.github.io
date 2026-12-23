import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SITE } from './config/site';

const plugins = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/plugins' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    status: z.enum(['available', 'beta', 'coming-soon']),
    price: z.string(),
    format: z.string(),
    gumroadUrl: z.url().default(SITE.gumroadStoreUrl),
    kofiUrl: z.url().default(SITE.kofiUrl),
    features: z.array(z.string()),
    dryAudio: z.string().optional(),
    wetAudio: z.string().optional(),
    featured: z.boolean().default(false),
    // Optional technical spec metadata
    version: z.string().optional(),
    category: z.string().optional(),
    latency: z.string().optional(),
    license: z.string().default('GPLv3 (source included)'),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { plugins, blog };
