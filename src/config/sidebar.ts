// The one place to edit the documentation sidebar. It drives both the menu that
// visitors see (src/components/ui/sidebar/Sidebar.astro) and Starlight's own
// sidebar, which provides the previous and next page links.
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

export const osirisSidebarSections: SidebarSection[] = [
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
						label: 'Producer SDK',
						collapsed: true,
						nodes: [
							page('Producer guidelines', 'developer-guidelines/producers/producer-guidelines'),
							page('SDK Reference', 'developer-guidelines/producers/producer-sdk'),
							page('Writing a producer', 'developer-guidelines/producers/writing-a-producer'),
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

const toStarlight = (nodes: SidebarNode[]): StarlightSidebar =>
	nodes.map((node) =>
		node.type === 'link'
			? { label: node.label, slug: node.slug }
			: { label: node.label, items: toStarlight(node.nodes) },
	);

export const starlightSidebar: StarlightSidebar = osirisSidebarSections.map((section) => ({
	label: section.heading,
	items: toStarlight(section.nodes),
}));
