const wordsPerMinute = 200;

/** Minutes to read a Markdown page, without its code examples, diagrams and components. */
export function readingTime(markdown: string): number {
	const words = markdown
		.replace(/^(`{3,}|~{3,})[\s\S]*?^\1`*[ \t]*$/gm, ' ')
		.replace(/^(import|export) .*$/gm, ' ')
		.replace(/<[^>]*>/g, ' ')
		.replace(/\]\([^)]*\)/g, ' ')
		.match(/[\p{L}\p{N}][\p{L}\p{N}'\u2019.-]*/gu);
	return Math.max(1, Math.round((words?.length ?? 0) / wordsPerMinute));
}
