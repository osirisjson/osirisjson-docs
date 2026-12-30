// The one place to edit the sidebars. Each section of the OSIRIS JSON website can have its
// own sidebar. They drive both the menu that visitors see
// (src/components/ui/sidebar/Sidebar.astro) and Starlight's own sidebar, which
// provides the previous and next page links.
import type { StarlightUserConfig } from '@astrojs/starlight/types';

export interface SidebarLink {
	type: 'link';
	label: string;
	slug: string;
	href: string;
	badge?: { text: string; variant: 'note' | 'danger' | 'success' | 'caution' | 'tip' | 'default' };
}

export interface SidebarGroup {
	type: 'group';
	label: string;
	collapsed?: boolean;
	nodes: SidebarNode[];
}

export type SidebarNode = SidebarLink | SidebarGroup;

export interface SidebarSection {
	heading: string;
	nodes: SidebarNode[];
}

type StarlightSidebar = NonNullable<StarlightUserConfig['sidebar']>;

/** `slug` is the page address without the first and last slash. The build fails if it does not exist. */
const page = (label: string, slug: string, badge?: SidebarLink['badge']): SidebarLink => ({
	type: 'link',
	label,
	slug,
	href: `/${slug}/`,
	...(badge && { badge }),
});

/** A link to one heading of a page. `npm run check:links` fails if the heading does not exist. */
const heading = (label: string, slug: string, id: string): SidebarLink => ({
	...page(label, slug),
	href: `/${slug}/#${id}`,
});

/** The documentation sidebar. Pages without a sidebar of their own also use it. */
export const osirisjsonSidebarSections: SidebarSection[] = [
	{
		heading: 'Overview',
		nodes: [
			page('Welcome', 'docs/introduction/welcome'),
			page('What is OSIRIS JSON', 'docs/introduction/what-is-osiris'),
			page('Use cases', 'docs/introduction/use-cases'),
		],
	},
	{
		heading: 'The OSIRIS JSON Consumers',
		nodes: [page('Get started', 'docs/consumers/getting-started')],
	},
	{
		heading: 'The OSIRIS JSON Producers',
		nodes: [
			page('Get started', 'docs/producers/getting-started'),
			page('How to install', 'docs/producers/installation'),
			page('Security context', 'docs/producers/security'),
			{
				type: 'group',
				label: 'Networking',
				collapsed: true,
				nodes: [
					page('Cisco', 'docs/producers/network/cisco'),
					page('HPE', 'docs/producers/network/hpe-aruba-networking-central'),
				],
			},
			{
				type: 'group',
				label: 'Hyperscalers',
				collapsed: true,
				nodes: [
					page('Amazon AWS', 'docs/producers/hyperscalers/amazon-aws'),
					page('Microsoft Azure', 'docs/producers/hyperscalers/microsoft-azure'),
				],
			},
		],
	},
	{
		heading: 'Validate',
		nodes: [
			{
				type: 'group',
				label: 'Validation tools',
				collapsed: true,
				nodes: [
					page('Toolbox CLI', 'docs/validate/toolbox-cli'),
					page('Validation levels', 'docs/validate/validation-levels'),
				],
			},
			{
				type: 'group',
				label: 'Infrastructure examples',
				collapsed: true,
				nodes: [
					page('IT infrastructure', 'docs/examples/it-infrastructure'),
					page('OT infrastructure', 'docs/examples/ot-infrastructure'),
				],
			},
		],
	},
	{
		heading: 'Developers',
		nodes: [
			{
				type: 'group',
				label: 'Developer Guidelines',
				collapsed: true,
				nodes: [
					page('Welcome', 'docs/developer-guidelines/welcome'),
					page('Architecture', 'docs/developer-guidelines/architecture'),
					{
						type: 'group',
						label: 'OSIRIS JSON Producers SDK',
						collapsed: true,
						nodes: [
							page(
								'OSIRIS JSON Producers guidelines',
								'docs/developer-guidelines/producers/producer-guidelines',
							),
							page('SDK Reference', 'docs/developer-guidelines/producers/producer-sdk'),
							page(
								'Writing OSIRIS JSON Producers',
								'docs/developer-guidelines/producers/writing-a-producer',
							),
						],
					},
				],
			},
		],
	},
	{
		heading: 'Community',
		nodes: [
			{
				type: 'group',
				label: 'Community',
				collapsed: true,
				nodes: [
					page('Contributing', 'docs/community/contributing'),
					page('Support', 'docs/community/support'),
					{
						type: 'group',
						label: 'Style guidelines',
						collapsed: true,
						nodes: [
							page('Introduction', 'docs/community/style-guidelines/introduction'),
							page('Components', 'docs/community/style-guidelines/components'),
						],
					},
				],
			},
		],
	},
];

