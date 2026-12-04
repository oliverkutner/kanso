<script lang="ts">
	import { onMount } from 'svelte';
	import { createAgent } from '@ui-sdk/svelte/agent';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import SparklesIcon from '@lucide/svelte/icons/sparkles';

	let agent: ReturnType<typeof createAgent> | null = null;
	let discoveredCount = $state(0);
	let lastLog = $state('Select an agent plan to drive the live blocks on this page.');

	onMount(() => {
		agent = createAgent();
		discoveredCount = agent.snapshot().filter((e) => !e.offPage && e.component !== 'more').length;
	});

	async function runPlan(
		title: string,
		steps: Array<{ ref: string; action: string; args?: unknown[] }>
	) {
		if (!agent) return;
		const started = performance.now();
		const res = await agent.act({ steps });
		const elapsed = Math.round(performance.now() - started);
		discoveredCount = agent.snapshot().filter((e) => !e.offPage && e.component !== 'more').length;
		lastLog = res.ok
			? `Completed "${title}" in 1 act() call (${steps.length} steps, ${elapsed}ms).`
			: `Stopped "${title}": ${res.error?.message ?? 'Unknown error'}`;
	}
</script>

<Card.Root>
	<Card.Header class="gap-3">
		<div class="flex flex-wrap items-center justify-between gap-2">
			<div class="flex items-center gap-2">
				<SparklesIcon class="h-4 w-4 text-foreground" aria-hidden="true" />
				<Card.Title>In-App AI Action Bar</Card.Title>
			</div>
			<Badge data-variant="outline" class="font-mono">
				{discoveredCount} live controls
			</Badge>
		</div>
		<Card.Description>
			Drives the Analytics Chart and Workspaces Table below through @ui-sdk/svelte/agent — no DOM
			scraping, no selectors.
		</Card.Description>
	</Card.Header>

	<Card.Content class="flex flex-col gap-4">
		<div class="flex flex-wrap gap-2">
			<Button
				data-variant="outline"
				data-size="sm"
				onclick={() =>
					runPlan('Switch analytics to 90d', [
						{ ref: 'Analytics timeframe', action: 'setValue', args: ['90d'] }
					])}
			>
				Switch chart to 90d
			</Button>
			<Button
				data-variant="outline"
				data-size="sm"
				onclick={() =>
					runPlan('Filter paused workspaces', [
						{ ref: 'Status filter', action: 'setValue', args: ['Paused'] }
					])}
			>
				Filter Paused rows
			</Button>
			<Button
				data-size="sm"
				onclick={() =>
					runPlan('Provision Tokyo Edge', [
						{ ref: 'Status filter', action: 'setValue', args: ['All statuses'] },
						{ ref: 'New workspace', action: 'open' },
						{ ref: 'Workspace name', action: 'setValue', args: ['Tokyo Edge'] },
						{ ref: 'Save workspace', action: 'press' }
					])}
			>
				Create "Tokyo Edge" workspace
			</Button>
		</div>

		<p
			class="rounded-md border border-border bg-muted/40 px-3.5 py-2.5 font-mono text-xs text-muted-foreground"
		>
			{lastLog}
		</p>
	</Card.Content>
</Card.Root>
