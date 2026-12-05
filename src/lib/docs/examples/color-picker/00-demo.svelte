<script lang="ts">
	import * as ColorPicker from '#lib/components/ui/color-picker/index.js';
</script>

<ColorPicker.Root aria-label="Accent color" defaultValue="#2563eb">
	<ColorPicker.Area>
		<ColorPicker.AreaThumb />
	</ColorPicker.Area>
	<ColorPicker.Slider channel="hue">
		<ColorPicker.SliderThumb />
	</ColorPicker.Slider>
	<ColorPicker.Slider channel="alpha">
		<ColorPicker.SliderThumb />
	</ColorPicker.Slider>
	<div class="flex items-center gap-2">
		<ColorPicker.Swatch />
		<ColorPicker.Input aria-label="Hex value" />
	</div>
	<ColorPicker.Swatches aria-label="Preset colors">
		{#each ['#171717', '#525252', '#2563eb', '#0d9488', '#16a34a', '#d97706', '#dc2626', '#7c3aed'] as preset (preset)}
			<ColorPicker.SwatchItem value={preset} />
		{/each}
	</ColorPicker.Swatches>
</ColorPicker.Root>
