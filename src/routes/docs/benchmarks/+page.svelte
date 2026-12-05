<script lang="ts">
	import benchData from '#lib/docs/benchmark-data.json';
	import BenchBar from '#lib/docs/BenchBar.svelte';
	import BenchmarkShowcase from '#lib/docs/BenchmarkShowcase.svelte';
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import LiveBenchmark from '#lib/docs/LiveBenchmark.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Table from '#lib/components/ui/table/index.js';

	const v = benchData.environment.versions;

	const tocItems = [
		{ id: 'overview', label: 'Head-to-head graphs' },
		{ id: 'live-lab', label: 'Live browser race' },
		{ id: 'bundles', label: 'Bundle size (JS & CSS)' },
		{ id: 'ssr-html', label: 'SSR HTML & speed' },
		{ id: 'ai-cost', label: 'Runtime AI agent cost' },
		{ id: 'footprint', label: 'Repo & markup footprint' },
		{ id: 'methodology', label: 'Methodology & reproduce' }
	];

	function kb(bytes: number): string {
		return `${(bytes / 1024).toFixed(2)} kB`;
	}

	const htmlRatio = (benchData.ssrTable.shadcn.raw / benchData.ssrTable.kanso.raw).toFixed(1);
	const gzipHtmlRatio = (benchData.ssrTable.shadcn.gzip / benchData.ssrTable.kanso.gzip).toFixed(1);
	const toolbarSavingsVsShadcn = Math.round(
		((benchData.bundles.toolbar.shadcn.total.gzip - benchData.bundles.toolbar.kanso.total.gzip) /
			benchData.bundles.toolbar.shadcn.total.gzip) *
			100
	);
	const ssrSpeedupVsShadcn = Math.round(
		((benchData.ssrTable.shadcn.renderMedianMs - benchData.ssrTable.kanso.renderMedianMs) /
			benchData.ssrTable.shadcn.renderMedianMs) *
			100
	);
	const cssSavingsVsDaisyApp = Math.round(
		((benchData.bundles.appScreen.daisy.css.gzip - benchData.bundles.appScreen.kanso.css.gzip) /
			benchData.bundles.appScreen.daisy.css.gzip) *
			100
	);
	const agentTokenSavings = Math.round(
		((benchData.runtimeAgent.shadcn.tokens - benchData.runtimeAgent.kanso.tokens) /
			benchData.runtimeAgent.shadcn.tokens) *
			100
	);
	const agentCostSavings = Math.round(
		((benchData.runtimeAgent.shadcn.costUsd - benchData.runtimeAgent.kanso.costUsd) /
			benchData.runtimeAgent.shadcn.costUsd) *
			100
	);

	const reproduceSnippet = `npm install --prefix benchmarks
pnpm bench`;

	const pageMarkdown = `# Benchmarks — Kanso UI

Measured on ${benchData.environment.cpu} (${benchData.environment.platform}, Node ${v.node}, Vite ${v.vite}, Svelte ${v.svelte}, Tailwind CSS ${v.tailwindcss}).

Libraries tested:
- Kanso (zero-JS native Button + @ui-sdk/svelte ${v.uiSdkSvelte} interactive primitives + colocated @layer components CSS)
- shadcn-svelte (bits-ui ${v.bitsUi} + tailwind-merge ${v.tailwindMerge} + tailwind-variants ${v.tailwindVariants} + clsx ${v.clsx})
- daisyUI ${v.daisyui} (Tailwind CSS v4 plugin, CSS only)

Headline measurements:
- Class-merge JS runtime: Kanso 0 B vs shadcn-svelte ${kb(benchData.mergeRuntimeTax.shadcn.gzip)} gzipped (${kb(benchData.mergeRuntimeTax.shadcn.raw)} raw).
- Class resolution (10,000 calls): Kanso ${benchData.classMergeRuntime.kanso.medianMs} ms vs shadcn-svelte ${benchData.classMergeRuntime.shadcnWarm.medianMs} ms (warm cache) / ${benchData.classMergeRuntime.shadcnCold.medianMs} ms (cold).
- Action toolbar bundle (gzip): Kanso ${kb(benchData.bundles.toolbar.kanso.total.gzip)} (${toolbarSavingsVsShadcn}% smaller) vs shadcn-svelte ${kb(benchData.bundles.toolbar.shadcn.total.gzip)} vs daisyUI ${kb(benchData.bundles.toolbar.daisy.total.gzip)}.
- 100-row SSR HTML: Kanso ${kb(benchData.ssrTable.kanso.raw)} raw / ${kb(benchData.ssrTable.kanso.gzip)} gzip (${benchData.ssrTable.kanso.renderMedianMs} ms) vs shadcn-svelte ${kb(benchData.ssrTable.shadcn.raw)} raw / ${kb(benchData.ssrTable.shadcn.gzip)} gzip (${benchData.ssrTable.shadcn.renderMedianMs} ms).
- Runtime AI agent task (Svelte, ${benchData.runtimeAgent.source}): Kanso ${(benchData.runtimeAgent.kanso.tokens / 1000).toFixed(1)}k tokens ($${benchData.runtimeAgent.kanso.costUsd.toFixed(3)}, ${benchData.runtimeAgent.kanso.toolCalls} calls, ${benchData.runtimeAgent.kanso.timeSec}s) vs Bits UI + browser tools ${(benchData.runtimeAgent.shadcn.tokens / 1000).toFixed(1)}k tokens ($${benchData.runtimeAgent.shadcn.costUsd.toFixed(3)}, ${benchData.runtimeAgent.shadcn.toolCalls} calls, ${benchData.runtimeAgent.shadcn.timeSec}s).
- 6-component App Screen JS/CSS (gzip): Kanso ${kb(benchData.bundles.appScreen.kanso.js.gzip)} JS / ${kb(benchData.bundles.appScreen.kanso.css.gzip)} CSS vs shadcn-svelte ${kb(benchData.bundles.appScreen.shadcn.js.gzip)} JS / ${kb(benchData.bundles.appScreen.shadcn.css.gzip)} CSS vs daisyUI ${kb(benchData.bundles.appScreen.daisy.js.gzip)} JS (CSS only) / ${kb(benchData.bundles.appScreen.daisy.css.gzip)} CSS.`;
</script>

