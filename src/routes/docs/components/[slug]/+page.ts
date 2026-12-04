import { error } from '@sveltejs/kit';
import { COMPONENTS, getComponentDoc } from '#lib/docs/registry.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const doc = getComponentDoc(params.slug);
	if (!doc) {
		error(404, `Component "${params.slug}" not found`);
	}
	const index = COMPONENTS.findIndex((item) => item.slug === doc.slug);
	return {
		doc,
		prev: index > 0 ? COMPONENTS[index - 1] : null,
		next: index < COMPONENTS.length - 1 ? COMPONENTS[index + 1] : null
	};
};
