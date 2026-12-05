import { buildLlmsFullText } from '#lib/docs/registry-payload.js';
import { stripMeta } from '#lib/docs/examples.js';
import { getUiSdkReference } from '#lib/docs/ui-sdk-reference.server.js';
import type { RequestHandler } from './$types';

export const prerender = true;

const sources = import.meta.glob<string>('/src/lib/docs/examples/*/*.svelte', {
	query: '?raw',
	import: 'default',
	eager: true
});

/* Reads title and description from the module script text, so the server never compiles the examples. */
function metaOf(source: string): { title?: string; description?: string } {
	const module = /<script module lang="ts">([\s\S]*?)<\/script>/.exec(source)?.[1] ?? '';
	const field = (name: string): string | undefined => {
		const match = new RegExp(`${name}:\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`).exec(module);
		if (!match) return undefined;
		const body = match[2].replace(/\\(['"])/g, '$1').replace(/"/g, '\\"');
		return JSON.parse(`"${body}"`) as string;
	};
	return { title: field('title'), description: field('description') };
}

/* Every example's real source, so an agent reading llms-full.txt sees working code, not prose. */
function examplesFor(slug: string) {
	return Object.keys(sources)
		.filter((path) => path.includes(`/examples/${slug}/`) && !path.endsWith('/00-demo.svelte'))
		.sort()
		.map((path) => {
			const meta = metaOf(sources[path]);
			return {
				title: meta.title ?? 'Example',
				description: meta.description ?? '',
				code: stripMeta(sources[path])
			};
		});
}

export const GET: RequestHandler = () => {
	const text = buildLlmsFullText((doc) => {
		const namespace =
			new RegExp(`import \\* as (\\w+) from '#lib/components/ui/${doc.slug}/`).exec(
				doc.usage
			)?.[1] ?? null;
		return [examplesFor(doc.slug), getUiSdkReference(doc.slug, doc.uiSdkEntry, namespace)];
	});
	return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
