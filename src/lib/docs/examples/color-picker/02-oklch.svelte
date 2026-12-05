<script module lang="ts">
	export const meta = {
		title: 'OKLCH',
		description:
			'Even steps for the eye. The area canvas paints the colors a screen can show and leaves the rest clear.'
	};
</script>

<script lang="ts">
	import * as ColorPicker from '#lib/components/ui/color-picker/index.js';
</script>

<ColorPicker.Root aria-label="Accent color" space="oklch" defaultValue="oklch(0.62 0.19 259)">
	<ColorPicker.Area>
		<ColorPicker.AreaCanvas />
		<ColorPicker.AreaThumb />
	</ColorPicker.Area>
	<ColorPicker.Slider channel="hue">
		<ColorPicker.SliderThumb />
	</ColorPicker.Slider>
	<div class="flex items-center gap-2">
		<ColorPicker.Swatch />
		<ColorPicker.Input aria-label="OKLCH value" />
	</div>
</ColorPicker.Root>
