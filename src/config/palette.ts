// Reads the color palette from src/styles/tokens.css, for tools that cannot use CSS variables.
import fs from 'node:fs';

/** Color codes by name, such as `palette.navy`. */
export const readPalette = (): Record<string, string> =>
	Object.fromEntries(
		[
			...fs
				.readFileSync('src/styles/tokens.css', 'utf8')
				.matchAll(/--osirisjson-([a-z-]+): (#[0-9a-f]{6});/g),
		].map(([, name, code]) => [name, code]),
	);

export const palette = readPalette();
