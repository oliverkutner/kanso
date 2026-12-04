<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS, allComponentsToMarkdown, getNewComponents } from '#lib/docs/registry.js';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';

	const newComponents = getNewComponents();
	const firstComponent = COMPONENTS[0];
	const pageMarkdown = allComponentsToMarkdown();
	const tocItems = [
		{ id: 'new', label: 'New Components' },
		{ id: 'all', label: 'All Components' }
	];
</script>

<svelte:head>
	<title>Components — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex items-center justify-between gap-4">
				<h1 class="text-3xl font-semibold tracking-tight">Components</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					copyMessage="Copied components index as Markdown"
					prev={{ label: 'Introduction', route: '/docs' }}
					next={firstComponent
						? { label: firstComponent.name, slug: firstComponent.slug }
						: undefined}
				/>
			</div>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Here you can find all {COMPONENTS.length} components available in the library. Built CSS-first
				on @ui-sdk/svelte and Svelte 5.
			</p>
		</header>

		{#if newComponents.length > 0}
			<section id="new" class="flex flex-col gap-5">
				<h2 class="text-base font-semibold tracking-tight">New Components</h2>
				<div class="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
					{#each newComponents as item (item.slug)}
						<a
							href={resolve('/docs/components/[slug]', { slug: item.slug })}
							class="inline-flex items-center gap-2 text-[15px] font-medium text-foreground underline-offset-4 hover:underline"
						>
							<span>{item.name}</span>
						</a>
					{/each}
				</div>
			</section>
		{/if}

		<section id="all" class="flex flex-col gap-5">
			<h2 class="text-base font-semibold tracking-tight">All Components</h2>
			<div class="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
				{#each COMPONENTS as item (item.slug)}
					<a
						href={resolve('/docs/components/[slug]', { slug: item.slug })}
						class="inline-flex items-center gap-2 text-[15px] font-medium text-foreground underline-offset-4 hover:underline"
					>
						<span>{item.name}</span>
						{#if item.isNew}
							<span class="h-1.5 w-1.5 bg-foreground" aria-label="New"></span>
						{/if}
					</a>
				{/each}
			</div>
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
