import { error } from '@sveltejs/kit';
import { COMPONENTS, getComponentDoc } from '#lib/docs/registry.js';
import { loadExamples } from '#lib/docs/examples.js';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, data }) => {
	const doc = getComponentDoc(params.slug);
	if (!doc) {
		error(404, `Component "${params.slug}" not found`);
	}
	const index = COMPONENTS.findIndex((item) => item.slug === doc.slug);
	return {
		...data,
		doc,
		...(await loadExamples(doc.slug)),
		prev: index > 0 ? COMPONENTS[index - 1] : null,
		next: index < COMPONENTS.length - 1 ? COMPONENTS[index + 1] : null
	};
};
