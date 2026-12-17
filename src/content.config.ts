import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog collection schema: PSG approved design v2 (merged from the design handoff).
const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(), // H1 headline
			subtitle: z.string().optional(), // subheadline under the H1 (left out when a post has none)
			description: z.string().max(170), // meta description (< 160 ideal)
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image(), // REQUIRED: robot cover, 1200x630
			heroImageAlt: z.string(),
			author: z.string().default('Charles Leikauf'),
			authorRole: z.string().default('Founder & CEO, Profit Surge Group'),
			category: z.enum(['AI & Automation', 'Client Acquisition', 'Pricing & Retainers', 'Niches', 'Fractional CFO Basics']),
			keyword: z.string(),
			readingTime: z.string(),
			keyTakeaways: z.array(z.string()).min(3).max(8),
			faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(5),
			ctaHref: z.string().optional(), // link for the "SHOW ME HOW" card; defaults in CtaCard.astro
		}),
});

export const collections = { blog };
