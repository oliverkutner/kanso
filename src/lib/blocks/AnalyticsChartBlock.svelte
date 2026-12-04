<script lang="ts">
	import { BarChart } from 'layerchart';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';

	type RangeKey = '7d' | '30d' | '90d';

	interface DataPoint {
		label: string;
		agent: number;
		manual: number;
	}

	const datasets: Record<RangeKey, DataPoint[]> = {
		'7d': [
			{ label: 'Mon', agent: 142, manual: 38 },
			{ label: 'Tue', agent: 186, manual: 41 },
			{ label: 'Wed', agent: 214, manual: 35 },
			{ label: 'Thu', agent: 198, manual: 44 },
			{ label: 'Fri', agent: 265, manual: 39 },
			{ label: 'Sat', agent: 174, manual: 22 },
			{ label: 'Sun', agent: 228, manual: 27 }
		],
		'30d': [
			{ label: 'W1', agent: 840, manual: 210 },
			{ label: 'W2', agent: 1120, manual: 195 },
			{ label: 'W3', agent: 1390, manual: 180 },
			{ label: 'W4', agent: 1640, manual: 165 }
		],
		'90d': [
			{ label: 'Oct', agent: 3200, manual: 890 },
			{ label: 'Nov', agent: 4650, manual: 740 },
			{ label: 'Dec', agent: 5980, manual: 620 }
		]
	};

	let range = $state<RangeKey>('7d');

	const activeData = $derived(datasets[range]);
	const totalAgent = $derived(activeData.reduce((sum, d) => sum + d.agent, 0));
	const totalManual = $derived(activeData.reduce((sum, d) => sum + d.manual, 0));
	const automationRate = $derived(Math.round((totalAgent / (totalAgent + totalManual)) * 100));
</script>

<Card.Root>
	<Card.Header class="gap-4">
		<div class="flex flex-wrap items-start justify-between gap-4">
			<div class="flex flex-col gap-1">
				<div class="flex items-center gap-2">
					<Card.Title>Agent vs. Manual Actions</Card.Title>
					<Badge data-variant="secondary" class="font-mono">{automationRate}% automated</Badge>
				</div>
				<Card.Description>
					Monochrome LayerChart bound to Kanso --chart-1 and --chart-3 OKLCH tokens.
				</Card.Description>
			</div>

			<Tabs.Root
				value={range}
				onValueChange={(next) => {
					if (next === '7d' || next === '30d' || next === '90d') range = next;
				}}
			>
				<Tabs.List aria-label="Analytics timeframe">
					<Tabs.Tab value="7d">7d</Tabs.Tab>
					<Tabs.Tab value="30d">30d</Tabs.Tab>
					<Tabs.Tab value="90d">90d</Tabs.Tab>
				</Tabs.List>
			</Tabs.Root>
		</div>

		<div class="grid grid-cols-3 gap-3 border-t border-border pt-4">
			<div class="flex flex-col gap-0.5">
				<span class="text-xs text-muted-foreground">Agent runs</span>
				<span class="font-mono text-lg font-semibold tracking-tight">
					{totalAgent.toLocaleString()}
				</span>
			</div>
			<div class="flex flex-col gap-0.5">
				<span class="text-xs text-muted-foreground">Manual runs</span>
				<span class="font-mono text-lg font-semibold tracking-tight text-muted-foreground">
					{totalManual.toLocaleString()}
				</span>
			</div>
			<div class="flex flex-col gap-0.5">
				<span class="text-xs text-muted-foreground">Token savings</span>
				<span class="font-mono text-lg font-semibold tracking-tight">91%</span>
			</div>
		</div>
	</Card.Header>

	<Card.Content>
		<div class="h-64 w-full">
			<BarChart
				data={activeData}
				x="label"
				seriesLayout="group"
				series={[
					{ key: 'agent', label: 'Agent', color: 'var(--chart-1)' },
					{ key: 'manual', label: 'Manual', color: 'var(--chart-4)' }
				]}
				padding={{ left: 44, bottom: 24, top: 8, right: 8 }}
				props={{
					bars: { radius: 0, strokeWidth: 0 },
					grid: { class: 'stroke-border/60' },
					xAxis: { tickLabelProps: { class: 'fill-muted-foreground text-[11px] font-mono' } },
					yAxis: { tickLabelProps: { class: 'fill-muted-foreground text-[11px] font-mono' } }
				}}
			/>
		</div>
	</Card.Content>
</Card.Root>
