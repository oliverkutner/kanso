import { error } from '@sveltejs/kit';
import { COMPONENTS, componentToMarkdown, getComponentDoc } from '#lib/docs/registry.js';
import { loadExamples } from '#lib/docs/examples.js';
import { getStylingHooks, getUiSdkReference } from '#lib/docs/ui-sdk-reference.server.js';
import type { EntryGenerator, RequestHandler } from './$types';

/* The same page as /docs/components/<slug>, as Markdown for agents: one fetch, no HTML to strip. */
export const prerender = true;

export const entries: EntryGenerator = () => COMPONENTS.map((c) => ({ slug: c.slug }));

export const GET: RequestHandler = async ({ params }) => {
	const doc = getComponentDoc(params.slug);
	if (!doc) error(404, `Component "${params.slug}" not found`);
	const namespace =
		new RegExp(`import \\* as (\\w+) from '#lib/components/ui/${doc.slug}/`).exec(doc.usage)?.[1] ??
		null;
	const { demo, examples } = await loadExamples(doc.slug);
	const markdown = componentToMarkdown(
		doc,
		demo ? [{ ...demo, title: 'Demo' }, ...examples] : examples,
		getUiSdkReference(doc.slug, doc.uiSdkEntry, namespace),
		getStylingHooks(doc.slug)
	);
	return new Response(markdown, {
		headers: { 'content-type': 'text/markdown; charset=utf-8' }
	});
};
