// @ts-check
import { defineConfig, svgoOptimizer } from 'astro/config';
// Keep this above the Starlight import. See the comments in the file.
import { diagramIcons, lucideIcons, lucideUrl } from './src/config/lucide.ts';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { codeActions } from './src/config/code-actions.ts';
import { notifyMock } from './src/config/notify-mock.ts';
import { palette } from './src/config/palette.ts';
import { starlightSidebar } from './src/config/sidebar.ts';

/** Adds the component page at /ui/ while you run `npm run dev`. It is never published. */
const uiPage = {
	name: 'osirisjson-ui-page',
	hooks: {
		/** @param {{ command: string, injectRoute: (route: { pattern: string, entrypoint: string }) => void }} options */
		'astro:config:setup': ({ command, injectRoute }) => {
			if (command === 'dev') {
				injectRoute({ pattern: '/ui/', entrypoint: './src/ui-page/index.astro' });
			}
		},
	},
};

export default defineConfig({
	experimental: {
		// For SVG files that are part of the page, such as logos in cards. They take the text color
		// and CSS sets their size. Two files can use the same internal names, which mixes up their
		// shapes, so each file gets its own.
		svgOptimizer: svgoOptimizer({
			plugins: [
				'convertStyleToAttrs',
				{
					name: 'preset-default',
					params: { overrides: { convertColors: { currentColor: true } } },
				},
				'prefixIds',
				'removeDimensions',
			],
		}),
	},
	site: 'https://osirisjson.org',
	// Pages keep the plain quotes and hyphens of their source.
	markdown: { smartypants: false },
	integrations: [
		mermaid({
			theme: 'base',
			autoTheme: false,
			iconPacks: [{ name: 'lucide', icons: diagramIcons() }],
			// Colors from src/styles/tokens.css. Mermaid cannot read CSS variables, so MermaidZoom.astro
			// replaces these with the colors of the dark or light theme.
			mermaidConfig: {
				fontFamily: "'JetBrains Mono Variable', monospace",
				themeVariables: {
					fontFamily: "'JetBrains Mono Variable', monospace",
					darkMode: true,
					background: palette.navy,
					primaryColor: palette['baritone-blue'],
					primaryTextColor: palette.parchment,
					primaryBorderColor: palette.steel,
					secondaryColor: palette.indigo,
					tertiaryColor: palette['baritone-blue'],
					tertiaryTextColor: palette.parchment,
					tertiaryBorderColor: palette.steel,
					lineColor: palette.mist,
					textColor: palette.parchment,
					edgeLabelBackground: palette.navy,
					clusterBkg: palette.midnight,
					clusterBorder: palette.yellow,
				},
			},
		}),
		starlight({
			title: 'OSIRIS JSON',
			logo: {
				src: './src/assets/logo/osirisjson-logo-color-negative.svg',
				alt: 'OSIRIS JSON',
				replacesTitle: true,
			},
			customCss: [
				'./src/styles/osirisjson-theme.css',
				'./src/styles/tokens.css',
				'./src/styles/ui.css',
				'./src/styles/icons.css',
				'./src/styles/home.css',
			],
			// Use Starlight's Markdown features, such as notes and heading links, outside src/content/docs/.
			markdown: {
				processedDirs: [
					'./src/content/home/',
					'./src/content/specification/',
					'./src/content/lexicon/',
					'./src/content/integrations/',
					'./src/content/artwork/',
					'./src/content/download/',
					'./src/ui-page/',
				],
			},
			editLink: {
				baseUrl: 'https://github.com/osirisjson/osirisjson-docs/edit/dev/',
			},
			expressiveCode: {
				plugins: [codeActions],
				minSyntaxHighlightingColorContrast: 6, // code stays readable on the lighter end of its box
				styleOverrides: {
					borderRadius: '0.5rem',
					borderColor: 'var(--osirisjson-table-border)',
					codeBackground: 'var(--osirisjson-code-bg)',
					frames: { copyIcon: lucideUrl('copy') },
				},
			},
			components: {
				PageFrame: './src/components/PageFrame.astro',
				Hero: './src/components/Hero.astro',
				Header: './src/components/Header.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				Footer: './src/components/Footer.astro',
				PageTitle: './src/components/PageTitle.astro',
				Head: './src/components/Head.astro',
				TableOfContents: './src/components/TableOfContents.astro',
				Sidebar: './src/components/ui/sidebar/Sidebar.astro',
			},
			sidebar: starlightSidebar,
		}),
		uiPage,
		notifyMock,
		sitemap({
			// Sample pages for now, development is in progress
			filter: (page) =>
				!/\/(artwork|download|integrations|lexicon|specification|tutorials)\//.test(page),
		}),
	],
	vite: {
		plugins: [lucideIcons, tailwindcss()],
		build: {
			cssMinify: 'esbuild',
		},
	},
});
