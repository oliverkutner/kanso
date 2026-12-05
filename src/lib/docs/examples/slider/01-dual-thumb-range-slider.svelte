<script module lang="ts">
	export const meta = {
		title: 'Dual-Thumb Range Slider',
		description: 'Pass a two-number array and two Slider.Thumb parts for min/max filters.'
	};
</script>

<script lang="ts">
	import * as Slider from '#lib/components/ui/slider/index.js';

	let priceRange = $state<number[]>([25, 75]);
</script>

<div class="w-full max-w-sm">
	<Slider.Root
		aria-label="Price range"
		value={priceRange}
		onValueChange={(v) => (priceRange = v as number[])}
		min={0}
		max={100}
	>
		<div class="flex items-center justify-between text-sm">
			<span class="font-medium">Price range</span>
			<span class="font-mono text-xs text-muted-foreground">
				${priceRange[0]} – ${priceRange[1]}
			</span>
		</div>
		<Slider.Control>
			<Slider.Track>
				<Slider.Indicator />
				<Slider.Thumb index={0} aria-label="Minimum price" />
				<Slider.Thumb index={1} aria-label="Maximum price" />
			</Slider.Track>
		</Slider.Control>
	</Slider.Root>
</div>
