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
}

export type NavEntry = NavDropdownEntry | NavLinkEntry;
const ORG_SITE = 'https://osirisjson.org';

export const navEntries: NavEntry[] = [
	{
		type: 'dropdown',
		label: 'Commitments',
		groups: [
			{
				items: [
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
				],
			},
		],
	},
	{
		type: 'dropdown',
		label: 'Resources',
		align: 'end',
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
						label: 'Media kit',
						href: `${ORG_SITE}/media-kit/`,
						target: '_blank',
					},
					{
						label: 'Presentation slide deck',
						href: `${ORG_SITE}/assets/media-kit/osiris-json-value-deck.pdf`,
						target: '_blank',
					},
				],
			},
		],
	},
	{
		type: 'link',
		label: 'Learn',
		href: '/docs/',
	},
	{
		type: 'link',
		label: 'Newsroom',
		href: `${ORG_SITE}/news/`,
	},
];
