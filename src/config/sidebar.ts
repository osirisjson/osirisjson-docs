// The one place to edit the sidebars. Each section of the website can have its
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

/** The documentation sidebar. Pages without a sidebar of their own also use it. */
export const osirisjsonSidebarSections: SidebarSection[] = [
	{
		heading: 'Overview',
		nodes: [
			page('Welcome', 'introduction/welcome'),
			page('What is OSIRIS JSON', 'introduction/what-is-osiris'),
			page('Use cases', 'introduction/use-cases'),
		],
	},
	{
		heading: 'The OSIRIS JSON Consumers',
		nodes: [page('Get started', 'osiris-consumers/getting-started')],
	},
	{
		heading: 'The OSIRIS JSON Producers',
		nodes: [
			page('Get started', 'osiris-producers/getting-started'),
			page('How to install', 'osiris-producers/installation'),
			page('Security context', 'osiris-producers/security'),
			{
				type: 'group',
				label: 'Networking',
				collapsed: true,
				nodes: [
					page('Cisco', 'osiris-producers/network/cisco'),
					page('HPE', 'osiris-producers/network/hpe-aruba-networking-central'),
				],
			},
			{
				type: 'group',
				label: 'Hyperscalers',
				collapsed: true,
				nodes: [
					page('Amazon AWS', 'osiris-producers/hyperscalers/amazon-aws'),
					page('Microsoft Azure', 'osiris-producers/hyperscalers/microsoft-azure'),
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
					page('Toolbox CLI', 'validate/toolbox-cli'),
					page('Validation levels', 'validate/validation-levels'),
				],
			},
			{
				type: 'group',
				label: 'Infrastructure examples',
				collapsed: true,
				nodes: [
					page('IT infrastructure', 'examples/it-infrastructure'),
					page('OT infrastructure', 'examples/ot-infrastructure'),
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
					page('Welcome', 'developer-guidelines/welcome'),
					page('Architecture', 'developer-guidelines/architecture'),
					{
						type: 'group',
						label: 'OSIRIS JSON Producers SDK',
						collapsed: true,
						nodes: [
							page(
								'OSIRIS JSON Producers guidelines',
								'developer-guidelines/producers/producer-guidelines',
							),
							page('SDK Reference', 'developer-guidelines/producers/producer-sdk'),
							page(
								'Writing OSIRIS JSON Producers',
								'developer-guidelines/producers/writing-a-producer',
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
					page('Contributing', 'community/contributing'),
					page('Support', 'community/support'),
					{
						type: 'group',
						label: 'Style guidelines',
						collapsed: true,
						nodes: [
							page('Introduction', 'community/style-guidelines/introduction'),
							page('Components', 'community/style-guidelines/components'),
						],
					},
				],
			},
		],
	},
];

/** Sidebars for the other sections, by the start of the page address. */
const sectionSidebars: Record<string, SidebarSection[]> = {
	'/specification/': [
		{ heading: 'Specification', nodes: [page('Overview', 'specification')] },
		{ heading: 'Versions', nodes: [page('Version 1.0', 'specification/v1.0')] },
	],
	'/lexicon/': [{ heading: 'Lexicon', nodes: [page('Overview', 'lexicon')] }],
	'/artwork/': [{ heading: 'Artwork', nodes: [page('Overview', 'artwork')] }],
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

/** Starlight only knows slugs inside src/content/docs/, so other sections use addresses. */
export const starlightSidebarFor = (pathname: string): StarlightSidebar =>
	toStarlight(sidebarSectionsFor(pathname), 'link');
