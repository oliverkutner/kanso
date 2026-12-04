<script lang="ts">
	import { resolve } from '$app/paths';
	import AgentCommandBarBlock from '#lib/blocks/AgentCommandBarBlock.svelte';
	import AnalyticsChartBlock from '#lib/blocks/AnalyticsChartBlock.svelte';
	import CrudTableBlock from '#lib/blocks/CrudTableBlock.svelte';
	import DashboardBlock from '#lib/blocks/DashboardBlock.svelte';
	import { BLOCK_CATALOG, type BlockEntry } from '#lib/blocks/catalog.js';
	import ScaledPreview from '#lib/docs/ScaledPreview.svelte';

	/* Full layouts fill the frame and are cropped; single blocks sit on the page with a margin. */
	const preview: Record<BlockEntry['slug'], { width: number; inset: number; maxHeight?: number }> =
		{
			dashboard: { width: 1120, inset: 0, maxHeight: 520 },
			analytics: { width: 720, inset: 28 },
			tables: { width: 760, inset: 28 },
			agents: { width: 640, inset: 28 }
		};
</script>

<svelte:head>
	<title>Blocks — Kanso UI</title>
</svelte:head>

<h1 class="sr-only">Blocks</h1>

<ul class="columns-1 gap-4 p-4 sm:p-6 md:columns-2 lg:gap-6 lg:p-8 xl:columns-3">
	{#each BLOCK_CATALOG as block (block.slug)}
		<li
			class="group relative mb-4 break-inside-avoid overflow-hidden rounded-lg border border-border bg-card text-card-foreground transition-colors hover:border-foreground/40 lg:mb-6"
		>
			<div class="bg-background">
				<ScaledPreview {...preview[block.slug]}>
					{#if block.slug === 'dashboard'}
						<DashboardBlock />
					{:else if block.slug === 'analytics'}
						<AnalyticsChartBlock />
					{:else if block.slug === 'tables'}
						<CrudTableBlock />
					{:else if block.slug === 'agents'}
						<AgentCommandBarBlock />
					{/if}
				</ScaledPreview>
			</div>

			<div class="flex flex-col border-t border-border px-4 py-3 text-[13px]">
				<a
					href={resolve('/blocks/[slug]', { slug: block.slug })}
					class="text-foreground after:absolute after:inset-0"
				>
					{block.name}
				</a>
				<p class="text-muted-foreground">{block.category}</p>
			</div>
		</li>
	{/each}
</ul>
