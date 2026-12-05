<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as TimeInput from '#lib/components/ui/time-input/index.js';
</script>

<Field.Root name="preview-time" class="w-fit">
	<Field.Label>Maintenance window</Field.Label>
	<TimeInput.Root defaultValue="09:30" />
</Field.Root>
