<script lang="ts">
	import { resolve } from '$app/paths';
	import { COMPONENTS, DOC_SECTIONS } from '#lib/docs/registry.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import { Kbd } from '#lib/components/ui/kbd/index.js';
	import SearchIcon from '@lucide/svelte/icons/search';

	interface Props {
		compact?: boolean;
		/* Headers use 36px icon buttons; the sidebar row uses 28px. */
		large?: boolean;
	}

	let { compact = false, large = false }: Props = $props();

	let open = $state(false);
	let query = $state('');

	const q = $derived(query.trim().toLowerCase());

	const matchingSections = $derived(
		q === ''
			? DOC_SECTIONS
			: DOC_SECTIONS.filter((section) => section.title.toLowerCase().includes(q))
	);

	const matchingComponents = $derived(
		q === ''
			? COMPONENTS
			: COMPONENTS.filter(
					(c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
				)
	);

	function close() {
		open = false;
		query = '';
	}
</script>

<Dialog.Root
	bind:open
	onOpenChange={(next) => {
		if (!next) query = '';
	}}
>
	{#if compact}
		<Dialog.Trigger
			data-variant="outline"
			shortcut="mod+k"
			aria-label="Search documentation (⌘K)"
			class={[
				'border-0 bg-transparent px-0 text-muted-foreground hover:bg-secondary/70 hover:text-foreground',
				large ? 'h-9 w-9' : 'h-7 w-7'
			]}
		>
			<SearchIcon class={large ? 'h-4 w-4' : 'h-3.5 w-3.5'} aria-hidden="true" />
		</Dialog.Trigger>
	{:else}
		<Dialog.Trigger
			data-variant="outline"
			shortcut="mod+k"
			class="h-8 w-44 justify-between border-transparent bg-secondary/80 px-2.5 text-xs font-normal text-muted-foreground hover:bg-secondary hover:text-foreground sm:w-56"
		>
			<span class="inline-flex items-center gap-2">
				<SearchIcon class="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
				<span>Search documentation...</span>
			</span>
			<span class="hidden items-center gap-0.5 sm:inline-flex">
				<Dialog.Shortcut class="font-mono text-[11px] opacity-75" />
			</span>
		</Dialog.Trigger>
	{/if}
	<Dialog.Backdrop />
	<Dialog.Content class="w-[min(calc(100vw-2rem),32rem)] gap-3 p-4">
		<Dialog.Title class="sr-only">Search documentation</Dialog.Title>
		<Input.Root
			bind:value={query}
			aria-label="Search documentation"
			placeholder="Type a component or guide..."
			autofocus
		/>

		<div class="flex max-h-80 flex-col gap-4 overflow-y-auto pt-1">
			{#if matchingSections.length > 0}
				<div class="flex flex-col gap-0.5">
					<p class="px-2 pb-1 text-xs font-medium text-muted-foreground">Sections</p>
					{#each matchingSections as section (section.href)}
						<a
							href={resolve(section.href)}
							onclick={close}
							class="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm text-foreground hover:bg-muted"
						>
							<span>{section.title}</span>
							<span class="font-mono text-xs text-muted-foreground">Guide</span>
						</a>
					{/each}
				</div>
			{/if}

			{#if matchingComponents.length > 0}
				<div class="flex flex-col gap-0.5">
					<p class="px-2 pb-1 text-xs font-medium text-muted-foreground">Components</p>
					{#each matchingComponents as item (item.slug)}
						<a
							href={resolve('/docs/components/[slug]', { slug: item.slug })}
							onclick={close}
							class="flex w-full items-center justify-between gap-4 rounded-sm px-2 py-1.5 text-sm text-foreground hover:bg-muted"
						>
							<span class="font-medium">{item.name}</span>
							<span class="truncate text-xs text-muted-foreground">{item.description}</span>
						</a>
					{/each}
				</div>
			{/if}

			{#if matchingSections.length === 0 && matchingComponents.length === 0}
				<p class="py-6 text-center text-sm text-muted-foreground">No matching results.</p>
			{/if}
		</div>

		<div
			class="flex items-center justify-between border-t border-border pt-2.5 text-xs text-muted-foreground"
		>
			<span>Jump to any guide or component</span>
			<span class="inline-flex items-center gap-1"><Kbd>Esc</Kbd> close</span>
		</div>
	</Dialog.Content>
</Dialog.Root>
