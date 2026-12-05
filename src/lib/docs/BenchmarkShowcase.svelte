<script lang="ts">
	import { resolve } from '$app/paths';
	import benchData from '#lib/docs/benchmark-data.json';
	import BenchBar, { type BenchRow } from '#lib/docs/BenchBar.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';

	interface Props {
		showLink?: boolean;
	}

	let { showLink = false }: Props = $props();

	const v = benchData.environment.versions;

	function kb(bytes: number): string {
		return `${(bytes / 1024).toFixed(2)} kB`;
	}

	const coldMultiplier = Math.round(
		benchData.classMergeRuntime.shadcnCold.medianMs / benchData.classMergeRuntime.kanso.medianMs
	);
	const warmMultiplier = Math.round(
		benchData.classMergeRuntime.shadcnWarm.medianMs / benchData.classMergeRuntime.kanso.medianMs
	);
	const htmlMultiplier = (benchData.ssrTable.shadcn.raw / benchData.ssrTable.kanso.raw).toFixed(1);
	const gzipHtmlMultiplier = (
		benchData.ssrTable.shadcn.gzip / benchData.ssrTable.kanso.gzip
	).toFixed(1);
	const toolbarSavings = Math.round(
		((benchData.bundles.toolbar.shadcn.total.gzip - benchData.bundles.toolbar.kanso.total.gzip) /
			benchData.bundles.toolbar.shadcn.total.gzip) *
			100
	);
	const agentTokenSavings = Math.round(
		((benchData.runtimeAgent.shadcn.tokens - benchData.runtimeAgent.kanso.tokens) /
			benchData.runtimeAgent.shadcn.tokens) *
			100
	);
	const agentCostMultiplier = (
		benchData.runtimeAgent.shadcn.costUsd / benchData.runtimeAgent.kanso.costUsd
	).toFixed(1);

	interface BenchmarkView {
		id: string;
		tab: string;
		title: string;
		headline: string;
		subtitle: string;
		unitHint: string;
		rows: BenchRow[];
	}

	const views: BenchmarkView[] = [
		{
			id: 'merge',
			tab: 'Class resolution',
			title: '10,000 variant + class resolutions',
			headline: `${coldMultiplier.toLocaleString()}× faster cold · ${warmMultiplier}× warm`,
			subtitle:
				'Kanso styles live in @layer components so Tailwind utilities win via CSS cascade — 0 B JS merge runtime.',
			unitHint: `Lower is better · median of ${benchData.classMergeRuntime.runs} runs in Node ${v.node} on ${benchData.environment.cpu}`,
			rows: [
				{
					id: 'kanso',
					label: 'Kanso',
					sublabel: 'CSS @layer cascade',
					value: benchData.classMergeRuntime.kanso.medianMs,
					display: `${benchData.classMergeRuntime.kanso.medianMs} ms`,
					detail: '0 B runtime',
					badge: '0 merge',
					highlight: true
				},
				{
					id: 'daisy',
					label: 'daisyUI 5',
					sublabel: 'CSS plugin classes',
					value: benchData.classMergeRuntime.daisy.medianMs,
					display: `${benchData.classMergeRuntime.daisy.medianMs} ms`,
					detail: '0 B runtime'
				},
				{
					id: 'shadcn-warm',
					label: 'shadcn-svelte',
					sublabel: `twMerge ${v.tailwindMerge} (LRU hit)`,
					value: benchData.classMergeRuntime.shadcnWarm.medianMs,
					display: `${benchData.classMergeRuntime.shadcnWarm.medianMs} ms`,
					detail: `${warmMultiplier}× slower`
				},
				{
					id: 'shadcn-cold',
					label: 'shadcn-svelte',
					sublabel: `twMerge ${v.tailwindMerge} (cold)`,
					value: benchData.classMergeRuntime.shadcnCold.medianMs,
					display: `${benchData.classMergeRuntime.shadcnCold.medianMs} ms`,
					detail: `${coldMultiplier.toLocaleString()}× slower`
				}
			]
		},
		{
			id: 'ssr',
			tab: 'SSR HTML weight',
			title: '100-row table HTML payload (200 buttons + 100 badges)',
			headline: `${htmlMultiplier}× smaller raw · ${gzipHtmlMultiplier}× gzip`,
			subtitle:
				'Kanso emits 5-char class attributes instead of repeating 621-char Tailwind utility strings on every button.',
			unitHint: `Lower is better · real svelte/server render() · Kanso SSR ${benchData.ssrTable.kanso.renderMedianMs} ms vs. shadcn-svelte ${benchData.ssrTable.shadcn.renderMedianMs} ms`,
			rows: [
				{
					id: 'kanso',
					label: 'Kanso',
					sublabel: `${benchData.ssrTable.kanso.avgButtonClassChars} chars/btn · ${benchData.ssrTable.kanso.renderMedianMs} ms`,
					value: benchData.ssrTable.kanso.raw,
					display: kb(benchData.ssrTable.kanso.raw),
					detail: `${kb(benchData.ssrTable.kanso.gzip)} gzip`,
					badge: `${htmlMultiplier}× leaner`,
					highlight: true
				},
				{
					id: 'daisy',
					label: 'daisyUI 5',
					sublabel: `${benchData.ssrTable.daisy.avgButtonClassChars} chars/btn · CSS only`,
					value: benchData.ssrTable.daisy.raw,
					display: kb(benchData.ssrTable.daisy.raw),
					detail: `${kb(benchData.ssrTable.daisy.gzip)} gzip`
				},
				{
					id: 'shadcn',
					label: 'shadcn-svelte',
					sublabel: `${benchData.ssrTable.shadcn.avgButtonClassChars} chars/btn · ${benchData.ssrTable.shadcn.renderMedianMs} ms`,
					value: benchData.ssrTable.shadcn.raw,
					display: kb(benchData.ssrTable.shadcn.raw),
					detail: `${kb(benchData.ssrTable.shadcn.gzip)} gzip`
				}
			]
		},
		{
			id: 'toolbar',
			tab: 'Toolbar bundle',
			title: 'Production Vite 8 bundle (Button + Badge)',
			headline: `${toolbarSavings}% smaller than shadcn-svelte`,
			subtitle:
				'Zero-JS native Button + colocated CSS eliminates the 14.24 kB tailwind-merge + tailwind-variants tax.',
			unitHint: `Lower is better · Vite ${v.vite} + Tailwind ${v.tailwindcss} gzipped total (JS + CSS) · ActionButton tree-shakes to 0 B`,
			rows: [
				{
					id: 'kanso',
					label: 'Kanso',
					sublabel: `${kb(benchData.bundles.toolbar.kanso.js.gzip)} JS + ${kb(benchData.bundles.toolbar.kanso.css.gzip)} CSS`,
					value: benchData.bundles.toolbar.kanso.total.gzip,
					display: kb(benchData.bundles.toolbar.kanso.total.gzip),
					detail: 'Smallest CSS',
					badge: `-${toolbarSavings}%`,
					highlight: true
				},
				{
					id: 'daisy',
					label: 'daisyUI 5',
					sublabel: `${kb(benchData.bundles.toolbar.daisy.js.gzip)} Svelte + ${kb(benchData.bundles.toolbar.daisy.css.gzip)} CSS`,
					value: benchData.bundles.toolbar.daisy.total.gzip,
					display: kb(benchData.bundles.toolbar.daisy.total.gzip),
					detail: 'Plain HTML'
				},
				{
					id: 'shadcn',
					label: 'shadcn-svelte',
					sublabel: `${kb(benchData.bundles.toolbar.shadcn.js.gzip)} JS + ${kb(benchData.bundles.toolbar.shadcn.css.gzip)} CSS`,
					value: benchData.bundles.toolbar.shadcn.total.gzip,
					display: kb(benchData.bundles.toolbar.shadcn.total.gzip),
					detail: '+14.2 kB merge'
				}
			]
		},
		{
			id: 'agent',
			tab: 'AI agent cost',
			title: 'Runtime agent task on Svelte (tokens consumed)',
			headline: `${agentTokenSavings}% fewer tokens · ${agentCostMultiplier}× cheaper`,
			subtitle:
				'With @ui-sdk/svelte createAgent(), an AI agent completes a multi-step settings flow in 2 structured calls instead of 17 browser clicks.',
			unitHint: `Lower is better · Source: ${benchData.runtimeAgent.source} · daisyUI has no runtime agent bridge`,
			rows: [
				{
					id: 'kanso',
					label: 'Kanso',
					sublabel: `ui-sdk createAgent · ${benchData.runtimeAgent.kanso.toolCalls} calls · ${benchData.runtimeAgent.kanso.timeSec}s`,
					value: benchData.runtimeAgent.kanso.tokens,
					display: `${(benchData.runtimeAgent.kanso.tokens / 1000).toFixed(1)}k tok`,
					detail: `$${benchData.runtimeAgent.kanso.costUsd.toFixed(3)}/run`,
					badge: `-${agentTokenSavings}%`,
					highlight: true
				},
				{
					id: 'shadcn',
					label: 'shadcn-svelte',
					sublabel: `Bits UI + browser · ${benchData.runtimeAgent.shadcn.toolCalls} calls · ${benchData.runtimeAgent.shadcn.timeSec}s`,
					value: benchData.runtimeAgent.shadcn.tokens,
					display: `${(benchData.runtimeAgent.shadcn.tokens / 1000).toFixed(1)}k tok`,
					detail: `$${benchData.runtimeAgent.shadcn.costUsd.toFixed(3)}/run`
				}
			]
		}
	];
