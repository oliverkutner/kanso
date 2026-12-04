import { COMPONENTS } from '#lib/docs/registry.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const lines = [
		'# Kanso UI (Svelte 5 + SvelteKit 3 + Tailwind v4 + @ui-sdk/svelte)',
		'',
		'> CSS-first, zero-radius monochrome, copy-paste Svelte 5 UI library with zero tailwind-merge overhead and built-in runtime AI agent support via @ui-sdk/svelte/agent.',
		'',
		'## Core Rules',
		'- Global CSS order in src/routes/layout.css: `@import "@ui-sdk/core/layer.css";` then `@import "tailwindcss";` then theme tokens.',
		'- Interactive primitives are zero-wrapper re-exports of `@ui-sdk/svelte/*` with colocated `@layer components` CSS in `src/lib/components/ui/<name>/`.',
		'- Use `data-variant` and `data-size` for variants/sizes; override anything with Tailwind v4 utilities directly in `class` (no `cn()` / `tailwind-merge`).',
		'- Forms use `@formisch/svelte` + `valibot` via `#lib/form.js` (`fieldProps`, `textControlProps`, `selectControlProps`), or SvelteKit 3 native `form()` remote functions.',
		'',
		`## Components (${COMPONENTS.length})`,
		''
	];

	for (const c of COMPONENTS) {
		const meta = [c.kind, c.uiSdkEntry].filter(Boolean).join(' · ');
		lines.push(`- [${c.name}](/docs/components/${c.slug}): ${c.description} (${meta})`);
	}

	return new Response(lines.join('\n') + '\n', {
		headers: { 'content-type': 'text/plain; charset=utf-8' }
	});
};
