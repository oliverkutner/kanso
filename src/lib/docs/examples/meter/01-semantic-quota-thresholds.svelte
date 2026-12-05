<script module lang="ts">
	export const meta = {
		title: 'Semantic Quota Thresholds',
		description: 'Style Meter.Indicator with success, warning, or destructive thresholds.'
	};
</script>

<script lang="ts">
	import * as Meter from '#lib/components/ui/meter/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
	<Meter.Root value={28} min={0} max={100}>
		<div class="flex items-center justify-between">
			<Meter.Label>Database storage</Meter.Label>
			<Meter.Value />
		</div>
		<Meter.Track>
			<Meter.Indicator data-variant="success" />
		</Meter.Track>
	</Meter.Root>
	<Meter.Root value={76} min={0} max={100}>
		<div class="flex items-center justify-between">
			<Meter.Label>Bandwidth quota</Meter.Label>
			<Meter.Value />
		</div>
		<Meter.Track>
			<Meter.Indicator data-variant="warning" />
		</Meter.Track>
	</Meter.Root>
	<Meter.Root value={94} min={0} max={100}>
		<div class="flex items-center justify-between">
			<Meter.Label>Monthly seats</Meter.Label>
			<Meter.Value />
		</div>
		<Meter.Track>
			<Meter.Indicator data-variant="destructive" />
		</Meter.Track>
	</Meter.Root>
</div>
