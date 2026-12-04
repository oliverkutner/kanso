<script lang="ts">
	import { onMount } from 'svelte';
	import { createAgent } from '@ui-sdk/svelte/agent';
	import AnalyticsChartBlock from '#lib/blocks/AnalyticsChartBlock.svelte';
	import CrudTableBlock from '#lib/blocks/CrudTableBlock.svelte';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import BarChart3Icon from '@lucide/svelte/icons/bar-chart-3';
	import BotIcon from '@lucide/svelte/icons/bot';
	import LayersIcon from '@lucide/svelte/icons/layers';
	import LayoutDashboardIcon from '@lucide/svelte/icons/layout-dashboard';
	import SparklesIcon from '@lucide/svelte/icons/sparkles';

	let agent: ReturnType<typeof createAgent> | null = null;
	let activeNav = $state('Overview');
	let agentStatus = $state('Ready — click any agent plan to operate this dashboard live.');

	const sidebarNav = [
		{ label: 'Overview', icon: LayoutDashboardIcon },
		{ label: 'Analytics', icon: BarChart3Icon },
		{ label: 'Workspaces', icon: LayersIcon },
		{ label: 'Agents', icon: BotIcon }
	] as const;

	const kpis = [
		{ label: 'Agent Actions', value: '13,830', delta: '+86%' },
		{ label: 'Token Reduction', value: '91%', delta: 'vs DOM tools' },
		{ label: 'Avg Run Time', value: '13s', delta: '-75%' },
		{ label: 'Cost per Task', value: '$0.022', delta: '-82%' }
	];

	onMount(() => {
		agent = createAgent();
	});

	async function runAgent(
		title: string,
		steps: Array<{ ref: string; action: string; args?: unknown[] }>
	) {
		if (!agent) return;
		const t0 = performance.now();
		const res = await agent.act({ steps });
		const ms = Math.round(performance.now() - t0);
		agentStatus = res.ok
			? `Executed "${title}" in 1 act() call (${steps.length} steps, ${ms}ms).`
			: `Stopped "${title}": ${res.error?.message ?? 'Unknown error'}`;
	}
</script>

<div class="grid min-h-[720px] grid-cols-1 bg-background lg:grid-cols-[220px_minmax(0,1fr)]">
	<aside
		aria-label="Workspace sidebar"
		class="hidden flex-col justify-between border-r border-border bg-sidebar p-4 lg:flex"
	>
		<div class="flex flex-col gap-5">
			<div class="flex items-center justify-between px-2">
				<span class="text-sm font-semibold tracking-tight text-sidebar-foreground">Kanso Ops</span>
				<Badge data-variant="outline" class="font-mono text-[10px]">v1</Badge>
			</div>

			<nav class="flex flex-col gap-0.5">
				{#each sidebarNav as item (item.label)}
					{@const Icon = item.icon}
					<button
						type="button"
						onclick={() => (activeNav = item.label)}
						class={[
							'flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[13px] font-medium transition-colors',
							activeNav === item.label
								? 'bg-secondary text-foreground'
								: 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
						]}
					>
						<Icon class="h-4 w-4 shrink-0" aria-hidden="true" />
						<span>{item.label}</span>
					</button>
				{/each}
			</nav>
		</div>

		<div class="flex items-center gap-2.5 border-t border-sidebar-border pt-4">
			<Avatar.Root data-size="sm" role="img" aria-label="Ada Lovelace">
				<Avatar.Fallback>AL</Avatar.Fallback>
			</Avatar.Root>
			<div class="min-w-0">
				<p class="truncate text-xs font-medium text-foreground">Ada Lovelace</p>
				<p class="truncate font-mono text-[11px] text-muted-foreground">ada@kanso.dev</p>
			</div>
		</div>
	</aside>

	<div class="flex min-w-0 flex-col">
		<div
			class="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-3.5"
		>
			<div class="flex items-center gap-2.5">
				<span class="text-sm font-medium text-foreground">{activeNav}</span>
				<span class="text-muted-foreground">/</span>
				<span class="font-mono text-xs text-muted-foreground">createAgent() live</span>
			</div>

			<div class="flex flex-wrap items-center gap-2">
				<Button
					data-variant="outline"
					data-size="sm"
					onclick={() =>
						runAgent('Switch chart to 90d', [
							{ ref: 'Analytics timeframe', action: 'setValue', args: ['90d'] }
						])}
				>
					<SparklesIcon class="h-3.5 w-3.5" aria-hidden="true" />
					<span>90d view</span>
				</Button>
				<Button
					data-variant="outline"
					data-size="sm"
					onclick={() =>
						runAgent('Filter Paused workspaces', [
							{ ref: 'Status filter', action: 'setValue', args: ['Paused'] }
						])}
				>
					Filter Paused
				</Button>
				<Button
					data-size="sm"
					onclick={() =>
						runAgent('Create Tokyo Edge', [
							{ ref: 'Status filter', action: 'setValue', args: ['All statuses'] },
							{ ref: 'New workspace', action: 'open' },
							{ ref: 'Workspace name', action: 'setValue', args: ['Tokyo Edge'] },
							{ ref: 'Save workspace', action: 'press' }
						])}
				>
					Agent: Create Workspace
				</Button>
			</div>
		</div>

		<div class="flex flex-col gap-6 p-6">
			<p
				class="rounded-md border border-border bg-muted/40 px-3.5 py-2 font-mono text-xs text-muted-foreground"
			>
				{agentStatus}
			</p>

			<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{#each kpis as kpi (kpi.label)}
					<Card.Root data-size="sm">
						<Card.Header class="gap-1.5">
							<div class="flex items-center justify-between gap-2">
								<span class="text-xs text-muted-foreground">{kpi.label}</span>
								<Badge data-variant="secondary" class="font-mono text-[11px]">{kpi.delta}</Badge>
							</div>
							<span class="font-mono text-2xl font-semibold tracking-tight">{kpi.value}</span>
						</Card.Header>
					</Card.Root>
				{/each}
			</div>

			<AnalyticsChartBlock />
			<CrudTableBlock />
		</div>
	</div>
</div>
