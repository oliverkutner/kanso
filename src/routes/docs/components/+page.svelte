<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS, allComponentsToMarkdown, getNewComponents } from '#lib/docs/registry.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';

	const newComponents = getNewComponents();
	const firstComponent = COMPONENTS[0];

	async function copyPage() {
		await navigator.clipboard.writeText(allComponentsToMarkdown());
		Toast.toast.success('Copied components index as Markdown');
	}
</script>

<svelte:head>
	<title>Components — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,48rem)_180px] xl:justify-between">
	<article class="flex min-w-0 flex-col gap-10">
		<header class="flex flex-wrap items-start justify-between gap-4">
			<div class="flex max-w-lg flex-col gap-2">
				<h1 class="text-3xl font-semibold tracking-tight">Components</h1>
				<p class="text-[15px] leading-relaxed text-muted-foreground">
					Here you can find all {COMPONENTS.length} components available in the library. Built CSS-first
					on @ui-sdk/svelte and Svelte 5.
				</p>
			</div>

			<div class="flex items-center gap-1.5">
				<div class="inline-flex items-center">
					<Button
						data-variant="soft"
						data-size="sm"
						onclick={copyPage}
						class="gap-1.5 border border-border/60 px-3 text-xs font-medium"
					>
						<CopyIcon class="h-3.5 w-3.5" aria-hidden="true" />
						<span>Copy Page</span>
					</Button>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger
							aria-label="More copy options"
							class="h-8 w-7 border-l-0 border-border/60 bg-muted px-0 text-muted-foreground hover:bg-accent hover:text-foreground"
						>
							<ChevronDownIcon class="h-3.5 w-3.5" aria-hidden="true" />
						</DropdownMenu.Trigger>
						<DropdownMenu.Content align="end">
							<DropdownMenu.Item onSelect={copyPage}>Copy Markdown for AI</DropdownMenu.Item>
							<DropdownMenu.Item>
								{#snippet render({ props })}
									<a {...props} href={resolve('/llms.txt')}>Open llms.txt</a>
								{/snippet}
							</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</div>

				{#if firstComponent}
					<Button data-variant="soft" data-size="icon-sm" class="border border-border/60">
						{#snippet render({ props })}
							<a
								{...props}
								href={resolve('/docs/components/[slug]', { slug: firstComponent.slug })}
								aria-label="Next: {firstComponent.name}"
							>
								<ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
							</a>
						{/snippet}
					</Button>
				{/if}
			</div>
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

	<aside aria-label="On this page" class="hidden xl:sticky xl:top-24 xl:block xl:self-start">
		<p class="pb-2.5 text-xs font-medium text-muted-foreground">On This Page</p>
		<nav class="flex flex-col gap-2 text-[13px] text-muted-foreground">
			<a href="#new" class="transition-colors hover:text-foreground">New Components</a>
			<a href="#all" class="transition-colors hover:text-foreground">All Components</a>
		</nav>
	</aside>
</div>
