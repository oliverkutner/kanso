<script module lang="ts">
	export const meta = {
		title: 'Sizes and states',
		description:
			'data-size on the Trigger matches Input heights. disabled and Field invalid states come from ui-sdk data attributes.'
	};
</script>

<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Select from '#lib/components/ui/select/index.js';

	const plans = [
		{ value: 'hobby', label: 'Hobby' },
		{ value: 'pro', label: 'Pro' }
	];
</script>

<div class="flex w-full max-w-xs flex-col gap-4">
	{#each ['sm', 'default', 'lg'] as const as size (size)}
		<Select.Root items={plans} defaultValue="pro">
			<Select.Trigger data-size={size} aria-label="Plan, {size}">
				<Select.Value />
			</Select.Trigger>
			<Select.Content>
				{#each plans as item (item.value)}
					<Select.Item value={item.value}>{item.label}<Select.ItemIndicator /></Select.Item>
				{/each}
			</Select.Content>
		</Select.Root>
	{/each}
	<Select.Root items={plans} disabled placeholder="Disabled">
		<Select.Trigger aria-label="Disabled plan"><Select.Value /></Select.Trigger>
		<Select.Content />
	</Select.Root>
	<Field.Root name="plan" invalid>
		<Field.Label>Plan</Field.Label>
		<Select.Root items={plans} placeholder="Choose a plan">
			<Select.Trigger><Select.Value /></Select.Trigger>
			<Select.Content>
				{#each plans as item (item.value)}
					<Select.Item value={item.value}>{item.label}<Select.ItemIndicator /></Select.Item>
				{/each}
			</Select.Content>
		</Select.Root>
		<Field.Error>Choose a plan to continue.</Field.Error>
	</Field.Root>
</div>
