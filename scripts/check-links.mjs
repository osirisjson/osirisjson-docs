// Checks that every internal link, image and heading anchor in the built site resolves.
// Run after `npm run build`. External URLs are not requested.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.argv[2] ?? 'dist');
const origin = 'https://site.invalid';

if (!fs.existsSync(dist)) {
	console.error(`${dist} not found. Run "npm run build" first.`);
	process.exit(1);
}

const files = fs
	.readdirSync(dist, { recursive: true, withFileTypes: true })
	.filter((entry) => entry.isFile())
	.map((entry) => '/' + path.relative(dist, path.join(entry.parentPath, entry.name)));
const published = new Set(files);
const pages = new Map(
	files
		.filter((file) => file.endsWith('.html'))
		.map((file) => [file, fs.readFileSync(path.join(dist, file), 'utf8')]),
);
const anchors = new Map(
	[...pages].map(([file, html]) => [
		file,
		new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1])),
	]),
);

const problems = new Map();
for (const [file, html] of pages) {
	const base = origin + file.replace(/index\.html$/, '');
	for (const [, raw] of html.matchAll(
		/<(?:a|img|link|script|source)\b[^>]*?\s(?:href|src)="([^"]*)"/g,
	)) {
		const href = raw.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
		let url;
		let reason;
		try {
			url = new URL(href, base);
			if (url.origin !== origin) continue;
			const pathname = decodeURIComponent(url.pathname);
			const target = [pathname, `${pathname}index.html`, `${pathname}/index.html`].find((item) =>
				published.has(item),
			);
			const hash = decodeURIComponent(url.hash.slice(1));
			if (!target) reason = 'missing page or file';
			else if (hash && anchors.has(target) && !anchors.get(target).has(hash))
				reason = 'missing anchor';
		} catch {
			reason = 'invalid URL';
		}
		if (!reason) continue;
		const key = `${reason}: ${href}`;
		if (!problems.has(key)) problems.set(key, new Set());
		problems.get(key).add(file);
	}
}

for (const [problem, sources] of problems) {
	const [first, ...rest] = sources;
	console.error(`${problem} (in ${first}${rest.length ? ` and ${rest.length} more` : ''})`);
}
console.log(`Checked ${pages.size} pages: ${problems.size} broken links.`);
process.exit(problems.size ? 1 : 0);
