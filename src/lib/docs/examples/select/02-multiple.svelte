<script module lang="ts">
	export const meta = {
		title: 'Multiple',
		description:
			'With multiple, the value is an array and the list stays open while you pick. Value takes a snippet to summarise long selections.'
	};
</script>

<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Select from '#lib/components/ui/select/index.js';

	const languages = [
		{ value: 'en', label: 'English' },
		{ value: 'fr', label: 'French' },
		{ value: 'de', label: 'German' },
		{ value: 'ja', label: 'Japanese' }
	];
</script>

<div class="w-full max-w-xs">
	<Field.Root name="languages">
		<Field.Label>Languages</Field.Label>
		<Select.Root
			multiple
			items={languages}
			defaultValue={['en', 'ja']}
			placeholder="Select languages"
		>
			<Select.Trigger>
				<Select.Value>
					{#snippet children(state)}
						{state.placeholder
							? 'Select languages'
							: state.labels.length > 2
								? `${state.labels[0]} and ${state.labels.length - 1} more`
								: state.label}
					{/snippet}
				</Select.Value>
			</Select.Trigger>
			<Select.Content>
				{#each languages as item (item.value)}
					<Select.Item value={item.value}>
						{item.label}
						<Select.ItemIndicator />
					</Select.Item>
				{/each}
			</Select.Content>
		</Select.Root>
	</Field.Root>
</div>
