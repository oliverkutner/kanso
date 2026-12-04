import { error } from '@sveltejs/kit';
import { BLOCK_CATALOG, getBlockEntry } from '#lib/blocks/catalog.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const block = getBlockEntry(params.slug);
	if (!block) {
		error(404, `Block "${params.slug}" not found`);
	}

	const index = BLOCK_CATALOG.findIndex((item) => item.slug === block.slug);
	return {
		block,
		prev: index > 0 ? BLOCK_CATALOG[index - 1] : null,
		next: index < BLOCK_CATALOG.length - 1 ? BLOCK_CATALOG[index + 1] : null
	};
};
