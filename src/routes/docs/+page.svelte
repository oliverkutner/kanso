<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS } from '#lib/docs/registry.js';
	import ComparisonSection from '#lib/docs/ComparisonSection.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';

	const tocItems = [
		{ id: 'principles', label: 'Principles' },
		{ id: 'comparison', label: 'Comparison' }
	];

	const pageMarkdown = `# Introduction — Kanso UI

Kanso combines the semantic simplicity of daisyUI, the code-ownership model of shadcn-svelte, and the accessible, agent-ready primitives of Vercel's @ui-sdk/svelte — built natively for Svelte 5, SvelteKit 3, and Tailwind CSS v4.

- CSS-First, Zero Merge Runtime (@layer components + Tailwind v4 utilities)
- Zero-Wrapper @ui-sdk/svelte re-exports with colocated CSS
- Dual AI-Readiness (createAgent() + WebMCP + /llms.txt)
- Monochrome OKLCH tokens with --radius: 0px default`;
</script>

<svelte:head>
	<title>Introduction — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex items-center justify-between gap-4">
				<h1 class="text-3xl font-semibold tracking-tight">Introduction</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					next={{ label: 'Components', route: '/docs/components' }}
				/>
			</div>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Kanso (簡素) combines the semantic simplicity of daisyUI, the code-ownership model of
				shadcn-svelte, and the accessible, agent-ready primitives of Vercel's @ui-sdk/svelte — built
				natively for Svelte 5, SvelteKit 3, and Tailwind CSS v4.
			</p>
		</header>

		<section id="principles" class="grid gap-4 sm:grid-cols-2">
			<Card.Root data-size="sm">
				<Card.Header>
					<Card.Title>CSS-First, Zero Merge Runtime</Card.Title>
					<Card.Description>
						All base styles and modifiers live in @layer components. Tailwind v4 utilities override
						them natively — no tailwind-merge, no clsx, no tailwind-variants.
					</Card.Description>
				</Card.Header>
			</Card.Root>

			<Card.Root data-size="sm">
				<Card.Header>
					<Card.Title>Zero-Wrapper @ui-sdk/svelte</Card.Title>
					<Card.Description>
						Interactive primitives re-export directly from @ui-sdk/svelte/* with colocated CSS. Full
						bind:*, render snippets, top-layer popups, and RTL work untouched.
					</Card.Description>
				</Card.Header>
			</Card.Root>

			<Card.Root data-size="sm">
				<Card.Header>
					<Card.Title>Dual AI-Readiness</Card.Title>
					<Card.Description>
						Runtime agents inspect and act via createAgent() and WebMCP; coding agents consume crisp
						low-token markup and /llms.txt.
					</Card.Description>
				</Card.Header>
			</Card.Root>

			<Card.Root data-size="sm">
				<Card.Header>
					<Card.Title>Monochrome & Zero Radius</Card.Title>
					<Card.Description>
						High-contrast OKLCH neutral tokens with --radius: 0px by default. Flip one token in
						layout.css to transform the entire system.
					</Card.Description>
				</Card.Header>
			</Card.Root>
		</section>

		<ComparisonSection />

		<div class="flex flex-wrap gap-3">
			<Button>
				{#snippet render({ props })}
					<a {...props} href={resolve('/docs/installation')}>Installation</a>
				{/snippet}
			</Button>
			<Button data-variant="outline">
				{#snippet render({ props })}
					<a {...props} href={resolve('/docs/components')}>Browse {COMPONENTS.length} Components</a>
				{/snippet}
			</Button>
		</div>
	</article>

	<DocsToc items={tocItems} />
</div>
