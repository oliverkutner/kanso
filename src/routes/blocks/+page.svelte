<script lang="ts">
	import { resolve } from '$app/paths';
	import AgentCommandBarBlock from '#lib/blocks/AgentCommandBarBlock.svelte';
	import AnalyticsChartBlock from '#lib/blocks/AnalyticsChartBlock.svelte';
	import CrudTableBlock from '#lib/blocks/CrudTableBlock.svelte';
	import DashboardBlock from '#lib/blocks/DashboardBlock.svelte';
	import { BLOCK_CATALOG } from '#lib/blocks/catalog.js';
</script>

<svelte:head>
	<title>Blocks — Kanso UI</title>
</svelte:head>

<div class="flex flex-col gap-6 p-4 lg:p-6">
	<header class="flex flex-col gap-1.5 pt-2">
		<h1 class="text-2xl font-semibold tracking-tight">Blocks</h1>
		<p class="max-w-2xl text-sm text-muted-foreground">
			Whole sections built from Kanso components. Open one to see it at full size, read the code,
			and copy the command that adds every component it uses.
		</p>
	</header>
	<div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
		{#each BLOCK_CATALOG as block (block.slug)}
			<a
				href={resolve('/blocks/[slug]', { slug: block.slug })}
				class={[
					'group flex flex-col overflow-hidden rounded-lg border border-border/80 bg-background transition-colors hover:border-foreground/30',
					block.tall && 'xl:row-span-2'
				]}
			>
				<div
					class={[
						'relative w-full flex-1 overflow-hidden border-b border-border/60 bg-background',
						block.tall ? 'min-h-[420px]' : 'h-[260px]'
					]}
				>
					{#if block.slug === 'dashboard'}
						<div
							class="pointer-events-none absolute top-0 left-0 w-[1120px] origin-top-left scale-[0.42] select-none sm:scale-[0.46]"
							aria-hidden="true"
						>
							<DashboardBlock />
						</div>
					{:else if block.slug === 'analytics'}
						<div
							class="pointer-events-none absolute top-4 left-4 w-[680px] origin-top-left scale-[0.58] select-none"
							aria-hidden="true"
						>
							<AnalyticsChartBlock />
						</div>
					{:else if block.slug === 'tables'}
						<div
							class="pointer-events-none absolute top-4 left-4 w-[680px] origin-top-left scale-[0.58] select-none"
							aria-hidden="true"
						>
							<CrudTableBlock />
						</div>
					{:else if block.slug === 'agents'}
						<div
							class="pointer-events-none absolute top-6 left-4 w-[580px] origin-top-left scale-[0.68] select-none"
							aria-hidden="true"
						>
							<AgentCommandBarBlock />
						</div>
					{/if}
					<div
						class="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background/90 to-transparent"
						aria-hidden="true"
					></div>
				</div>

				<div class="flex items-center justify-between bg-sidebar/80 px-4 py-3">
					<div class="flex flex-col gap-0.5">
						<span class="text-sm font-medium text-foreground group-hover:underline">
							{block.category}
						</span>
						<span class="text-xs text-muted-foreground">{block.name}</span>
					</div>
					<span
						class="font-mono text-xs text-muted-foreground group-hover:text-foreground"
						aria-hidden="true"
					>
						Open →
					</span>
				</div>
			</a>
		{/each}
	</div>
</div>
