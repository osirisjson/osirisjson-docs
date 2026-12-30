// Adds the language, such as JSON for ```json, and a "report an issue" button to every code example.
// The first and last curly bracket of a JSON example get their own color.
// The button opens a new GitHub issue with the page's address and the code already filled in.
import path from 'node:path';
import type { AstroExpressiveCodeOptions } from 'astro-expressive-code';
import { h, select, selectAll, toText, type Element } from 'astro-expressive-code/hast';
import { issueUrl, quoteCode } from './issue-url.ts';

type Plugin = Extract<NonNullable<AstroExpressiveCodeOptions['plugins']>[number], { name: string }>;

/** The file in this repository. Never shows folders outside it, such as the name of the user. */
function pageFile(sourceFile?: string) {
	const file = sourceFile && path.relative(process.cwd(), sourceFile).replaceAll('\\', '/');
	return file && !file.startsWith('..') && !path.isAbsolute(file) ? file : undefined;
}

function reportUrl(kind: string, code: string, language: string, file?: string) {
	// src/content/docs/introduction/welcome.mdx is /docs/introduction/welcome/.
	const address = file
		?.match(/^src\/content\/(.+)\.mdx?$/)?.[1]
		?.replace(/^home\//, '')
		.replace(/(^|\/)index$/, '')
		.toLowerCase();
	return issueUrl({
		title: `${kind} example${file ? ` in ${path.posix.basename(file)}` : ''}`,
		page: address && `https://osirisjson.org/${address}/`,
		problem: quoteCode(code, language),
	});
}

/** Wraps the bracket at the start or end of the code, so that the styles can color it. */
function markBracket(code: Element[], bracket: '{' | '}') {
	const isFirst = bracket === '{';
	const find = (element: Element): boolean => {
		const children = [...element.children.entries()];
		for (const [index, child] of isFirst ? children : children.reverse()) {
			if (child.type === 'element' && toText(child).trim()) return find(child);
			if (child.type !== 'text' || !child.value.trim()) continue;
			const at = isFirst ? child.value.search(/\S/) : child.value.trimEnd().length - 1;
			if (child.value[at] !== bracket) return false;
			element.children.splice(
				index,
				1,
				{ type: 'text', value: child.value.slice(0, at) },
				h('span', { className: ['json-bracket'] }, bracket),
				{ type: 'text', value: child.value.slice(at + 1) },
			);
			return true;
		}
		return false;
	};
	const lines = code.filter((line) => toText(line).trim());
	const line = isFirst ? lines[0] : lines.at(-1);
	if (line) find(line);
}

export const codeActions: Plugin = {
	name: 'OSIRIS JSON code actions',
	hooks: {
		postprocessRenderedBlock: ({ codeBlock, renderData }) => {
			const header = select('.header', renderData.blockAst);
			// Code without a language after the ``` has no label.
			if (header && codeBlock.language && codeBlock.language !== 'plaintext') {
				header.children.unshift(
					h(
						'span',
						{ className: ['code-language'], 'data-pagefind-ignore': '' },
						codeBlock.language,
					),
				);
			}
			if (/^json[c5]?$/.test(codeBlock.language)) {
				const code = selectAll('.ec-line .code', renderData.blockAst);
				markBracket(code, '{');
				markBracket(code, '}');
			}
			const actions = select('.copy', renderData.blockAst);
			if (!actions) return;
			const kind = select('.is-terminal', renderData.blockAst) ? 'command' : 'code';
			const label = `Report an issue with this ${kind}`;
			actions.children.unshift(
				h('a', {
					className: ['report'],
					href: reportUrl(
						kind,
						codeBlock.code,
						codeBlock.language,
						pageFile(codeBlock.parentDocument?.sourceFilePath),
					),
					target: '_blank',
					rel: 'noopener noreferrer',
					title: label,
					'aria-label': label,
				}),
			);
		},
	},
};
