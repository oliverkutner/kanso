/* Stands in for SvelteKit's $app/paths under Vitest, which runs Svelte without the Kit plugin. */
export const base = '';
export const assets = '';

export function resolve(path: string): string {
	return path;
}
