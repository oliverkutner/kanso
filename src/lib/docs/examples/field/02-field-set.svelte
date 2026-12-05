<script module lang="ts">
	export const meta = {
		title: 'Field set',
		description:
			'Field.Set and Field.Legend group related fields; disabling the set disables every control in it.'
	};
</script>

<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
</script>

<Field.Set class="flex w-full max-w-sm flex-col gap-4">
	<Field.Legend>Billing address</Field.Legend>
	<Field.Root name="street">
		<Field.Label>Street</Field.Label>
		<Input.Root autocomplete="street-address" />
	</Field.Root>
	<div class="grid grid-cols-2 gap-3">
		<Field.Root name="city">
			<Field.Label>City</Field.Label>
			<Input.Root autocomplete="address-level2" />
		</Field.Root>
		<Field.Root name="zip">
			<Field.Label>ZIP</Field.Label>
			<Input.Root autocomplete="postal-code" />
		</Field.Root>
	</div>
</Field.Set>
