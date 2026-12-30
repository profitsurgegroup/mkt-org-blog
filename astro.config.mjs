// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://blog.profitsurgegroup.com',
	integrations: [mdx(), sitemap()],
	// The site's home page is the blog index.
	redirects: {
		'/': '/blog',
	},
});
