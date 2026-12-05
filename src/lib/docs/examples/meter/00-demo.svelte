<script lang="ts">
	import * as Meter from '#lib/components/ui/meter/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
	<Meter.Root value={42} min={0} max={100}>
		<div class="flex items-center justify-between">
			<Meter.Label>Edge bandwidth</Meter.Label>
			<Meter.Value />
		</div>
		<Meter.Track>
			<Meter.Indicator data-variant="success" />
		</Meter.Track>
	</Meter.Root>
	<Meter.Root value={84} min={0} max={100}>
		<div class="flex items-center justify-between">
			<Meter.Label>Storage quota</Meter.Label>
			<Meter.Value />
		</div>
		<Meter.Track>
			<Meter.Indicator data-variant="warning" />
		</Meter.Track>
	</Meter.Root>
</div>
