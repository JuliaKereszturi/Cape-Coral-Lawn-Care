// Blog posts live in src/content/blog/ as Markdown files.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    image: z.string().optional(), // a photo in src/assets/images, e.g. '/storm-services.avif'
    imageAlt: z.string().optional(),
    category: z.string().default('Lawn Care'),
  }),
});

export const collections = { blog };
