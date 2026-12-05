<script lang="ts">
	import { tick } from 'svelte';
	import benchData from '#lib/docs/benchmark-data.json';
	import BenchBar from '#lib/docs/BenchBar.svelte';
	import ShadcnBenchButton from '#lib/docs/ShadcnBenchButton.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as Popover from '#lib/components/ui/popover/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import PlayIcon from '@lucide/svelte/icons/play';

	type Mode = 'idle' | 'kanso' | 'shadcn' | 'daisy';
	type BtnVariant = 'default' | 'outline' | 'secondary' | 'destructive';

	interface LiveRow {
		mountMs: number;
		toggleMs: number;
		avgClassChars: number;
		totalClassBytes: number;
	}

	interface LiveResult {
		count: number;
		toggles: number;
		kanso: LiveRow;
		shadcn: LiveRow;
		daisy: LiveRow;
	}

	const COUNTS = [250, 500, 1000] as const;
	const TOGGLES = 12;
	const VARIANTS: BtnVariant[] = ['default', 'outline', 'secondary', 'destructive'];
	const DAISY_MAP: Record<BtnVariant, string> = {
		default: 'btn-primary',
		outline: 'btn-outline',
		secondary: 'btn-secondary',
		destructive: 'btn-error'
	};

	let count = $state<number>(500);
	let mode = $state<Mode>('idle');
	let cycle = $state(0);
	let running = $state(false);
	let statusText = $state('');
	let result = $state<LiveResult | null>(null);
	let stageEl = $state<HTMLDivElement>();

	let rowCount = $state<number>(100);
	const ROW_COUNTS = [10, 50, 100, 500] as const;

	const items = $derived(
		Array.from({ length: count }, (_, i) => ({
			id: `b-${i}`,
			variant: VARIANTS[(i + cycle) % VARIANTS.length],
			override: (i + cycle) % 2 === 0 ? 'uppercase px-4' : 'px-3'
		}))
	);

	function nextFrame(): Promise<void> {
		return new Promise((resolve) =>
			requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
		);
	}

	async function measureMode(targetMode: Exclude<Mode, 'idle'>): Promise<LiveRow> {
		mode = 'idle';
		cycle = 0;
		await tick();
		await nextFrame();

		const tMount = performance.now();
		mode = targetMode;
		await tick();
		await nextFrame();
		const mountMs = Number((performance.now() - tMount).toFixed(1));

		const buttons = stageEl ? Array.from(stageEl.querySelectorAll('button')) : [];
		const totalClassBytes = buttons.reduce((sum, el) => sum + el.className.length, 0);
		const avgClassChars = buttons.length > 0 ? Math.round(totalClassBytes / buttons.length) : 0;

		const tToggle = performance.now();
		for (let step = 1; step <= TOGGLES; step++) {
			cycle = step;
			await tick();
		}
		await nextFrame();
		const toggleMs = Number((performance.now() - tToggle).toFixed(1));

		mode = 'idle';
		await tick();
		return { mountMs, toggleMs, avgClassChars, totalClassBytes };
	}

	async function runBenchmark() {
		if (running) return;
		running = true;
		try {
			statusText = '1/3 Measuring Kanso (zero-JS Button + CSS)...';
			const kanso = await measureMode('kanso');
			statusText = '2/3 Measuring utility-class wrapper (cn pattern)...';
			const shadcn = await measureMode('shadcn');
			statusText = '3/3 Measuring plain HTML baseline (daisyUI classes)...';
			const daisy = await measureMode('daisy');
			result = { count, toggles: TOGGLES, kanso, shadcn, daisy };
		} finally {
			mode = 'idle';
			statusText = '';
			running = false;
		}
	}

	function kb(bytes: number): string {
		return `${(bytes / 1024).toFixed(1)} kB`;
	}

	const liveSpeedup = $derived(
		result && result.kanso.toggleMs > 0
			? (result.shadcn.toggleMs / result.kanso.toggleMs).toFixed(1)
			: null
	);

	const liveDomRatio = $derived(
		result && result.kanso.totalClassBytes > 0
			? Math.round(result.shadcn.totalClassBytes / result.kanso.totalClassBytes)
			: null
	);

	const scaledHtml = $derived({
		kanso: Math.round((benchData.ssrTable.kanso.raw / benchData.ssrTable.rows) * rowCount),
		shadcn: Math.round((benchData.ssrTable.shadcn.raw / benchData.ssrTable.rows) * rowCount),
		daisy: Math.round((benchData.ssrTable.daisy.raw / benchData.ssrTable.rows) * rowCount)
	});
</script>

