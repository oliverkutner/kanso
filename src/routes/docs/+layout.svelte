<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { COMPONENTS, DOC_SECTIONS } from '#lib/docs/registry.js';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="mx-auto grid max-w-[1440px] grid-cols-1 px-6 lg:grid-cols-[240px_minmax(0,1fr)]">
	<aside
		aria-label="Documentation sidebar"
		class="hidden lg:sticky lg:top-14 lg:flex lg:h-[calc(100dvh-3.5rem)] lg:flex-col lg:gap-7 lg:overflow-y-auto lg:border-r lg:border-border/50 lg:[mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] lg:pt-8 lg:pr-6 lg:pb-16"
	>
		<div class="flex flex-col gap-0.5">
			<p class="px-2.5 pb-1.5 text-xs font-medium text-muted-foreground">Sections</p>
			{#each DOC_SECTIONS as section (section.href)}
				{@const active = page.url.pathname === section.href}
				<a
					href={resolve(section.href)}
					class={[
						'px-2.5 py-1.5 text-[13.5px] font-medium transition-colors',
						active
							? 'bg-muted text-foreground'
							: 'text-foreground/80 hover:bg-muted/60 hover:text-foreground'
					]}
				>
					{section.title}
				</a>
			{/each}
		</div>

		<div class="flex flex-col gap-0.5">
			<p class="px-2.5 pb-1.5 text-xs font-medium text-muted-foreground">Components</p>
			{#each COMPONENTS as item (item.slug)}
				{@const href = resolve('/docs/components/[slug]', { slug: item.slug })}
				{@const active = page.url.pathname === href}
				<a
					{href}
					class={[
						'flex items-center justify-between px-2.5 py-1.5 text-[13.5px] font-medium transition-colors',
						active
							? 'bg-muted text-foreground'
							: 'text-foreground/80 hover:bg-muted/60 hover:text-foreground'
					]}
				>
					<span>{item.name}</span>
					{#if item.isNew}
						<span class="h-1.5 w-1.5 bg-foreground/60" aria-label="New"></span>
					{/if}
				</a>
			{/each}
		</div>
	</aside>

	<div class="min-w-0 py-10 lg:pl-12">
		{@render children()}
	</div>
</div>
