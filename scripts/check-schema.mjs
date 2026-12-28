// Checks that the published OSIRIS JSON Core Schema files are unchanged, byte for byte.
// Tools and documents depend on these exact files. Never edit or reformat them:
// a new schema version gets its own folder and its own entry below.
import { createHash } from 'node:crypto';
import fs from 'node:fs';

const schemas = [
	{
		path: 'schema/v1.0/osiris.schema.json',
		id: 'https://osirisjson.org/schema/v1.0/osiris.schema.json',
		sha256: 'cc227b581c0d0379e91b67630151de31aa1b00bf831cfcf3044c936f0e4f2301',
	},
];

let failed = false;
for (const { path, id, sha256 } of schemas) {
	// The source file, and the copy in the built site.
	for (const file of [`public/${path}`, `dist/${path}`]) {
		let problem;
		if (!fs.existsSync(file)) {
			problem = file.startsWith('dist/') ? 'missing, run "npm run build" first' : 'missing';
		} else {
			const bytes = fs.readFileSync(file);
			const digest = createHash('sha256').update(bytes).digest('hex');
			if (digest !== sha256) problem = `SHA-256 is ${digest}, expected ${sha256}`;
			else if (JSON.parse(bytes.toString('utf8')).$id !== id) problem = `$id is not ${id}`;
		}
		if (problem) failed = true;
		console[problem ? 'error' : 'log'](`${file}: ${problem ?? 'unchanged'}`);
	}
}
process.exit(failed ? 1 : 0);
