// The breadcrumbs and the section name of a page come from the folders in its address,
// such as Documentation / Introduction for /docs/introduction/what-is-osiris/.
export interface Crumb {
	label: string;
	/** Only for folders with a page of their own. The current page has no link. */
	href?: string;
}

const folders = (pathname: string) =>
	pathname
		.replace(/\.html$/, '')
		.split('/')
		.filter(Boolean);

const folderName = (folder: string) => {
	if (folder === 'docs') return 'Documentation';
	const words = folder.replaceAll('-', ' ');
	return words[0]!.toUpperCase() + words.slice(1);
};

/** From the section to the page. Empty on the homepage. */
export const breadcrumbsFor = (pathname: string, title: string): Crumb[] => {
	const names = folders(pathname);
	return names.map((name, i) => {
		if (i === names.length - 1) return { label: name === 'docs' ? folderName(name) : title };
		// Only the first folder, such as /docs/, always has its own page.
		return i === 0 ? { label: folderName(name), href: `/${name}/` } : { label: folderName(name) };
	});
};

/** The section to show above the title. Pages that are the start of a section have none. */
export const sectionName = (pathname: string): string | undefined => {
	const [first, second, third] = folders(pathname);
	if (first === 'docs') return third && folderName(second!);
	return second && folderName(first!);
};
