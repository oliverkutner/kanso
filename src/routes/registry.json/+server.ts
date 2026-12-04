import { buildRegistryIndex } from '#lib/docs/registry-payload.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	return new Response(JSON.stringify(buildRegistryIndex(), null, 2) + '\n', {
		headers: { 'content-type': 'application/json; charset=utf-8' }
	});
};
