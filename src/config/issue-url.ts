// The address of a new "Something on the website is not working" form on GitHub, already filled in.
// The names of the fields come from .github/ISSUE_TEMPLATE/bug-report.yml.
// Used at the build and, for diagrams, in the browser.
const newIssue = 'https://github.com/osirisjson/osirisjson-docs/issues/new';
const maxCodeLength = 1500; // GitHub refuses very long addresses

interface Report {
	/** The end of the issue's title, after "fix: ". */
	title: string;
	/** Address of the page. */
	page?: string;
	/** Start of the answer to "What happened?". */
	problem?: string;
}

export function issueUrl({ title, page, problem }: Report) {
	return `${newIssue}?${new URLSearchParams({
		template: 'bug-report.yml',
		title: `fix: ${title}`,
		...(page && { page }),
		...(problem && { problem }),
	})}`;
}

/** The code between two fences, to place in `problem`. */
export function quoteCode(code: string, language: string) {
	const shown = code.length > maxCodeLength ? `${code.slice(0, maxCodeLength)}\n[...]` : code;
	// Longer than any fence inside the code.
	const longest = Math.max(2, ...(shown.match(/`+/g) ?? []).map((ticks) => ticks.length));
	const fence = '`'.repeat(longest + 1);
	return `${fence}${language}\n${shown}\n${fence}\n\n`;
}
