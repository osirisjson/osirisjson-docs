import { i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

// Shown below the title of the page.
const author = z.string().optional();

// Only published pages appear in search engines and the site search.
const sectionPage = z.object({
	title: z.string(),
	description: z.string(),
	author,
	status: z.enum(['sample', 'draft', 'published']),
});

export const collections = {
	docs: defineCollection({
		// Starlight's own loader publishes src/content/docs/ at the root of the OSIRIS JSON website.
		// Reading from src/content/ instead makes the folder path the page address:
		//   docs/producers/installation.mdx -> /docs/producers/installation/
		// Files in home/ are the exception. They hold the homepage (/) and the 404 page.
		loader: glob({
			base: './src/content',
			pattern: '{docs,home}/**/[^_]*.{md,mdx}',
			generateId: ({ entry }) =>
				entry
					.replace(/\.mdx?$/, '')
					.replace(/^home\//, '')
					.replace(/\/index$/, '')
					.toLowerCase(),
		}),
		schema: docsSchema({ extend: z.object({ author }) }),
	}),
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),

	// The home page of each section, such as specification/index.mdx for /specification/.
	// The pages in src/content/docs/ and src/content/home/ belong to Starlight's own collection.
	sections: defineCollection({
		loader: glob({
			base: './src/content',
			pattern: ['*/index.mdx', '!docs/index.mdx', '!home/index.mdx'],
			generateId: ({ entry }) => entry.replace(/\/index\.mdx$/, ''),
		}),
		schema: sectionPage,
	}),

	// The other pages of the download section, such as producers.mdx for /download/producers/.
	download: defineCollection({
		loader: glob({ base: './src/content/download', pattern: ['*.mdx', '!index.mdx'] }),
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
