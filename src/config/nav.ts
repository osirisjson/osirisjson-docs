export interface NavItem {
	label: string;
	href: string;
	target?: '_blank';
}

export interface NavGroup {
	title?: string;
	items: NavItem[];
}

export interface NavDropdownEntry {
	type: 'dropdown';
	label: string;
	align?: 'start' | 'end';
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
const ORG_SITE = 'https://osirisjson.org';

const commitments: NavItem[] = [
	{
		label: 'The manifesto',
		href: `${ORG_SITE}/commitments/manifesto/`,
		target: '_blank',
	},
	{ label: 'Security', href: `${ORG_SITE}/commitments/security/`, target: '_blank' },
	{ label: 'Roadmap', href: `${ORG_SITE}/commitments/roadmap/`, target: '_blank' },
	{
		label: 'Maintainers',
		href: `${ORG_SITE}/commitments/maintainers/`,
		target: '_blank',
	},
	{
		label: 'Code of conduct',
		href: `${ORG_SITE}/commitments/codeofconduct/`,
		target: '_blank',
	},
	{ label: 'Governance', href: `${ORG_SITE}/commitments/governance/`, target: '_blank' },
];

/** The first row of the header, on the right. */
export const topLinks: NavLinkEntry[] = [
	// Opens the old website until the blog is moved here.
	{ type: 'link', label: 'Blog', href: `${ORG_SITE}/news/`, section: '/blog/' },
	{ type: 'link', label: 'GitHub', href: 'https://github.com/osirisjson', target: '_blank' },
	{ type: 'link', label: 'Download', href: '/download/' },
];

/** The second row of the header, and the mobile menu. */
export const navEntries: NavEntry[] = [
	{ type: 'link', label: 'Documentation', href: '/docs/' },
	{ type: 'link', label: 'Specification', href: '/specification/' },
	{ type: 'link', label: 'Lexicon', href: '/lexicon/' },
	// These two open the closest guide until their own pages are ready.
	{
		type: 'link',
		label: 'Integrations',
		href: '/docs/producers/getting-started/',
		section: '/integrations/',
	},
	{
		type: 'link',
		label: 'Community',
		href: '/docs/community/contributing/',
		section: '/community/',
	},
	// To be moved into the sections above.
	{
		type: 'dropdown',
		label: 'Commitments',
		groups: [
			{
				items: commitments,
			},
		],
	},
	{
		type: 'dropdown',
		label: 'Resources',
		groups: [
			{
				title: 'The Specification',
				items: [
					{
						label: 'Specification Reference',
						href: `${ORG_SITE}/specification/v1.0/`,
						target: '_blank',
					},
					{
						label: 'Core Schema',
						href: `${ORG_SITE}/schema/v1.0/osiris.schema.json`,
						target: '_blank',
					},
					{
						label: 'Artwork',
						href: '/artwork/',
					},
				],
			},
		],
	},
];

/** Whether a page belongs to the section of a menu entry. */
export const isCurrentSection = ({ href, section = href }: NavLinkEntry, pathname: string) =>
	`${pathname}/`.startsWith(section);

/** The columns of the OSIRIS JSON website footer. */
export const footerColumns: (NavGroup & { title: string })[] = [
	{ title: 'Commitments', items: commitments },
	{
		title: 'Resources',
		items: [
			{ label: 'Specification Reference', href: '/specification/v1.0/' },
			{ label: 'Core Schema', href: '/schema/v1.0/osiris.schema.json', target: '_blank' },
			{ label: 'Getting started', href: '/docs/producers/getting-started/' },
			{ label: 'Installation', href: '/docs/producers/installation/' },
			{ label: 'Use cases', href: '/docs/introduction/use-cases/' },
			{ label: 'Developer guidelines', href: '/docs/developer-guidelines/welcome/' },
			{ label: 'Contributor manual', href: '/docs/community/contributing/' },
			{ label: 'Logo and color palette', href: '/artwork/' },
		],
	},
	{
		title: 'Project',
		items: [
			{ label: 'Learn', href: '/docs/' },
			{ label: 'Newsroom', href: `${ORG_SITE}/news/` },
			{
				label: 'Community',
				href: 'https://github.com/orgs/osirisjson/discussions',
				target: '_blank',
			},
			{ label: 'GitHub', href: 'https://github.com/osirisjson', target: '_blank' },
			{ label: 'Support', href: '/docs/community/support/' },
		],
	},
];

/** The last row of the OSIRIS JSON website footer, on the right. */
export const footerLegalLinks: NavItem[] = [
	{ label: 'Privacy policy', href: `${ORG_SITE}/legal/privacy-policy/` },
	{ label: 'Cookie policy', href: `${ORG_SITE}/legal/cookie-policy/` },
	{ label: 'Terms of use', href: `${ORG_SITE}/legal/terms-of-use/` },
	{
		label: 'Code of conduct',
		href: `${ORG_SITE}/commitments/codeofconduct/`,
		target: '_blank',
	},
	{
		label: 'Report a security issue',
		href: '/docs/community/support/#security-policy--vulnerability-reporting',
	},
	{ label: 'Contacts', href: 'mailto:community@osirisjson.org' },
];
