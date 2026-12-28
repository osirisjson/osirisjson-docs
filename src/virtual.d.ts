// Starlight virtual component modules used by our overrides.
declare module 'virtual:starlight/components/*' {
	const Component: (props: Record<string, unknown>) => unknown;
	export default Component;
}
