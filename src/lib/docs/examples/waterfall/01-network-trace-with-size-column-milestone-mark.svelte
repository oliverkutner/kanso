<script module lang="ts">
	export const meta = {
		title: 'Network Trace with Size Column & Milestone Mark',
		description: 'Add Waterfall.Cell metadata columns and Waterfall.Mark vertical milestones.'
	};
</script>

<script lang="ts">
	import * as Waterfall from '#lib/components/ui/waterfall/index.js';

	const networkTrace: Waterfall.WaterfallData = [
		{ value: 'doc', label: 'GET /', start: 0, duration: 145 },
		{ value: 'css', label: 'app.css', start: 150, duration: 78 },
		{ value: 'js', label: 'entry.js', start: 155, duration: 290 },
		{ value: 'font', label: 'inter.woff2', start: 230, duration: 165 },
		{ value: 'api', label: 'GET /api/user', start: 455, duration: 190 }
	];

	const traceSizes: Record<string, string> = {
		doc: '12 kB',
		css: '7.4 kB',
		js: '48 kB',
		font: '31 kB',
		api: '1.8 kB'
	};
</script>

<Waterfall.Root aria-label="Page load requests" items={networkTrace} class="max-w-lg">
	<Waterfall.HeaderRow class="grid-cols-[9rem_4.5rem_minmax(0,1fr)]">
		<Waterfall.ColumnHeader>Request</Waterfall.ColumnHeader>
		<Waterfall.ColumnHeader>Size</Waterfall.ColumnHeader>
		<Waterfall.ColumnHeader aria-label="Timeline">
			<Waterfall.Axis maxTicks={4} />
			<Waterfall.Mark time={450}>DCL</Waterfall.Mark>
		</Waterfall.ColumnHeader>
	</Waterfall.HeaderRow>
	{#each networkTrace as span (span.value)}
		<Waterfall.Row value={span.value} class="grid-cols-[9rem_4.5rem_minmax(0,1fr)]">
			<Waterfall.RowHeader>{span.label}</Waterfall.RowHeader>
			<Waterfall.Cell>{traceSizes[span.value]}</Waterfall.Cell>
			<Waterfall.Bar />
		</Waterfall.Row>
	{/each}
</Waterfall.Root>
