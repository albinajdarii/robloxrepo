import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum([
      'Players',
      'Safety',
      'Families',
      'Design',
      'Development',
      'Publishing',
      'Community',
      'Reviews',
      'Experiments',
    ]),
    image: z.string().startsWith('/images/').optional(),
    readingTime: z.string(),
    featured: z.boolean().default(false),
    sources: z
      .array(
        z.object({
          label: z.string(),
          url: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = { guides };
