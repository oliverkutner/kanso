import { KANSO_SKILL_MD } from '#lib/docs/registry-payload.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	return new Response(KANSO_SKILL_MD, {
		headers: { 'content-type': 'text/markdown; charset=utf-8' }
	});
};
