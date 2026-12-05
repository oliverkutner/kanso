<script module lang="ts">
	export const meta = {
		title: 'In a Popover',
		description: 'A swatch button opens the picker, for toolbars and settings rows.'
	};
</script>

<script lang="ts">
	import * as ColorPicker from '#lib/components/ui/color-picker/index.js';
	import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<ColorPicker.Root aria-label="Brand color" defaultValue="#0d9488">
	<Popover.Root>
		<Popover.Trigger data-variant="outline" class="gap-2">
			<ColorPicker.Swatch class="size-4" />
			Brand color
		</Popover.Trigger>
		<Popover.Content class="w-64">
			<ColorPicker.Area>
				<ColorPicker.AreaThumb />
			</ColorPicker.Area>
			<ColorPicker.Slider channel="hue">
				<ColorPicker.SliderThumb />
			</ColorPicker.Slider>
			<ColorPicker.Input aria-label="Hex value" />
		</Popover.Content>
	</Popover.Root>
</ColorPicker.Root>
