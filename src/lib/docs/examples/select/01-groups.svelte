<script module lang="ts">
	export const meta = {
		title: 'Groups',
		description:
			'Group related options and name each group with GroupLabel. Separator adds a break that is not an option.'
	};
</script>

<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Select from '#lib/components/ui/select/index.js';

	const zones = [
		{
			label: 'North America',
			items: [
				{ value: 'est', label: 'Eastern (EST)' },
				{ value: 'pst', label: 'Pacific (PST)' }
			]
		},
		{
			label: 'Europe',
			items: [
				{ value: 'gmt', label: 'Greenwich (GMT)' },
				{ value: 'cet', label: 'Central European (CET)' }
			]
		}
	];
</script>

<div class="w-full max-w-xs">
	<Field.Root name="timezone">
		<Field.Label>Timezone</Field.Label>
		<Select.Root placeholder="Select a timezone">
			<Select.Trigger>
				<Select.Value />
			</Select.Trigger>
			<Select.Content>
				{#each zones as zone, index (zone.label)}
					{#if index > 0}<Select.Separator />{/if}
					<Select.Group>
						<Select.GroupLabel>{zone.label}</Select.GroupLabel>
						{#each zone.items as item (item.value)}
							<Select.Item value={item.value}>
								{item.label}
								<Select.ItemIndicator />
							</Select.Item>
						{/each}
					</Select.Group>
				{/each}
			</Select.Content>
		</Select.Root>
	</Field.Root>
</div>
