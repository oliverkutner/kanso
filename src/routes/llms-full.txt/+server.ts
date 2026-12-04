import { buildLlmsFullText } from '#lib/docs/registry-payload.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	return new Response(buildLlmsFullText(), {
		headers: { 'content-type': 'text/plain; charset=utf-8' }
	});
};