</script>

<div class="border border-border bg-card">
	<Tabs.Root defaultValue="merge" class="w-full gap-0">
		<div class="kanso-no-scrollbar overflow-x-auto border-b border-border bg-muted/30 px-4 pt-2.5">
			<Tabs.List
				aria-label="Benchmark categories"
				data-variant="underline"
				class="w-max min-w-full border-b-0 whitespace-nowrap"
			>
				{#each views as view (view.id)}
					<Tabs.Tab value={view.id} class="shrink-0">{view.tab}</Tabs.Tab>
				{/each}
				<Tabs.Indicator />
			</Tabs.List>
		</div>

		{#each views as view (view.id)}
			<Tabs.Panel value={view.id} class="p-5 sm:p-6">
				<div class="flex flex-col gap-5">
					<div class="flex flex-wrap items-start justify-between gap-3">
						<div class="flex flex-col gap-1">
							<h3 class="text-base font-semibold tracking-tight text-foreground">
								{view.title}
							</h3>
							<p class="max-w-xl text-sm leading-relaxed text-muted-foreground">
								{view.subtitle}
							</p>
						</div>
						<Badge data-variant="default" class="shrink-0 font-mono text-xs tabular-nums">
							{view.headline}
						</Badge>
					</div>

					{#key view.id}
						<BenchBar rows={view.rows} unitHint={view.unitHint} />
					{/key}
				</div>
			</Tabs.Panel>
		{/each}
	</Tabs.Root>

	<div
		class="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/20 px-5 py-2.5 font-mono text-[11px] text-muted-foreground"
	>
		<span>
			{benchData.environment.cpu} · Vite {v.vite} · Svelte {v.svelte} · Tailwind {v.tailwindcss} · reproduce
			with <code class="text-foreground">pnpm bench</code>
		</span>
		{#if showLink}
			<a
				href={resolve('/docs/benchmarks')}
				class="inline-flex items-center gap-1 font-sans text-xs font-medium text-foreground transition-opacity hover:opacity-75"
			>
				<span>Full benchmarks &amp; live race</span>
				<ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
			</a>
		{/if}
	</div>
</div>
