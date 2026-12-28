// Checks that every address in scripts/old-addresses.txt still works in the built site.
// Run after `npm run build`. It follows the rules in _redirects the way Cloudflare does:
// the first matching rule wins, and a rule applies even if a file has the same address.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.argv[2] ?? 'dist');
const list = process.argv[3] ?? new URL('./old-addresses.txt', import.meta.url);

if (!fs.existsSync(path.join(dist, '_redirects'))) {
	console.error(`${dist}/_redirects not found. Run "npm run build" first.`);
	process.exit(1);
}

const readLines = (file) =>
	fs
		.readFileSync(file, 'utf8')
		.split('\n')
		.map((line) => line.trim())
		.filter((line) => line && !line.startsWith('#'));

const rules = readLines(path.join(dist, '_redirects')).map((line) => {
	const [from, to] = line.split(/\s+/);
	return { from, to };
});

function redirect(address) {
	for (const { from, to } of rules) {
		if (from === address) return to;
		if (from.endsWith('*') && address.startsWith(from.slice(0, -1)))
			return to.replace(':splat', address.slice(from.length - 1));
	}
}

const isFile = (file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false;
const opens = (address) =>
	isFile(path.join(dist, address, address.endsWith('/') ? 'index.html' : ''));

function check(address, expected) {
	let target = redirect(address);
	// Without the final slash, Cloudflare adds it to the new address in a second step.
	if (target && `${target}/` === expected && !address.endsWith('/')) target = expected;
	if (!expected) {
		if (target) return `redirects to ${target}, but must open directly`;
		return opens(address) ? undefined : 'is missing';
	}
	if (!target) return `has no redirect to ${expected}`;
	if (target !== expected) return `redirects to ${target} instead of ${expected}`;
	if (redirect(target)) return `needs more than one redirect to reach ${redirect(target)}`;
	return opens(target) ? undefined : `redirects to ${target}, which does not exist`;
}

const problems = [];
const lines = readLines(list);
for (const line of lines) {
	const [address, expected] = line.split(/\s+->\s+/);
	// People also link to pages without the final slash.
	const forms = expected ? [address, address.replace(/\/$/, '')] : [address];
	for (const form of new Set(forms)) {
		const problem = check(form, expected);
		if (problem) problems.push(`${form} ${problem}`);
	}
}

for (const problem of problems) console.error(problem);
console.log(`Checked ${lines.length} old addresses: ${problems.length} problems.`);
process.exit(problems.length || !lines.length ? 1 : 0);
