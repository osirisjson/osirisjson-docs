// Checks that the OSIRIS JSON Core Schema files match the osirisjson/osiris repository, byte for byte.
// That repository is the source of truth: change a schema there first, then copy it here.
import fs from 'node:fs';
import path from 'node:path';

const source = 'https://raw.githubusercontent.com/osirisjson/osiris/main/schema';
const site = 'https://osirisjson.org/schema';

const files = fs
	.readdirSync('public/schema', { recursive: true, withFileTypes: true })
	.filter((entry) => entry.isFile())
	.map((entry) =>
		path
			.relative('public/schema', path.join(entry.parentPath, entry.name))
			.split(path.sep)
			.join('/'),
	);
if (!files.includes('v1.0/osiris.schema.json')) files.push('v1.0/osiris.schema.json');

async function check(file) {
	const response = await fetch(`${source}/${file}`, { signal: AbortSignal.timeout(20_000) });
	if (response.status === 404) return 'not found in osirisjson/osiris';
	if (!response.ok) return `could not read the source, HTTP ${response.status}`;
	const expected = Buffer.from(await response.arrayBuffer());

	// The source file, and the copy in the built site.
	for (const copy of [`public/schema/${file}`, `dist/schema/${file}`]) {
		if (!fs.existsSync(copy)) {
			return `${copy} is missing${copy.startsWith('dist/') ? ', run "npm run build" first' : ''}`;
		}
		if (!fs.readFileSync(copy).equals(expected)) {
			return `${copy} differs from ${source}/${file}`;
		}
	}
	if (JSON.parse(expected.toString('utf8')).$id !== `${site}/${file}`) {
		return `$id is not ${site}/${file}`;
	}
}

let failed = false;
for (const file of files) {
	const problem = await check(file).catch((error) => `could not be checked, ${error.message}`);
	if (problem) failed = true;
	console[problem ? 'error' : 'log'](`${file}: ${problem ?? 'matches osirisjson/osiris'}`);
}
process.exit(failed ? 1 : 0);
