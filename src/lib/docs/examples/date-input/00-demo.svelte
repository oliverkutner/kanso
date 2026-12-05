<script lang="ts">
	import * as DateInput from '#lib/components/ui/date-input/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
</script>

<Field.Root name="preview-date" class="w-fit">
	<Field.Label>Start date</Field.Label>
	<DateInput.Root defaultValue="2026-11-02" />
</Field.Root>
