<script module lang="ts">
	export const meta = {
		title: 'With Field',
		description: 'Field wires the label, description and error to the checkbox for you.'
	};
</script>

<script lang="ts">
	import * as Checkbox from '#lib/components/ui/checkbox/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
</script>

<Field.Root name="terms" invalid class="max-w-sm">
	<div class="flex items-start gap-2">
		<Checkbox.Root class="mt-0.5">
			<Checkbox.Indicator />
		</Checkbox.Root>
		<div class="flex flex-col gap-1">
			<Field.Label>Accept the terms of service</Field.Label>
			<Field.Description>You can read them before you continue.</Field.Description>
			<Field.Error>You must accept the terms to create an account.</Field.Error>
		</div>
	</div>
</Field.Root>
