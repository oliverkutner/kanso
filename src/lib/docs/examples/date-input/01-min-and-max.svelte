<script module lang="ts">
	export const meta = {
		title: 'Min and Max',
		description: 'Dates outside the range are invalid, and Field shows why.'
	};
</script>

<script lang="ts">
	import * as DateInput from '#lib/components/ui/date-input/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
</script>

<Field.Root name="check-in" class="w-fit">
	<Field.Label>Check-in</Field.Label>
	<DateInput.Root min="2026-06-01" max="2026-08-31" defaultValue="2026-06-15" />
	<Field.Description>Summer season: June 1 to August 31.</Field.Description>
	<Field.Error />
</Field.Root>
