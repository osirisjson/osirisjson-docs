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
			theme: 'base',
			autoTheme: false,
			// Colors from src/styles/osirisjson-theme.css. Mermaid cannot read CSS variables.
			mermaidConfig: {
				themeVariables: {
					darkMode: true,
					background: '#0a2237',
					primaryColor: '#142c49',
					primaryTextColor: '#faf9f5',
					primaryBorderColor: '#6f8093',
					secondaryColor: '#23355f',
					tertiaryColor: '#0a2237',
					tertiaryTextColor: '#faf9f5',
					tertiaryBorderColor: '#6f8093',
					lineColor: '#a9b1b6',
					textColor: '#faf9f5',
					edgeLabelBackground: '#0a2237',
					clusterBkg: '#061d2e',
					clusterBorder: '#6f8093',
				},
			},
		}),
		starlight({
			title: 'OSIRIS JSON Docs',
			logo: {
				src: './src/assets/logo/osirisjson-logo-color-negative.svg',
				alt: 'OSIRIS JSON',
				replacesTitle: true,
			},
			customCss: ['./src/styles/osirisjson-theme.css'],
			// Use Starlight's Markdown features, such as notes and heading links, outside src/content/docs/.
			markdown: {
				processedDirs: [
					'./src/content/home/',
					'./src/content/specification/',
					'./src/content/lexicon/',
					'./src/content/artwork/',
					'./src/content/download/',
				],
			},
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
			filter: (page) => !/\/(artwork|download|lexicon|specification)\//.test(page),
		}),
	],
	vite: {
		build: {
			cssMinify: 'esbuild',
		},
	},
});