<Tabs.Root defaultValue="speed" class="w-full">
	<div class="kanso-no-scrollbar overflow-x-auto">
		<Tabs.List
			aria-label="Interactive benchmark lab"
			data-variant="underline"
			class="w-max min-w-full whitespace-nowrap"
		>
			<Tabs.Tab value="speed" class="shrink-0">Live speed race</Tabs.Tab>
			<Tabs.Tab value="dom" class="shrink-0">DOM attribute weight</Tabs.Tab>
			<Tabs.Tab value="toplayer" class="shrink-0">Top-layer vs. clipping</Tabs.Tab>
			<Tabs.Indicator />
		</Tabs.List>
	</div>

	<Tabs.Panel value="speed" class="pt-4">
		<Card.Root>
			<Card.Header>
				<Card.Title>Run live race in your browser</Card.Title>
				<Card.Description>
					Mounts {count.toLocaleString()} live buttons and toggles variants plus utility overrides
					{TOGGLES} times, measuring real Svelte DOM commits and browser paint frames on your CPU.
				</Card.Description>
			</Card.Header>
			<Card.Content class="flex flex-col gap-5">
				<div class="flex flex-wrap items-center justify-between gap-3">
					<div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Button count">
						{#each COUNTS as n (n)}
							<Button
								data-variant={count === n ? 'default' : 'outline'}
								data-size="sm"
								disabled={running}
								onclick={() => (count = n)}
							>
								{n.toLocaleString()} buttons
							</Button>
						{/each}
					</div>

					<Button data-size="sm" pending={running} onclick={runBenchmark}>
						<PlayIcon class="h-3.5 w-3.5" aria-hidden="true" />
						<span>{running ? 'Racing...' : 'Run live race'}</span>
					</Button>
				</div>

				{#if running && statusText}
					<div
						role="status"
						class="flex items-center justify-between border border-border bg-muted/40 px-4 py-3 font-mono text-xs text-foreground"
					>
						<span>{statusText}</span>
						<span class="text-muted-foreground">{count.toLocaleString()} nodes</span>
					</div>
				{/if}

				{#if result}
					<div
						class="flex flex-wrap items-center justify-between gap-2 border border-border bg-muted/30 px-4 py-3"
					>
						<p class="text-sm text-foreground">
							<strong class="font-semibold">Measured on your browser:</strong>
							Kanso committed {result.toggles}× reactive updates across
							{result.count.toLocaleString()} buttons in
							<span class="font-mono font-semibold">{result.kanso.toggleMs} ms</span>
							{#if liveSpeedup && Number(liveSpeedup) > 1}
								(<span class="font-mono font-semibold">{liveSpeedup}× faster</span> than utility-class
								merging)
							{/if}
							{#if liveDomRatio}
								with <span class="font-mono font-semibold">{liveDomRatio}× smaller</span> DOM class attributes.
							{/if}
						</p>
						{#if liveDomRatio}
							<Badge data-variant="default" class="font-mono text-xs tabular-nums">
								{liveDomRatio}× leaner DOM
							</Badge>
						{/if}
					</div>

					<div class="flex flex-col gap-6">
						<div class="flex flex-col gap-2.5">
							<p
								class="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase"
							>
								{result.toggles}× reactive variant + class toggle
							</p>
							<BenchBar
								compact
								rows={[
									{
										id: 'kanso',
										label: 'Kanso',
										sublabel: 'zero-JS Button + CSS',
										value: result.kanso.toggleMs,
										display: `${result.kanso.toggleMs} ms`,
										detail: `mount ${result.kanso.mountMs} ms`,
										badge:
											liveSpeedup && Number(liveSpeedup) > 1 ? `${liveSpeedup}× faster` : undefined,
										highlight: true
									},
									{
										id: 'daisy',
										label: 'Plain HTML',
										sublabel: 'daisyUI classes',
										value: result.daisy.toggleMs,
										display: `${result.daisy.toggleMs} ms`,
										detail: `mount ${result.daisy.mountMs} ms`
									},
									{
										id: 'shadcn',
										label: 'Utility wrapper',
										sublabel: 'cn() class merging',
										value: result.shadcn.toggleMs,
										display: `${result.shadcn.toggleMs} ms`,
										detail: `mount ${result.shadcn.mountMs} ms`
									}
								]}
								unitHint="Lower is better · includes Svelte tick() + browser paint"
							/>
						</div>

						<div class="flex flex-col gap-2.5">
							<p
								class="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase"
							>
								Live DOM class attribute bytes ({result.count.toLocaleString()} nodes)
							</p>
							<BenchBar
								compact
								rows={[
									{
										id: 'kanso',
										label: 'Kanso',
										sublabel: 'data-variant + override',
										value: result.kanso.totalClassBytes,
										display: kb(result.kanso.totalClassBytes),
										detail: `${result.kanso.avgClassChars} chars/btn`,
										badge: liveDomRatio ? `${liveDomRatio}× leaner` : undefined,
										highlight: true
									},
									{
										id: 'daisy',
										label: 'daisyUI classes',
										sublabel: 'btn + modifiers',
										value: result.daisy.totalClassBytes,
										display: kb(result.daisy.totalClassBytes),
										detail: `${result.daisy.avgClassChars} chars/btn`
									},
									{
										id: 'shadcn',
										label: 'Utility wrapper',
										sublabel: 'merged Tailwind list',
										value: result.shadcn.totalClassBytes,
										display: kb(result.shadcn.totalClassBytes),
										detail: `${result.shadcn.avgClassChars} chars/btn`
									}
								]}
								unitHint="Measured directly from element.className on the mounted DOM nodes"
							/>
						</div>
					</div>

					<Table.Root>
						<Table.Header>
							<Table.Row>
								<Table.Head>Stack</Table.Head>
								<Table.Head class="text-right">Mount ({result.count})</Table.Head>
								<Table.Head class="text-right">{result.toggles}× Toggle</Table.Head>
								<Table.Head class="text-right">Avg class len</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							<Table.Row>
								<Table.Cell class="font-medium text-foreground">Kanso</Table.Cell>
								<Table.Cell class="text-right font-mono text-xs tabular-nums">
									{result.kanso.mountMs} ms
								</Table.Cell>
								<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
									{result.kanso.toggleMs} ms
								</Table.Cell>
								<Table.Cell class="text-right font-mono text-xs font-semibold tabular-nums">
									{result.kanso.avgClassChars} chars
								</Table.Cell>
							</Table.Row>
							<Table.Row>
								<Table.Cell class="text-muted-foreground">Utility-class wrapper</Table.Cell>
								<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
									{result.shadcn.mountMs} ms
								</Table.Cell>
								<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
									{result.shadcn.toggleMs} ms
								</Table.Cell>
								<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
									{result.shadcn.avgClassChars} chars
								</Table.Cell>
							</Table.Row>
							<Table.Row>
								<Table.Cell class="text-muted-foreground">Plain HTML / daisyUI</Table.Cell>
								<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
									{result.daisy.mountMs} ms
								</Table.Cell>
								<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
									{result.daisy.toggleMs} ms
								</Table.Cell>
								<Table.Cell class="text-right font-mono text-xs text-muted-foreground tabular-nums">
									{result.daisy.avgClassChars} chars
								</Table.Cell>
							</Table.Row>
						</Table.Body>
					</Table.Root>
				{:else if !running}
					<div
						class="flex flex-col items-center justify-center gap-1.5 border border-dashed border-border bg-muted/20 px-4 py-8 text-center"
					>
						<p class="text-sm font-medium text-foreground">
							Ready to race {count.toLocaleString()} live buttons
						</p>
						<p class="text-xs text-muted-foreground">
							Click <strong>Run live race</strong> to measure mount, 12× reactive variant switches, and
							live DOM class weight on this machine.
						</p>
					</div>
				{/if}

				<p class="text-xs leading-relaxed text-muted-foreground">
					Note: To keep Kanso's app dependencies free of <code>tailwind-merge</code>, this
					in-browser test uses a lighter conflict resolver for the wrapper column. Real
					<code>tailwind-merge@{benchData.environment.versions.tailwindMerge}</code> +
					<code>tailwind-variants@{benchData.environment.versions.tailwindVariants}</code> timings are
					reported in the verified CLI suite above.
				</p>

				<!-- Visually clipped off-screen stage that still performs real layout and DOM mutations. -->
				<div
					bind:this={stageEl}
					aria-hidden="true"
					class="pointer-events-none fixed top-0 -left-[9999px] h-64 w-64 overflow-hidden opacity-0"
				>
					{#if mode === 'kanso'}
						{#each items as item (item.id)}
							<Button data-variant={item.variant} data-size="sm" class={item.override}>
								Action
							</Button>
						{/each}
					{:else if mode === 'shadcn'}
						{#each items as item (item.id)}
							<ShadcnBenchButton variant={item.variant} size="sm" class={item.override}>
								Action
							</ShadcnBenchButton>
						{/each}
					{:else if mode === 'daisy'}
						{#each items as item (item.id)}
							<button type="button" class="btn btn-sm {DAISY_MAP[item.variant]} {item.override}">
								Action
							</button>
						{/each}
					{/if}
				</div>
			</Card.Content>
		</Card.Root>
	</Tabs.Panel>

	<Tabs.Panel value="dom" class="pt-4">
		<Card.Root>
			<Card.Header>
				<Card.Title>Rendered HTML weight by table size</Card.Title>
				<Card.Description>
					Each row renders 1 status badge and 2 action buttons, scaled from real
					<code>svelte/server</code> output.
				</Card.Description>
			</Card.Header>
			<Card.Content class="flex flex-col gap-5">
				<div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Table row count">
					{#each ROW_COUNTS as n (n)}
						<Button
							data-variant={rowCount === n ? 'default' : 'outline'}
							data-size="sm"
							onclick={() => (rowCount = n)}
						>
							{n} rows
						</Button>
					{/each}
				</div>

				<BenchBar
					rows={[
						{
							id: 'kanso',
							label: 'Kanso',
							sublabel: `${benchData.ssrTable.kanso.avgButtonClassChars} chars/btn class`,
							value: scaledHtml.kanso,
							display: kb(scaledHtml.kanso),
							badge: '4.8× leaner',
							highlight: true
						},
						{
							id: 'daisy',
							label: 'daisyUI 5',
							sublabel: `${benchData.ssrTable.daisy.avgButtonClassChars} chars/btn · CSS only`,
							value: scaledHtml.daisy,
							display: kb(scaledHtml.daisy)
						},
						{
							id: 'shadcn',
							label: 'shadcn-svelte',
							sublabel: `${benchData.ssrTable.shadcn.avgButtonClassChars} chars/btn class`,
							value: scaledHtml.shadcn,
							display: kb(scaledHtml.shadcn)
						}
					]}
					unitHint="Uncompressed SSR HTML payload · lower means smaller DOM and cleaner DevTools"
				/>

				<div class="flex flex-col gap-2">
					<p class="text-xs font-medium text-muted-foreground">
						Actual rendered &lt;button&gt; tag
					</p>
					<div class="grid gap-2 text-xs">
						<div class="border border-border bg-muted/40 p-3">
							<div class="mb-1 flex items-center justify-between">
								<span class="font-medium text-foreground">Kanso</span>
								<Badge data-variant="outline">
									{benchData.ssrTable.kanso.sampleButtonTag.length} chars
								</Badge>
							</div>
							<pre class="overflow-x-auto font-mono text-[11px] text-foreground">{benchData.ssrTable
									.kanso.sampleButtonTag}</pre>
						</div>
						<div class="border border-border bg-muted/40 p-3">
							<div class="mb-1 flex items-center justify-between">
								<span class="font-medium text-muted-foreground">shadcn-svelte</span>
								<Badge data-variant="outline">
									{benchData.ssrTable.shadcn.sampleButtonTag.length} chars
								</Badge>
							</div>
							<pre
								class="overflow-x-auto font-mono text-[11px] break-all whitespace-pre-wrap text-muted-foreground">{benchData
									.ssrTable.shadcn.sampleButtonTag}</pre>
						</div>
					</div>
				</div>
			</Card.Content>
		</Card.Root>
	</Tabs.Panel>

	<Tabs.Panel value="toplayer" class="pt-4">
		<Card.Root>
			<Card.Header>
				<Card.Title>Interactive popups inside overflow: hidden</Card.Title>
				<Card.Description>
					Why CSS-only libraries (daisyUI) still need a behavior layer: Kanso's popups promote to
					the browser top layer without portals, trapping focus and returning it on Escape.
				</Card.Description>
			</Card.Header>
			<Card.Content class="flex flex-col gap-4">
				<div
					class="relative isolate z-0 flex flex-wrap items-center gap-3 overflow-hidden border border-dashed border-border bg-muted/30 p-4"
				>
					<span class="font-mono text-xs text-muted-foreground">
						overflow-hidden · isolate · z-0
					</span>
					<div class="flex flex-wrap items-center gap-2">
						<Popover.Root>
							<Popover.Trigger data-variant="outline" data-size="sm">Open Popover</Popover.Trigger>
							<Popover.Content class="w-64">
								<Popover.Title>Zero portals</Popover.Title>
								<Popover.Description>
									Rendered in place, promoted to the browser top layer so
									<code>overflow: hidden</code> never clips it.
								</Popover.Description>
								<div class="flex justify-end pt-2">
									<Popover.Close data-size="sm">Close</Popover.Close>
								</div>
							</Popover.Content>
						</Popover.Root>

						<Dialog.Root>
							<Dialog.Trigger data-size="sm">Open Dialog</Dialog.Trigger>
							<Dialog.Backdrop />
							<Dialog.Content>
								<div class="flex flex-col gap-1.5">
									<Dialog.Title>Accessible modal, zero portals</Dialog.Title>
									<Dialog.Description>
										Focus traps inside, Escape dismisses, and focus returns to the trigger.
									</Dialog.Description>
								</div>
								<div class="flex justify-end">
									<Dialog.Close>Done</Dialog.Close>
								</div>
							</Dialog.Content>
						</Dialog.Root>
					</div>
				</div>
			</Card.Content>
		</Card.Root>
	</Tabs.Panel>
</Tabs.Root>
