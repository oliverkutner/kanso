<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS, allComponentsToMarkdown, getNewComponents } from '#lib/docs/registry.js';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';

	const newComponents = getNewComponents();
	const firstComponent = COMPONENTS[0];
	const pageMarkdown = allComponentsToMarkdown();
	const tocItems = [
		{ id: 'new', label: 'New' },
		{ id: 'all', label: 'All components' }
	];
</script>

<svelte:head>
	<title>Components — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h1 class="text-3xl font-semibold tracking-tight">Components</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					copyMessage="Copied components index as Markdown"
					prev={{ label: 'AI & Agents', route: '/docs/agents' }}
					next={firstComponent
						? { label: firstComponent.name, slug: firstComponent.slug }
						: undefined}
				/>
			</div>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				{COMPONENTS.length} components. Each one is a folder you copy into your project: an
				<code>index.ts</code> and, for styled parts, a CSS file.
			</p>
		</header>

		{#if newComponents.length > 0}
			<section id="new" class="gap-heading flex flex-col">
				<h2 class="text-xl font-semibold tracking-tight">New</h2>
				<div class="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
					{#each newComponents as item (item.slug)}
						<a
							href={resolve('/docs/components/[slug]', { slug: item.slug })}
							class="inline-flex items-center gap-2 py-1.5 text-[15px] font-medium text-foreground underline-offset-4 hover:underline"
						>
							<span>{item.name}</span>
						</a>
					{/each}
				</div>
			</section>
		{/if}

		<section id="all" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">All components</h2>
			<div class="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
				{#each COMPONENTS as item (item.slug)}
					<a
						href={resolve('/docs/components/[slug]', { slug: item.slug })}
						class="inline-flex items-center gap-2 py-1.5 text-[15px] font-medium text-foreground underline-offset-4 hover:underline"
					>
						<span>{item.name}</span>
						{#if item.isNew}
							<span class="h-1.5 w-1.5 bg-foreground" aria-hidden="true"></span>
							<span class="sr-only">(new)</span>
						{/if}
					</a>
				{/each}
			</div>
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
