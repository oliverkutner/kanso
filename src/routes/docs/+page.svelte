<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS } from '#lib/docs/registry.js';
	import ComparisonSection from '#lib/docs/ComparisonSection.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
</script>

<svelte:head>
	<title>Introduction — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,48rem)_180px] xl:justify-between">
	<article class="flex min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-2">
			<h1 class="text-3xl font-semibold tracking-tight">Introduction</h1>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Kanso (簡素) combines the semantic simplicity of daisyUI, the code-ownership model of
				shadcn-svelte, and the accessible, agent-ready primitives of Vercel's @ui-sdk/svelte — built
				natively for Svelte 5, SvelteKit 3, and Tailwind CSS v4.
			</p>
		</header>

		<section id="principles" class="grid gap-4 sm:grid-cols-2">
			<Card.Root size="sm">
				<Card.Header>
					<Card.Title>CSS-First, Zero Merge Runtime</Card.Title>
					<Card.Description>
						All base styles and modifiers live in @layer components. Tailwind v4 utilities override
						them natively — no tailwind-merge, no clsx, no tailwind-variants.
					</Card.Description>
				</Card.Header>
			</Card.Root>

			<Card.Root size="sm">
				<Card.Header>
					<Card.Title>Zero-Wrapper @ui-sdk/svelte</Card.Title>
					<Card.Description>
						Interactive primitives re-export directly from @ui-sdk/svelte/* with colocated CSS. Full
						bind:*, render snippets, top-layer popups, and RTL work untouched.
					</Card.Description>
				</Card.Header>
			</Card.Root>

			<Card.Root size="sm">
				<Card.Header>
					<Card.Title>Dual AI-Readiness</Card.Title>
					<Card.Description>
						Runtime agents inspect and act via createAgent() and WebMCP; coding agents consume crisp
						low-token markup and /llms.txt.
					</Card.Description>
				</Card.Header>
			</Card.Root>

			<Card.Root size="sm">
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
			<Button data-variant="primary">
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

	<aside aria-label="On this page" class="hidden xl:sticky xl:top-24 xl:block xl:self-start">
		<p class="pb-2.5 text-xs font-medium text-muted-foreground">On This Page</p>
		<nav class="flex flex-col gap-2 text-[13px] text-muted-foreground">
			<a href="#principles" class="transition-colors hover:text-foreground">Principles</a>
			<a href="#comparison" class="transition-colors hover:text-foreground">Comparison</a>
		</nav>
	</aside>
</div>
