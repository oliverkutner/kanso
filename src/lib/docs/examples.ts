import type { Component } from 'svelte';

/*
 * Every docs example is one file: src/lib/docs/examples/<slug>/<NN>-<name>.svelte.
 * `00-demo.svelte` is the page preview; the rest are examples, in file-name order,
 * each declaring `export const meta = { title, description }` in a module script.
 * The page shows the rendered file and its source, so the code shown is the code that runs.
 */

export interface ExampleMeta {
	title: string;
	description: string;
}

interface ExampleModule {
	default: Component;
	meta?: ExampleMeta;
}

export interface Example extends ExampleMeta {
	id: string;
	component: Component;
	code: string;
}

const modules = import.meta.glob<ExampleModule>('./examples/*/*.svelte');
const sources = import.meta.glob<string>('./examples/*/*.svelte', {
	query: '?raw',
	import: 'default'
});

/* The module script only feeds the docs page its title; readers and agents never need it. */
export function stripMeta(source: string): string {
	return source.replace(/^<script module lang="ts">[\s\S]*?<\/script>\s*/, '').trimEnd();
}

function pathsFor(slug: string): string[] {
	const prefix = `./examples/${slug}/`;
	return Object.keys(modules)
		.filter((path) => path.startsWith(prefix))
		.sort();
}

export function hasExamples(slug: string): boolean {
	return pathsFor(slug).some((path) => !path.endsWith('/00-demo.svelte'));
}

export async function loadExamples(slug: string): Promise<{ demo?: Example; examples: Example[] }> {
	const loaded = await Promise.all(
		pathsFor(slug).map(async (path): Promise<Example> => {
			const [mod, source] = await Promise.all([modules[path](), sources[path]()]);
			const id = path.slice(path.lastIndexOf('/') + 1, -'.svelte'.length).replace(/^\d+-/, '');
			return {
				id,
				title: mod.meta?.title ?? 'Preview',
				description: mod.meta?.description ?? '',
				component: mod.default,
				code: stripMeta(source)
			};
		})
	);
	const [first, ...rest] = loaded;
	return first?.id === 'demo' ? { demo: first, examples: rest } : { examples: loaded };
}
