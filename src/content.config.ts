import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Every Markdown file in `src/content/blog/` is an article. Its file name is its address. */
const blog = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/blog' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			/** One or two sentences, for the card of the article. */
			summary: z.string(),
			topic: z.string(),
			/** Place in the list: the lowest number goes first. */
			order: z.number(),
			photo: image(),
			alt: z.string(),
			/** Part of the photo to keep in view. */
			position: z.string().optional(),
		}),
});

export const collections = { blog };
