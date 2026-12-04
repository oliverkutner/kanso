import { error } from '@sveltejs/kit';
import { COMPONENTS } from '#lib/docs/registry.js';
import { buildRegistryItem } from '#lib/docs/registry-payload.js';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => COMPONENTS.map((c) => ({ slug: c.slug }));

export const GET: RequestHandler = ({ params }) => {
	const item = buildRegistryItem(params.slug);
	if (!item) {
		error(404, `Registry item "${params.slug}" not found`);
	}

	return new Response(JSON.stringify(item, null, 2) + '\n', {
		headers: { 'content-type': 'application/json; charset=utf-8' }
	});
};
