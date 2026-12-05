<script module lang="ts">
	export const meta = {
		title: 'Scrubbable Inspector Input',
		description: 'Drag horizontally across NumberInput.ScrubArea like a design-tool inspector.'
	};
</script>

<script lang="ts">
	import * as NumberInput from '#lib/components/ui/number-input/index.js';
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
</script>

<NumberInput.Root defaultValue={24} min={0} max={200} step={4}>
	<NumberInput.ScrubArea>
		<span class="text-sm font-medium">Padding (px)</span>
		<ChevronsUpDownIcon class="h-3.5 w-3.5 rotate-90 text-muted-foreground" aria-hidden="true" />
	</NumberInput.ScrubArea>
	<NumberInput.Group>
		<NumberInput.Decrement aria-label="Decrease padding">−</NumberInput.Decrement>
		<NumberInput.Control aria-label="Padding in pixels" />
		<NumberInput.Increment aria-label="Increase padding">+</NumberInput.Increment>
	</NumberInput.Group>
</NumberInput.Root>
