// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import sitemap from '@astrojs/sitemap';
import { starlightSidebar } from './src/config/sidebar.ts';

export default defineConfig({
	site: 'https://osirisjson.org',
	integrations: [
		mermaid({
			theme: 'default',
			autoTheme: false,
		}),
		starlight({
			title: 'OSIRIS JSON Docs',
			logo: {
				src: './src/assets/logo/osiris-logo-color-positive.svg',
				alt: 'OSIRIS JSON',
				replacesTitle: true,
			},
			customCss: ['./src/styles/osirisjson-theme.css'],
			// Use Starlight's Markdown features, such as notes and heading links, outside src/content/docs/.
			markdown: { processedDirs: ['./src/content/specification/', './src/content/lexicon/'] },
			editLink: {
				baseUrl: 'https://github.com/osirisjson/osirisjson-docs/edit/dev/',
			},
			expressiveCode: {
				styleOverrides: {
					borderRadius: '0.5rem',
					borderColor: 'var(--osirisjson-table-border)',
					codeBackground: 'var(--osirisjson-code-bg)',
				},
			},
			components: {
				Header: './src/components/Header.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				MobileMenuFooter: './src/components/MobileMenuFooter.astro',
				MobileMenuToggle: './src/components/MobileMenuToggle.astro',
				EditLink: './src/components/EditLink.astro',
				Footer: './src/components/Footer.astro',
				PageTitle: './src/components/PageTitle.astro',
				Head: './src/components/Head.astro',
				TableOfContents: './src/components/TableOfContents.astro',
				Sidebar: './src/components/ui/sidebar/Sidebar.astro',
			},
			sidebar: starlightSidebar,
		}),
		sitemap({
			// Sample pages for now, development is in progress
			filter: (page) => !/\/(lexicon|specification)\//.test(page),
		}),
	],
	vite: {
		build: {
			cssMinify: 'esbuild',
		},
	},
});
