import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema (PSG approved design, see README of the design handoff)
	schema: ({ image }) =>
		z.object({
			title: z.string().max(70), // aim for < 60 characters
			description: z.string().max(170), // meta description, aim for < 160
			subtitle: z.string().optional(), // one line under the H1
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image(), // REQUIRED: robot cover, 1200x630
			heroImageAlt: z.string(),
			author: z.string().default('Charles Leikauf'),
			category: z.enum([
				'AI & Automation',
				'Client Acquisition',
				'Pricing & Retainers',
				'Niches',
				'Fractional CFO Basics',
			]),
			keyword: z.string(),
			readingTime: z.string(),
			keyTakeaways: z.array(z.string()).min(3).max(8),
			faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(5),
			cta: z.object({ title: z.string(), text: z.string(), label: z.string(), href: z.string() }),
		}),
});

export const collections = { blog };
