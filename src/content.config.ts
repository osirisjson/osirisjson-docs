import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

// Only published pages appear in search engines and the site search.
const sectionPage = z.object({
	title: z.string(),
	description: z.string(),
	status: z.enum(['sample', 'draft', 'published']),
});

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema(),
	}),
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),

	// The home page of each section, such as specification/index.mdx for /specification/.
	// The documentation pages in src/content/docs/ belong to Starlight's own collection.
	sections: defineCollection({
		loader: glob({
			base: './src/content',
			pattern: ['*/index.mdx', '!docs/index.mdx'],
			generateId: ({ entry }) => entry.replace(/\/index\.mdx$/, ''),
		}),
		schema: sectionPage,
	}),

	// One file per version, such as v1.0.mdx, published at /specification/v1.0/.
	specification: defineCollection({
		loader: glob({
			base: './src/content/specification',
			pattern: 'v*.mdx',
			// Keep the dot in the address. The default would turn v1.0 into v10.
			generateId: ({ entry }) => entry.replace(/\.mdx$/, ''),
		}),
		schema: sectionPage.extend({
			version: z.string().regex(/^\d+\.\d+$/),
		}),
	}),
};
