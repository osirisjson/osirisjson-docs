// The Markdown source of every page, such as /docs/introduction/welcome.md for
// /docs/introduction/welcome/. The "View Markdown" button of a page opens it.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';

export const getStaticPaths = (async () => {
	const inFolder = <T extends { id: string }>(folder: string, entries: T[]) =>
		entries.map((entry) => ({ entry, page: `${folder}/${entry.id}` }));
	const docs = await getCollection('docs', ({ id }) => id !== 'index' && id !== '404');
	const pages = [
		...[...docs, ...(await getCollection('sections'))].map((entry) => ({ entry, page: entry.id })),
		...inFolder('download', await getCollection('download')),
		...inFolder('specification', await getCollection('specification')),
	];
	return pages.map(({ entry, page }) => ({ params: { page }, props: { entry } }));
}) satisfies GetStaticPaths;

/** The components a page loads at its start. They mean nothing to a reader. */
const imports = /^(?:\s*import\s[^;]*?from\s+['"][^'"]+['"];?[ \t]*\n)+/;

export const GET: APIRoute = ({ props: { entry } }) => {
	const { title, description } = entry.data;
	const parts = [`# ${title}`, description, (entry.body ?? '').replace(imports, '').trim()];
	return new Response(`${parts.filter(Boolean).join('\n\n')}\n`, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
