<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS } from '#lib/docs/registry.js';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';

	const tocItems = [
		{ id: 'principles', label: 'Principles' },
		{ id: 'next', label: 'Next steps' }
	];

	const pageMarkdown = `# Introduction — Kanso UI

Kanso (簡素) means simplicity. It is a set of Svelte 5 components you copy into your project: behavior from @ui-sdk/svelte, styles in plain CSS layers, and one typed style API.

- Plain CSS, no merge runtime: component styles live in @layer components; any Tailwind class overrides them.
- Behavior you don't maintain: interactive parts are @ui-sdk/svelte re-exported with a CSS file next to them.
- Readable by agents twice: at runtime through createAgent() and WebMCP, at coding time through /llms.txt and a typed data-variant / data-size API.
- Monochrome and square: neutral OKLCH tokens, --radius: 0px by default.`;
</script>

<svelte:head>
	<title>Introduction — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h1 class="text-3xl font-semibold tracking-tight">Introduction</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					next={{ label: 'Installation', route: '/docs/installation' }}
				/>
			</div>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Kanso (簡素) means simplicity. It's a set of Svelte 5 components you copy into your project:
				behavior from @ui-sdk/svelte, styles in plain CSS layers, and one typed style API your
				coding agent can't get wrong.
			</p>
		</header>

		<section id="principles" class="grid gap-4 sm:grid-cols-2">
			<Card.Root data-size="sm">
				<Card.Header>
					<Card.Title>Plain CSS, no merge runtime</Card.Title>
					<Card.Description>
						Component styles live in <code>@layer components</code>. Any Tailwind class you add wins
						by the cascade, so there's no <code>cn()</code>, tailwind-merge or tailwind-variants.
					</Card.Description>
				</Card.Header>
			</Card.Root>

			<Card.Root data-size="sm">
				<Card.Header>
					<Card.Title>Behavior you don't maintain</Card.Title>
					<Card.Description>
						Interactive parts are @ui-sdk/svelte, re-exported with a CSS file next to them.
						Keyboard, focus, ARIA, <code>bind:</code> and right-to-left come from ui-sdk.
					</Card.Description>
				</Card.Header>
			</Card.Root>

			<Card.Root data-size="sm">
				<Card.Header>
					<Card.Title>Readable by agents, twice</Card.Title>
					<Card.Description>
						At runtime, agents read and operate the page through <code>createAgent()</code> and
						WebMCP. At coding time, they read <code>/llms.txt</code> and a typed
						<code>data-variant</code>
						/ <code>data-size</code> API.
					</Card.Description>
				</Card.Header>
			</Card.Root>

			<Card.Root data-size="sm">
				<Card.Header>
					<Card.Title>Monochrome and square</Card.Title>
					<Card.Description>
						Neutral OKLCH tokens and <code>--radius: 0px</code> by default. Change one token in
						<code>layout.css</code> to round every component.
					</Card.Description>
				</Card.Header>
			</Card.Root>
		</section>

		<section id="next" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Next steps</h2>
			<div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
				<Button>
					{#snippet render({ props })}
						<a {...props} href={resolve('/docs/installation')}>Install Kanso</a>
					{/snippet}
				</Button>
				<Button data-variant="outline">
					{#snippet render({ props })}
						<a {...props} href={resolve('/docs/components')}>
							Browse {COMPONENTS.length} components
						</a>
					{/snippet}
				</Button>
				<Button data-variant="ghost">
					{#snippet render({ props })}
						<a {...props} href="{resolve('/')}#comparison">
							Compare with shadcn-svelte and daisyUI
						</a>
					{/snippet}
				</Button>
			</div>
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
