// Checks the design rules of the OSIRIS JSON website:
//   1. Color codes are only in src/styles/tokens.css.
//   2. Styles are only in src/styles/, not in components or pages.
//   3. Fonts and icons are not loaded from Google as precedent releases.
//   4. Text, borders and focus outlines are easy to see on every background (WCAG 2.2 AA).
import fs from 'node:fs';
import path from 'node:path';

const tokens = path.normalize('src/styles/tokens.css');
const problems = [];

const files = fs
	.readdirSync('src', { recursive: true, withFileTypes: true })
	.filter((entry) => entry.isFile())
	.map((entry) => path.join(entry.parentPath, entry.name))
	.concat('astro.config.mjs');

const colorCode = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgb|hsl|oklch|oklab)a?\(/i;
const googleFonts = /fonts\.g(oogle|static)|material-symbols/i;
const inlineStyle = /<style\b|\sstyle=|\.style\b|setAttribute\(\s*['"]style/i;

for (const file of files) {
	const isPage = /\.(astro|mdx?|html|[cm]?[jt]sx?)$/.test(file);
	// Not in Markdown, where # is also used for headings, links and issue numbers.
	const mayHaveColors = /\.(astro|css|html|[cm]?[jt]sx?)$/.test(file) && file !== tokens;
	if (!isPage && !file.endsWith('.css')) continue;
	const lines = fs.readFileSync(file, 'utf8').split('\n');
	lines.forEach((line, i) => {
		if (googleFonts.test(line)) problems.push(`${file}:${i + 1} uses Google fonts or icons.`);
		const color = mayHaveColors && line.match(colorCode);
		if (color) problems.push(`${file}:${i + 1} has a color code, ${color[0]}. Use ${tokens}.`);
		if (isPage && inlineStyle.test(line))
			problems.push(`${file}:${i + 1} has its own styles. Move them to src/styles/.`);
	});
}

const palette = Object.fromEntries(
	[...fs.readFileSync(tokens, 'utf8').matchAll(/--osirisjson-([a-z-]+): (#[0-9a-f]{6});/g)].map(
		([, name, code]) => [name, code],
	),
);

function luminance(code) {
	const [r, g, b] = [1, 3, 5].map((i) => {
		const value = parseInt(code.slice(i, i + 2), 16) / 255;
		return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
	const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (light + 0.05) / (dark + 0.05);
}

const blues = ['baritone-blue', 'midnight', 'navy', 'indigo'];
const creams = ['parchment', 'alabaster', 'ivory', 'linen'];
const rules = [
	// Text
	{ colors: ['parchment', 'alabaster', 'ivory', 'fog', 'mist', 'yellow'], on: blues, min: 4.5 },
	{ colors: ['parchment', 'alabaster', 'ivory', 'fog', 'yellow'], on: ['slate'], min: 4.5 },
	{ colors: ['steel', 'coral'], on: ['baritone-blue', 'midnight', 'navy'], min: 4.5 },
	{ colors: ['baritone-blue'], on: ['ivory', 'yellow', 'sky', 'green', 'coral'], min: 4.5 },
	{
		colors: ['baritone-blue', 'navy', 'indigo', 'pewter', 'ocean', 'moss', 'ochre', 'crimson'],
		on: creams,
		min: 4.5,
	},
	{ colors: ['baritone-blue'], on: ['sand'], min: 4.5 },
	// Borders, focus outlines and icons
	{ colors: ['plum'], on: creams, min: 3 },
	{ colors: ['steel', 'yellow', 'sky', 'green', 'violet', 'red'], on: blues, min: 3 },
];

let pairs = 0;
for (const { colors, on, min } of rules) {
	for (const color of colors) {
		for (const background of on) {
			pairs++;
			if (!palette[color] || !palette[background]) {
				problems.push(`${color} or ${background} is missing from ${tokens}.`);
				continue;
			}
			const ratio = contrast(palette[color], palette[background]);
			if (ratio < min)
				problems.push(`${color} on ${background} has contrast ${ratio.toFixed(2)}, needs ${min}.`);
		}
	}
}

for (const problem of problems) console.error(problem);
console.log(
	`Checked styles in ${files.length} files and ${pairs} color pairs: ${problems.length} problems.`,
);
process.exit(problems.length ? 1 : 0);
