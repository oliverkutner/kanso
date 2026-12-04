<script lang="ts">
	import { resolve } from '$app/paths';
	import AgentCommandBarBlock from '#lib/blocks/AgentCommandBarBlock.svelte';
	import AnalyticsChartBlock from '#lib/blocks/AnalyticsChartBlock.svelte';
	import CrudTableBlock from '#lib/blocks/CrudTableBlock.svelte';
	import DashboardBlock from '#lib/blocks/DashboardBlock.svelte';
	import BlockShowcase from '#lib/docs/BlockShowcase.svelte';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.block.name} — Kanso Blocks</title>
</svelte:head>

<div class="flex min-h-dvh flex-col">
	<div
		class="flex flex-wrap items-center justify-between gap-4 border-b border-border px-4 py-2 sm:px-6 lg:px-8"
	>
		<nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs">
			<a
				href={resolve('/blocks')}
				class="text-muted-foreground transition-colors hover:text-foreground"
			>
				Blocks
			</a>
			<span class="text-muted-foreground/60">/</span>
			<span class="font-medium text-foreground" aria-current="page">{data.block.category}</span>
		</nav>

		<div class="flex items-center gap-3 text-xs">
			{#if data.prev}
				<a
					href={resolve('/blocks/[slug]', { slug: data.prev.slug })}
					class="inline-flex items-center gap-1 py-2 text-muted-foreground transition-colors hover:text-foreground"
				>
					<ArrowLeftIcon class="h-3 w-3" aria-hidden="true" />
					<span>{data.prev.category}</span>
				</a>
			{/if}
			{#if data.next}
				<a
					href={resolve('/blocks/[slug]', { slug: data.next.slug })}
					class="inline-flex items-center gap-1 py-2 text-muted-foreground transition-colors hover:text-foreground"
				>
					<span>{data.next.category}</span>
					<ArrowRightIcon class="h-3 w-3" aria-hidden="true" />
				</a>
			{/if}
		</div>
	</div>

	<div
		class="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-4 pt-8 pb-16 sm:px-6 lg:gap-8 lg:px-8 lg:pt-10"
	>
		<header class="flex max-w-2xl flex-col gap-3">
			<h1 class="text-3xl font-semibold tracking-tight">{data.block.name}</h1>
			<p class="text-[15px] leading-relaxed text-muted-foreground">{data.block.description}</p>
		</header>

		<BlockShowcase
			id={data.block.slug}
			command={data.block.command}
			code={data.block.code}
			padded={data.block.padded}
		>
			{#if data.block.slug === 'dashboard'}
				<DashboardBlock />
			{:else if data.block.slug === 'analytics'}
				<div class="mx-auto max-w-4xl">
					<AnalyticsChartBlock />
				</div>
			{:else if data.block.slug === 'tables'}
				<div class="mx-auto max-w-4xl">
					<CrudTableBlock />
				</div>
			{:else if data.block.slug === 'agents'}
				<div class="mx-auto max-w-3xl">
					<AgentCommandBarBlock />
				</div>
			{/if}
		</BlockShowcase>
	</div>
</div>