const sortByLabel = (nodes: SidebarNode[]): SidebarNode[] =>
	nodes
		.map((node) => (node.type === 'group' ? { ...node, nodes: sortByLabel(node.nodes) } : node))
		.sort((a, b) => a.label.localeCompare(b.label, 'en'));

const vendor = (label: string, nodes: SidebarNode[]): SidebarGroup => ({
	type: 'group',
	label,
	collapsed: true,
	nodes,
});

/** The vendors in the integrations sidebar, sorted from A to Z. List only released integrations. */
const vendors = sortByLabel([
	page('Amazon AWS', 'docs/producers/hyperscalers/amazon-aws'),
	vendor('Cisco', [
		heading('APIC', 'docs/producers/network/cisco', 'aci--apic'),
		heading('IOS-XE', 'docs/producers/network/cisco', 'ios-xe'),
		heading('NX-OS', 'docs/producers/network/cisco', 'nx-os'),
	]),
	vendor('HPE', [
		page('Aruba Networking Central', 'docs/producers/network/hpe-aruba-networking-central'),
	]),
	page('Microsoft Azure', 'docs/producers/hyperscalers/microsoft-azure'),
]);

/** Sidebars for the other sections, by the start of the page address. */
const sectionSidebars: Record<string, SidebarSection[]> = {
	'/specification/': [
		{ heading: 'Specification', nodes: [page('Overview', 'specification')] },
		{ heading: 'Versions', nodes: [page('Version 1.0', 'specification/v1.0')] },
	],
	'/lexicon/': [{ heading: 'Lexicon', nodes: [page('Overview', 'lexicon')] }],
	'/integrations/': [
		{ heading: 'Integrations', nodes: [page('Overview', 'integrations')] },
		{ heading: 'Vendors', nodes: vendors },
	],
	'/artwork/': [{ heading: 'Artwork', nodes: [page('Overview', 'artwork')] }],
	'/download/': [
		{
			heading: 'Software',
			nodes: [page('Changelogs', 'download/changelogs'), page('Download', 'download')],
		},
		{
			heading: 'CLI & Binaries',
			nodes: [
				page('OSIRIS JSON Producers', 'download/producers'),
				page('OSIRIS JSON Consumers', 'download/consumers'),
			],
		},
		{ heading: 'Developer tools', nodes: [page('OSIRIS JSON SDK', 'download/sdk')] },
	],
};

const findSectionSidebar = (pathname: string) =>
	Object.entries(sectionSidebars).find(([start]) => `${pathname}/`.startsWith(start))?.[1];

/** The sidebar to show on a page. */
export const sidebarSectionsFor = (pathname: string): SidebarSection[] =>
	findSectionSidebar(pathname) ?? osirisjsonSidebarSections;

const toStarlight = (sections: SidebarSection[], key: 'slug' | 'link'): StarlightSidebar => {
	const convert = (nodes: SidebarNode[]): StarlightSidebar =>
		nodes.map((node) => {
			if (node.type === 'group') return { label: node.label, items: convert(node.nodes) };
			return key === 'slug'
				? { label: node.label, slug: node.slug }
				: { label: node.label, link: node.href };
		});
	return sections.map(({ heading, nodes }) => ({ label: heading, items: convert(nodes) }));
};

export const starlightSidebar = toStarlight(osirisjsonSidebarSections, 'slug');

/** Starlight only knows the slugs of documentation pages, so other sections use addresses. */
export const starlightSidebarFor = (pathname: string): StarlightSidebar =>
	toStarlight(sidebarSectionsFor(pathname), 'link');
