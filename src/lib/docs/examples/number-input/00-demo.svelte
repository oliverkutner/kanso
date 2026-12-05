<script lang="ts">
	import * as NumberInput from '#lib/components/ui/number-input/index.js';
</script>

<NumberInput.Root defaultValue={4} min={1} max={32}>
	<NumberInput.Group>
		<NumberInput.Decrement aria-label="Decrease replicas">−</NumberInput.Decrement>
		<NumberInput.Control aria-label="Replicas" />
		<NumberInput.Increment aria-label="Increase replicas">+</NumberInput.Increment>
	</NumberInput.Group>
</NumberInput.Root>
