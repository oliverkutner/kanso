<script lang="ts">
	import * as Waterfall from '#lib/components/ui/waterfall/index.js';

	const waterfallSpans: Waterfall.WaterfallData = [
		{ value: 'doc', label: 'GET /', start: 0, duration: 72 },
		{ value: 'css', label: 'app.css', start: 40, duration: 38 },
		{ value: 'api', label: 'GET /api/metrics', start: 65, duration: 155 }
	];
</script>

<Waterfall.Root aria-label="Trace spans" items={waterfallSpans} class="max-w-lg">
	<Waterfall.HeaderRow>
		<Waterfall.ColumnHeader>Span</Waterfall.ColumnHeader>
		<Waterfall.ColumnHeader aria-label="Timeline">
			<Waterfall.Axis maxTicks={4} />
		</Waterfall.ColumnHeader>
	</Waterfall.HeaderRow>
	{#each waterfallSpans as span (span.value)}
		<Waterfall.Row value={span.value}>
			<Waterfall.RowHeader>{span.label}</Waterfall.RowHeader>
			<Waterfall.Bar />
		</Waterfall.Row>
	{/each}
</Waterfall.Root>
