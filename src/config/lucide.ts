// Every icon of the OSIRIS JSON website comes from Lucide, https://lucide.dev/icons/
// This file also replaces Starlight's own icons, so `<Card icon="puzzle">` and
// `icon: puzzle` in a page accept any Lucide name. Lucide has no logos, so the
// logos of companies and products stay as they are in Starlight.
import fs from 'node:fs';
import { Icons } from '../../node_modules/@astrojs/starlight/dist/components-internals/Icons.js';

const folder = 'node_modules/lucide-static/icons';

/** The drawing of a Lucide icon, to place inside an `<svg viewBox="0 0 24 24">`. */
export function lucide(name: string): string {
	const file = `${folder}/${name}.svg`;
	if (!fs.existsSync(file)) {
		throw new Error(`Unknown icon "${name}". Find the names at https://lucide.dev/icons/`);
	}
	const shapes = fs
		.readFileSync(file, 'utf8')
		.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '')
		.replace(/\s*\n\s*/g, '');
	return `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes}</g>`;
}

/** A Lucide icon as a CSS image, for styles that cannot use a file. */
export const lucideUrl = (name: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" color="black">${lucide(name)}</svg>`,
	)}")`;

/**
 * Lucide icons for Mermaid diagrams, such as `A@{ icon: "lucide:server" }`.
 * Only those used in a page, because the browser downloads them.
 */
export function diagramIcons() {
	const names = fs
		.readdirSync('src', { recursive: true, encoding: 'utf8' })
		.filter((file) => /\.mdx?$/.test(file))
		.flatMap((file) => [
			...fs.readFileSync(`src/${file}`, 'utf8').matchAll(/icon: *["']lucide:([a-z0-9-]+)["']/g),
		])
		.map(([, name]) => name!);
	return {
		prefix: 'lucide',
		width: 24,
		height: 24,
		icons: Object.fromEntries([...new Set(names)].map((name) => [name, { body: lucide(name) }])),
	};
}

// Starlight's names on the left, Lucide's on the right.
const renamed: Record<string, string> = {
	'up-caret': 'chevron-up',
	'down-caret': 'chevron-down',
	'right-caret': 'chevron-right',
	'left-caret': 'chevron-left',
	'up-arrow': 'arrow-up',
	'down-arrow': 'arrow-down',
	'right-arrow': 'arrow-right',
	'left-arrow': 'arrow-left',
	bars: 'menu',
	translate: 'languages',
	document: 'file-text',
	'add-document': 'file-plus',
	setting: 'settings',
	'link-alt': 'link',
	external: 'external-link',
	desktop: 'monitor',
	'mobile-android': 'smartphone',
	window: 'app-window',
	'code-branch': 'git-branch',
	'open-book': 'book-open',
	notes: 'notebook-text',
	information: 'info',
	magnifier: 'search',
	'forward-slash': 'slash',
	close: 'x',
	error: 'circle-alert',
	warning: 'triangle-alert',
	'approve-check-circle': 'circle-check',
	'approve-check': 'check',
	'question-circle': 'circle-question-mark',
	question: 'circle-question-mark',
	'list-format': 'list',
	analytics: 'chart-column',
	random: 'shuffle',
	padlock: 'lock',
	comment: 'message-square',
	'comment-alt': 'message-square-text',
	email: 'mail',
	'seti:folder': 'folder',
	'seti:default': 'file',
	'seti:json': 'file-braces',
	'seti:markdown': 'file-text',
	'seti:image': 'file-image',
	'seti:shell': 'file-terminal',
	'seti:powershell': 'file-terminal',
	'seti:lock': 'file-lock',
};

const lucideNames = fs
	.readdirSync(folder)
	.filter((file) => file.endsWith('.svg'))
	.map((file) => file.slice(0, -4));

const replacements: Record<string, string> = {
	// In Lucide this is the fruit, in Starlight the logo.
	...Object.fromEntries(
		lucideNames.filter((name) => name !== 'apple').map((name) => [name, lucide(name)]),
	),
	...Object.fromEntries(
		Object.keys(Icons)
			.filter((name) => name.startsWith('seti:'))
			.map((name) => [name, lucide('file-code')]),
	),
	...Object.fromEntries(Object.entries(renamed).map(([name, icon]) => [name, lucide(icon)])),
};

// For notes, heading links and file trees, which Starlight prepares outside Vite.
// Import this file before Starlight, because Starlight reads some icons when it loads.
Object.assign(Icons, replacements);

/** Vite plugin that makes the same change for Starlight's components. */
export const lucideIcons = {
	name: 'osirisjson-lucide-icons',
	enforce: 'pre' as const,
	transform(code: string, id: string) {
		if (!id.split('?')[0]!.endsWith('/starlight/dist/components-internals/Icons.js')) return;
		return { code: `${code}\nObject.assign(Icons, ${JSON.stringify(replacements)});`, map: null };
	},
};
