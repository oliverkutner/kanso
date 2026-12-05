<script lang="ts">
	import * as Slider from '#lib/components/ui/slider/index.js';
</script>

<div class="w-full max-w-sm">
	<Slider.Root defaultValue={65} aria-label="Volume">
		<div class="flex items-center justify-between text-xs">
			<span class="font-medium">Volume</span>
			<Slider.Value />
		</div>
		<Slider.Control>
			<Slider.Track>
				<Slider.Indicator />
				<Slider.Thumb />
			</Slider.Track>
		</Slider.Control>
	</Slider.Root>
</div>
