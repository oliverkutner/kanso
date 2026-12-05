import { COMPONENTS } from '#lib/docs/registry.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const lines = [
		'# Kanso UI (Svelte 5 + SvelteKit 3 + Tailwind v4 + @ui-sdk/svelte)',
		'',
		'> CSS-first, zero-radius monochrome, copy-paste Svelte 5 UI library with zero tailwind-merge overhead and built-in runtime AI agent support via @ui-sdk/svelte/agent.',
		'',
		'## AI & Machine-Readable Endpoints',
		'- [SKILL.md](/skill.md): Coding-agent skill (about 1,300 tokens): the component rules to load before writing UI',
		'- [Blocks](/blocks): Full-width AI-operable dashboard, LayerChart analytics card, CRUD table, and live agent action bar',
		'- [Forms](/docs/forms): Formisch + Valibot forms with every control type, server validation via SvelteKit actions, arrays, and remote form() functions',
		'- [Utilities](/docs/utilities): Kanso helpers (form, shortcuts, async options) and the headless ui-sdk utilities, with links to their reference',
		'- [Benchmarks](/docs/benchmarks): Reproducible Vite 8, SSR, class-merge, and runtime AI agent benchmarks vs. shadcn-svelte and daisyUI',
		'- [llms-full.txt](/llms-full.txt): Complete usage reference for all components in one file',
		'- [registry.json](/registry.json): Machine-readable registry index + core setup files',
		"- `/docs/components/<slug>.md`: One component's docs as Markdown (usage, anatomy, every example, styling hooks, keyboard)",
		'- `/r/<slug>.json`: Raw source files + dependency graph for any single component',
		'',
		'## Unified Component Contract',
		'- Global CSS order in src/routes/layout.css: `@import "@ui-sdk/core/layer.css";` then `@import "tailwindcss";` then OKLCH tokens.',
		'- Interactive primitives re-export `@ui-sdk/svelte/*` with colocated `@layer components` CSS in `src/lib/components/ui/<name>/`. `Button` is a zero-JS native `<button>`/`<a>` (`href`, `pending`); import `ActionButton` from `#lib/components/ui/button/index.js` for `@ui-sdk/svelte/button` Promise auto-pending or standalone `createAgent()` discovery.',
		'- Every component (interactive and presentational) uses `data-variant` and `data-size` for visual modifiers — never `variant=` or `size=` props. Default is `"default"` and can be omitted.',
		'- Override any style directly with Tailwind v4 utilities in `class="..."`. Never use `cn()`, `clsx`, `tailwind-merge`, or `tailwind-variants`.',
		'- Forms use `@formisch/svelte` + `valibot` via `#lib/form.js` (`fieldProps`, `textControlProps`, `selectControlProps`, `radioGroupControlProps`, `checkedControlProps`, `checkboxGroupControlProps`, `numberControlProps`, `dateControlProps`; guide at /docs/forms), or SvelteKit 3 native `form()` remote functions.',
		'- Runtime AI agents inspect and drive every interactive component via `createAgent()` from `@ui-sdk/svelte/agent` and WebMCP. Protect destructive actions with `data-agent-confirm`.',
		'',
		`## Components (${COMPONENTS.length})`,
		''
	];

	for (const c of COMPONENTS) {
		const meta = [
			c.kind,
			c.uiSdkEntry,
			c.variants ? `data-variant: ${c.variants.join('|')}` : null,
			c.sizes ? `data-size: ${c.sizes.join('|')}` : null
		]
			.filter(Boolean)
			.join(' · ');
		lines.push(`- [${c.name}](/docs/components/${c.slug}.md): ${c.description} (${meta})`);
	}

	return new Response(lines.join('\n') + '\n', {
		headers: { 'content-type': 'text/plain; charset=utf-8' }
	});
};
