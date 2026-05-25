import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.string().or(z.date()),
    image: z.string().optional(),
    excerpt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    visibility: z.enum(['public', 'private']).default('public'),
  }),
});

const prepLogs = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.string().or(z.date()),
    weight: z.number().optional(),
    weeksOut: z.number().optional(),
    photos: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    visibility: z.enum(['public', 'private']).default('public'),
  }),
});

export const collections = {
  blog,
  'prep-logs': prepLogs,
};
