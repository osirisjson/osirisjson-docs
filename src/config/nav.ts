// The one place to edit the menus: header, mobile menu and website footer.
export interface NavItem {
	label: string;
	/** Without an address, the entry is not shown. Add the address when its page is published. */
	href?: string;
	target?: '_blank';
}

export interface NavGroup {
	title?: string;
	items: NavItem[];
}

export interface NavDropdownEntry {
	type: 'dropdown';
	label: string;
	/** The side of the entry that its panel lines up with. */
	align?: 'start' | 'end';
	/** Pages that belong to this entry, by the start of their address. */
	sections: string[];
	groups: NavGroup[];
}

export interface NavLinkEntry {
	type: 'link';
	label: string;
	href: string;
	/** The section this entry stands for, when `href` leads somewhere else for now. */
	section?: string;
	target?: '_blank';
}

export type NavEntry = NavDropdownEntry | NavLinkEntry;

/** Pages that still open on the old website, until they are moved here. */
const ORG_SITE = 'https://osirisjson.org';
const oldPage = (label: string, address: string): NavItem => ({
	label,
	href: `${ORG_SITE}${address}`,
	target: '_blank',
});

const coreSchema: NavItem = {
	label: 'OSIRIS JSON',
	href: '/schema/v1.0/osiris.schema.json',
	target: '_blank',
};
const roadmap = oldPage('Roadmap', '/commitments/roadmap/');
const security = oldPage('Security', '/commitments/security/');
const manifesto = oldPage('Manifesto', '/commitments/manifesto/');
const governance = oldPage('Governance', '/commitments/governance/');
const maintainers = oldPage('Maintainers', '/commitments/maintainers/');
const codeOfConduct = oldPage('Code of conduct', '/commitments/codeofconduct/');

const allNavEntries: NavEntry[] = [
	{ type: 'link', label: 'Documentation', href: '/docs/' },
	{
		type: 'link',
		label: 'Specification',
		href: '/specification/v1.0/',
		section: '/specification/',
	},
	{
		type: 'dropdown',
		label: 'Software',
		sections: ['/download/'],
		groups: [
			{
				items: [
					{ label: 'Changelogs', href: '/download/changelogs/' },
					{ label: 'Download', href: '/download/' },
				],
			},
			{
				title: 'CLI & Binaries',
				items: [
					{ label: 'OSIRIS JSON Producers', href: '/download/producers/' },
					{ label: 'OSIRIS JSON Consumers', href: '/download/consumers/' },
				],
			},
			{
				title: 'Developer tools',
				items: [{ label: 'OSIRIS JSON SDK', href: '/download/sdk/' }],
			},
		],
	},
	{ type: 'link', label: 'Integrations', href: '/integrations/' },
	{
		type: 'dropdown',
		label: 'Project',
		align: 'end',
		sections: ['/commitments/'],
		groups: [
			{ title: 'Commitments', items: [manifesto, governance, maintainers, codeOfConduct] },
			{ title: 'Execution', items: [roadmap, security] },
		],
	},
];

const isPublished = (item: NavItem) => item.href !== undefined;

/** The main menu: on the left of the header, and at the top of the mobile menu. */
export const navEntries: NavEntry[] = allNavEntries.map((entry) =>
	entry.type === 'link'
		? entry
		: {
				...entry,
				groups: entry.groups
					.map((group) => ({ ...group, items: group.items.filter(isPublished) }))
					.filter((group) => group.items.length > 0),
			},
);

/** On the right of the header, and below the main menu on small screens. */
export const topLinks: NavLinkEntry[] = [
	// Opens the old website until the blog is moved here.
	{ type: 'link', label: 'Blog', href: `${ORG_SITE}/news/`, section: '/blog/' },
	// Opens the closest guide until the community page is ready.
	{
		type: 'link',
		label: 'Community',
		href: '/docs/community/contributing/',
		section: '/community/',
	},
	{ type: 'link', label: 'GitHub', href: 'https://github.com/osirisjson', target: '_blank' },
];

/** Whether a page belongs to the section of a menu entry. */
export const isCurrentSection = (entry: NavEntry, pathname: string) =>
	(entry.type === 'dropdown' ? entry.sections : [entry.section ?? entry.href]).some((section) =>
		`${pathname}/`.startsWith(section),
	);

const allFooterColumns: (NavGroup & { title: string })[] = [
	{
		title: 'Documentation',
		items: [
			{ label: 'Getting started', href: '/docs/producers/getting-started/' },
			{ label: 'Installation', href: '/docs/producers/installation/' },
			{ label: 'Use cases', href: '/docs/introduction/use-cases/' },
			{ label: 'Developer guidelines', href: '/docs/developer-guidelines/welcome/' },
			{ label: 'Contributor manual', href: '/docs/community/contributing/' },
		],
	},
	{
		title: 'Specification',
		items: [
			{ label: 'OSIRIS JSON Core Specification', href: '/specification/v1.0/' },
			{ ...coreSchema, label: 'OSIRIS JSON Core Schema reference' },
			{ label: 'OSIRIS JSON Lexicon', href: '/lexicon/' },
			{ label: 'Key changes' },
			{ label: 'Deprecated features' },
		],
	},
	{
		title: 'Software and assets',
		items: [
			{ label: 'OSIRIS JSON Producers', href: '/download/producers/' },
			{ label: 'OSIRIS JSON Consumers', href: '/download/consumers/' },
			{ label: 'OSIRIS JSON SDK', href: '/download/sdk/' },
			{ label: 'OSIRIS JSON assets', href: '/artwork/' },
		],
	},
	{ title: 'Project', items: [manifesto, governance, maintainers, roadmap] },
	{
		title: 'Community',
		items: [
			{ label: 'Blog', href: `${ORG_SITE}/news/` },
			{ label: 'GitHub', href: 'https://github.com/osirisjson', target: '_blank' },
			{ label: 'Get in touch', href: 'mailto:community@osirisjson.org' },
		],
	},
];

/** The columns of the OSIRIS JSON website footer. */
export const footerColumns = allFooterColumns.map((column) => ({
	...column,
	items: column.items.filter(isPublished),
}));

/** The last row of the OSIRIS JSON website footer, on the right. */
export const footerLegalLinks: NavItem[] = [
	{
		label: 'License information',
		href: 'https://github.com/osirisjson/osirisjson-docs#license-and-legal-notices',
		target: '_blank',
	},
	{ label: 'Privacy policy', href: `${ORG_SITE}/legal/privacy-policy/` },
	{ label: 'Cookie policy', href: `${ORG_SITE}/legal/cookie-policy/` },
	{ label: 'Terms of use', href: `${ORG_SITE}/legal/terms-of-use/` },
	codeOfConduct,
	{
		label: 'Security',
		href: '/docs/community/support/#security-policy--vulnerability-reporting',
	},
];