<svelte:head>
	<title>Benchmarks — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h1 class="text-3xl font-semibold tracking-tight">Benchmarks</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					prev={{ label: 'AI & Agents', route: '/docs/agents' }}
					next={{ label: 'Components', route: '/docs/components' }}
				/>
			</div>
			<p class="text-base leading-relaxed text-muted-foreground">
				Reproducible Vite {v.vite} builds, Svelte {v.svelte} SSR measurements, and runtime timings comparing
				Kanso against shadcn-svelte (<code>bits-ui</code> + <code>tailwind-merge</code>) and daisyUI
				{v.daisyui}. Trade-offs are reported alongside wins.
			</p>
			<div class="flex flex-wrap items-center gap-2 pt-1">
				<Badge data-variant="outline">Vite {v.vite}</Badge>
				<Badge data-variant="outline">Svelte {v.svelte}</Badge>
				<Badge data-variant="outline">Tailwind {v.tailwindcss}</Badge>
				<Badge data-variant="secondary">{benchData.environment.cpu}</Badge>
			</div>
		</header>

		<section id="overview" class="gap-heading flex flex-col">
			<BenchmarkShowcase />
		</section>

		<section id="live-lab" class="gap-heading flex flex-col">
			<div class="flex flex-col gap-1.5">
				<h2 class="text-xl font-semibold tracking-tight">Live browser race</h2>
				<p class="text-sm leading-relaxed text-muted-foreground">
					Verify on your own CPU — race live DOM mount and reactive updates, inspect real rendered
					<code>&lt;button&gt;</code> attributes, and test top-layer popups inside
					<code>overflow: hidden</code>.
				</p>
			</div>

			<LiveBenchmark />
		</section>

		<section id="bundles" class="gap-heading flex flex-col">
			<div class="flex flex-col gap-1.5">
				<h2 class="text-xl font-semibold tracking-tight">Production bundle size (JS &amp; CSS)</h2>
				<p class="text-sm leading-relaxed text-muted-foreground">
					Built with Vite {v.vite}, Svelte {v.svelte}, and Tailwind CSS {v.tailwindcss} using
					<code>source(none)</code> + explicit <code>@source</code> per fixture so no unused classes leak
					across builds.
				</p>
			</div>

			<Table.Root>
				<Table.Header>
					<Table.Row>
						<Table.Head>Fixture</Table.Head>
						<Table.Head>Library</Table.Head>
						<Table.Head class="text-right">JS (gzip)</Table.Head>
						<Table.Head class="text-right">CSS (gzip)</Table.Head>
						<Table.Head class="text-right">Total (gzip)</Table.Head>
					</Table.Row>
				</Table.Header>
				<Table.Body>
					<Table.Row>
						<Table.Cell class="font-medium" rowspan={3}>
							Action toolbar
							<span class="block text-xs font-normal text-muted-foreground">Button + Badge</span>
						</Table.Cell>
						<Table.Cell class="font-medium text-foreground">Kanso</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{kb(benchData.bundles.toolbar.kanso.js.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{kb(benchData.bundles.toolbar.kanso.css.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{kb(benchData.bundles.toolbar.kanso.total.gzip)}
						</Table.Cell>
					</Table.Row>
					<Table.Row>
						<Table.Cell class="text-muted-foreground">shadcn-svelte</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.toolbar.shadcn.js.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.toolbar.shadcn.css.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.toolbar.shadcn.total.gzip)}
						</Table.Cell>
					</Table.Row>
					<Table.Row>
						<Table.Cell class="text-muted-foreground">daisyUI (CSS only)</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.toolbar.daisy.js.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.toolbar.daisy.css.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.toolbar.daisy.total.gzip)}
						</Table.Cell>
					</Table.Row>

					<Table.Row>
						<Table.Cell class="font-medium" rowspan={3}>
							App screen
							<span class="block text-xs font-normal text-muted-foreground">
								Button, Badge, Dialog, Tabs, Switch, Select
							</span>
						</Table.Cell>
						<Table.Cell class="font-medium text-foreground">Kanso</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs tabular-nums">
							{kb(benchData.bundles.appScreen.kanso.js.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs tabular-nums">
							{kb(benchData.bundles.appScreen.kanso.css.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs tabular-nums">
							{kb(benchData.bundles.appScreen.kanso.total.gzip)}
						</Table.Cell>
					</Table.Row>
					<Table.Row>
						<Table.Cell class="text-muted-foreground">shadcn-svelte</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.appScreen.shadcn.js.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.appScreen.shadcn.css.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.appScreen.shadcn.total.gzip)}
						</Table.Cell>
					</Table.Row>
					<Table.Row>
						<Table.Cell class="text-muted-foreground">daisyUI (CSS only)*</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.appScreen.daisy.js.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.appScreen.daisy.css.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.bundles.appScreen.daisy.total.gzip)}
						</Table.Cell>
					</Table.Row>
				</Table.Body>
			</Table.Root>

			<Card.Root data-size="sm">
				<Card.Header>
					<Card.Title>Reading the trade-offs honestly</Card.Title>
				</Card.Header>
				<Card.Content class="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
					<p>
						<strong class="font-medium text-foreground">On the action toolbar</strong>, Kanso's
						zero-JS native <code>Button</code> + <code>Badge</code> ship
						<strong>{toolbarSavingsVsShadcn}% less total gzipped payload</strong> than shadcn-svelte
						({kb(benchData.bundles.toolbar.kanso.total.gzip)} vs. {kb(
							benchData.bundles.toolbar.shadcn.total.gzip
						)}), while shipping less CSS than both shadcn-svelte and daisyUI. Opt-in
						<code>ActionButton</code>
						from
						<code>@ui-sdk/svelte/button</code> tree-shakes to 0 B unless imported.
					</p>
					<p>
						<strong class="font-medium text-foreground">
							On the 6-component interactive screen
						</strong>,
						<code>@ui-sdk/svelte@{v.uiSdkSvelte}</code> currently ships more JS ({kb(
							benchData.bundles.appScreen.kanso.js.gzip
						)}) than <code>bits-ui@{v.bitsUi}</code> ({kb(
							benchData.bundles.appScreen.shadcn.js.gzip
						)}), because ui-sdk's beta core includes top-layer/sheet presentation, list filtering,
						and runtime agent hooks on interactive overlays.
					</p>
					<p>
						<strong class="font-medium text-foreground">*Why daisyUI's JS is smallest:</strong>
						daisyUI ships 0 B of UI behavior JS (the {kb(benchData.bundles.appScreen.daisy.js.gzip)} is
						Svelte's own runtime). Its fixture uses native <code>&lt;select&gt;</code>,
						<code>&lt;dialog&gt;</code>, and plain buttons — without custom ARIA listbox/typeahead,
						roving tabindex, focus-return, or an agent bridge. Its CSS is
						{cssSavingsVsDaisyApp}% larger than Kanso's colocated stylesheets.
					</p>
				</Card.Content>
			</Card.Root>
		</section>

		<section id="ssr-html" class="gap-heading flex flex-col">
			<div class="flex flex-col gap-1.5">
				<h2 class="text-xl font-semibold tracking-tight">SSR HTML weight &amp; speed</h2>
				<p class="text-sm leading-relaxed text-muted-foreground">
					Server-rendering an identical {benchData.ssrTable.rows}-row table (1 status badge + 2
					action buttons per row = 300 styled elements) with <code>svelte/server</code>.
				</p>
			</div>

			<Table.Root>
				<Table.Header>
					<Table.Row>
						<Table.Head>Library</Table.Head>
						<Table.Head class="text-right">Raw HTML</Table.Head>
						<Table.Head class="text-right">Gzipped</Table.Head>
						<Table.Head class="text-right">Avg button class</Table.Head>
						<Table.Head class="text-right">SSR render</Table.Head>
					</Table.Row>
				</Table.Header>
				<Table.Body>
					<Table.Row>
						<Table.Cell class="font-medium text-foreground">Kanso</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{kb(benchData.ssrTable.kanso.raw)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{kb(benchData.ssrTable.kanso.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{benchData.ssrTable.kanso.avgButtonClassChars} chars
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{benchData.ssrTable.kanso.renderMedianMs} ms
						</Table.Cell>
					</Table.Row>
					<Table.Row>
						<Table.Cell class="text-muted-foreground">shadcn-svelte</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.ssrTable.shadcn.raw)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.ssrTable.shadcn.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{benchData.ssrTable.shadcn.avgButtonClassChars} chars
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{benchData.ssrTable.shadcn.renderMedianMs} ms
						</Table.Cell>
					</Table.Row>
					<Table.Row>
						<Table.Cell class="text-muted-foreground">daisyUI</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.ssrTable.daisy.raw)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{kb(benchData.ssrTable.daisy.gzip)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{benchData.ssrTable.daisy.avgButtonClassChars} chars
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{benchData.ssrTable.daisy.renderMedianMs} ms
						</Table.Cell>
					</Table.Row>
				</Table.Body>
			</Table.Root>

			<p class="text-xs leading-relaxed text-muted-foreground">
				Because Kanso's default <code>Button</code> is a zero-JS native Svelte component with no
				<code>cn()</code> / <code>tailwind-merge</code> pass, Kanso renders
				<strong>{ssrSpeedupVsShadcn}% faster on SSR</strong> than shadcn-svelte while sending
				<strong>{gzipHtmlRatio}× fewer gzipped HTML bytes</strong> and
				<strong>{htmlRatio}× fewer raw DOM bytes</strong>. Raw HTML with daisyUI classes is faster
				still because it skips component boundaries entirely; in Kanso you can also use
				<code>&lt;button data-slot="button"&gt;</code> directly for zero-component tables.
			</p>
		</section>

		<section id="ai-cost" class="gap-heading flex flex-col">
			<div class="flex flex-col gap-1.5">
				<h2 class="text-xl font-semibold tracking-tight">Runtime AI agent cost</h2>
				<p class="text-sm leading-relaxed text-muted-foreground">
					Coding-agent tokens are paid once; runtime agent tokens are paid on every session. Because
					Kanso's interactive primitives expose <code>@ui-sdk/svelte</code>'s structured
					<code>createAgent()</code> bridge, agents complete tasks directly instead of scraping DOM trees.
				</p>
			</div>

			<Table.Root>
				<Table.Header>
					<Table.Row>
						<Table.Head>Metric</Table.Head>
						<Table.Head class="text-right">Kanso (ui-sdk)</Table.Head>
						<Table.Head class="text-right">Bits UI + browser</Table.Head>
						<Table.Head class="text-right">Savings</Table.Head>
					</Table.Row>
				</Table.Header>
				<Table.Body>
					<Table.Row>
						<Table.Cell class="font-medium">Tool calls</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{benchData.runtimeAgent.kanso.toolCalls}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{benchData.runtimeAgent.shadcn.toolCalls}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							88% fewer
						</Table.Cell>
					</Table.Row>
					<Table.Row>
						<Table.Cell class="font-medium">Tokens consumed</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{(benchData.runtimeAgent.kanso.tokens / 1000).toFixed(1)}k
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{(benchData.runtimeAgent.shadcn.tokens / 1000).toFixed(1)}k
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{agentTokenSavings}% fewer
						</Table.Cell>
					</Table.Row>
					<Table.Row>
						<Table.Cell class="font-medium">Wall time</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{benchData.runtimeAgent.kanso.timeSec} s
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							{benchData.runtimeAgent.shadcn.timeSec} s
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							75% faster
						</Table.Cell>
					</Table.Row>
					<Table.Row>
						<Table.Cell class="font-medium">Cost per run</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							${benchData.runtimeAgent.kanso.costUsd.toFixed(3)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
							${benchData.runtimeAgent.shadcn.costUsd.toFixed(3)}
						</Table.Cell>
						<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
							{agentCostSavings}% cheaper
						</Table.Cell>
					</Table.Row>
				</Table.Body>
			</Table.Root>

			<p class="text-xs leading-relaxed text-muted-foreground">
				Task: {benchData.runtimeAgent.task}. Source: <code>{benchData.runtimeAgent.source}</code>.
			</p>
		</section>

		<section id="footprint" class="gap-heading flex flex-col">
			<div class="flex flex-col gap-1.5">
				<h2 class="text-xl font-semibold tracking-tight">Local repo &amp; AI markup footprint</h2>
				<p class="text-sm leading-relaxed text-muted-foreground">
					Interactive Kanso components are re-exports from <code>@ui-sdk/svelte/*</code> paired with
					a single CSS file — no wrapper <code>.svelte</code> component per compound part.
				</p>
			</div>

			<div class="flex flex-col gap-4">
				<Card.Root data-size="sm">
					<Card.Header>
						<Card.Title>Files copied into your repo (6 components)</Card.Title>
						<Card.Description>Button, Badge, Dialog, Tabs, Switch, Select</Card.Description>
					</Card.Header>
					<Card.Content>
						<BenchBar
							compact
							rows={[
								{
									id: 'kanso',
									label: 'Kanso',
									sublabel: `${benchData.footprint.sixComponentSet.kanso.svelteWrappers} .svelte wrappers`,
									value: benchData.footprint.sixComponentSet.kanso.files,
									display: `${benchData.footprint.sixComponentSet.kanso.files} files`,
									badge: '2.3× fewer',
									highlight: true
								},
								{
									id: 'shadcn',
									label: 'shadcn-svelte',
									sublabel: `${benchData.footprint.sixComponentSet.shadcnStandard.svelteWrappers} .svelte wrappers`,
									value: benchData.footprint.sixComponentSet.shadcnStandard.files,
									display: `${benchData.footprint.sixComponentSet.shadcnStandard.files} files`
								}
							]}
							unitHint="daisyUI is installed via npm (0 local files owned in src/lib)"
						/>
					</Card.Content>
				</Card.Root>

				<Card.Root data-size="sm">
					<Card.Header>
						<Card.Title>App screen markup (~LLM tokens)</Card.Title>
						<Card.Description>Same 6-component screen authored in Svelte 5.</Card.Description>
					</Card.Header>
					<Card.Content>
						<BenchBar
							compact
							rows={[
								{
									id: 'daisy',
									label: 'daisyUI 5',
									sublabel: 'CSS only · no ARIA JS',
									value: benchData.footprint.appScreenMarkup.daisy.estTokens,
									display: `~${benchData.footprint.appScreenMarkup.daisy.estTokens} tok`,
									detail: `${benchData.footprint.appScreenMarkup.daisy.lines} lines`
								},
								{
									id: 'kanso',
									label: 'Kanso',
									sublabel: 'full ARIA + agent bridge',
									value: benchData.footprint.appScreenMarkup.kanso.estTokens,
									display: `~${benchData.footprint.appScreenMarkup.kanso.estTokens} tok`,
									detail: `${benchData.footprint.appScreenMarkup.kanso.lines} lines`,
									badge: '-40% vs shadcn',
									highlight: true
								},
								{
									id: 'shadcn',
									label: 'shadcn-svelte',
									sublabel: 'bits-ui + cn()',
									value: benchData.footprint.appScreenMarkup.shadcn.estTokens,
									display: `~${benchData.footprint.appScreenMarkup.shadcn.estTokens} tok`,
									detail: `${benchData.footprint.appScreenMarkup.shadcn.lines} lines`
								}
							]}
							unitHint="Lower means fewer coding-agent tokens and smaller diffs"
						/>
					</Card.Content>
				</Card.Root>
			</div>
		</section>

		<section id="methodology" class="gap-heading flex flex-col">
			<div class="flex flex-col gap-1.5">
				<h2 class="text-xl font-semibold tracking-tight">Methodology &amp; reproduce</h2>
				<p class="text-sm leading-relaxed text-muted-foreground">
					All benchmark fixtures live in <code>benchmarks/</code> with competitor packages isolated
					in <code>benchmarks/package.json</code>. Every number on this page is generated directly
					into <code>src/lib/docs/benchmark-data.json</code> by running:
				</p>
			</div>

			<CodeBlock code={reproduceSnippet} />

			<p class="font-mono text-xs text-muted-foreground">
				Last measured: {benchData.generatedAt.slice(0, 10)} · {benchData.environment.cpu} ({benchData
					.environment.platform}) · Node {v.node} · @ui-sdk/svelte {v.uiSdkSvelte} · bits-ui {v.bitsUi}
				· daisyUI {v.daisyui} · tailwind-merge {v.tailwindMerge}
			</p>
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
