<script module lang="ts">
	export const meta = {
		title: 'Min and Max',
		description: 'Business hours only; times outside the range are invalid.'
	};
</script>

<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as TimeInput from '#lib/components/ui/time-input/index.js';
</script>

<Field.Root name="pickup" class="w-fit">
	<Field.Label>Pickup time</Field.Label>
	<TimeInput.Root min="09:00" max="17:00" defaultValue="10:30" />
	<Field.Description>Between 9:00 and 17:00.</Field.Description>
	<Field.Error />
</Field.Root>
