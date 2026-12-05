import { getComponentDoc } from '#lib/docs/registry.js';
import {
	getKansoParts,
	getStylingHooks,
	getUiSdkReference
} from '#lib/docs/ui-sdk-reference.server.js';
import type { PageServerLoad } from './$types';

/* Runs at build time (the docs are prerendered): reads the installed @ui-sdk/svelte docs. */
export const load: PageServerLoad = ({ params }) => {
	const doc = getComponentDoc(params.slug);
	if (!doc) return { uiSdk: null, kansoParts: [], styling: [] };
	const namespace =
		new RegExp(`import \\* as (\\w+) from '#lib/components/ui/${doc.slug}/`).exec(doc.usage)?.[1] ??
		null;
	return {
		uiSdk: getUiSdkReference(doc.slug, doc.uiSdkEntry, namespace),
		kansoParts: getKansoParts(doc.slug, namespace),
		styling: getStylingHooks(doc.slug)
	};
};
