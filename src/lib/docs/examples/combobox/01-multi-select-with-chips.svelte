<script module lang="ts">
	export const meta = {
		title: 'Multi-Select with Chips',
		description: 'Combine multiple with Combobox.Chips for tag pickers and assignee lists.'
	};
</script>

<script lang="ts">
	import * as Combobox from '#lib/components/ui/combobox/index.js';
	import XIcon from '@lucide/svelte/icons/x';

	let multiFrameworks = $state<string[]>(['sveltekit', 'astro']);

	const tagOptions = [
		{ value: 'sveltekit', label: 'SvelteKit' },
		{ value: 'astro', label: 'Astro' },
		{ value: 'nuxt', label: 'Nuxt' },
		{ value: 'solidstart', label: 'SolidStart' },
		{ value: 'remix', label: 'Remix' }
	];
</script>

<div class="w-full max-w-sm">
	<Combobox.Root
		multiple
		items={tagOptions}
		value={multiFrameworks}
		onValueChange={(v) => (multiFrameworks = v as string[])}
	>
		<Combobox.Label>Target frameworks</Combobox.Label>
		<Combobox.Chips>
			{#each multiFrameworks as val (val)}
				{@const label = tagOptions.find((t) => t.value === val)?.label ?? val}
				<Combobox.Chip value={val}>
					{label}
					<Combobox.ChipRemove aria-label="Remove {label}">
						<XIcon class="h-3 w-3" aria-hidden="true" />
					</Combobox.ChipRemove>
				</Combobox.Chip>
			{/each}
			<Combobox.Input placeholder="Add framework..." />
		</Combobox.Chips>
		<Combobox.Content>
			<Combobox.Empty>No matching framework.</Combobox.Empty>
			<Combobox.List>
				{#each tagOptions as item (item.value)}
					<Combobox.Item value={item.value}>
						{item.label}
						<Combobox.ItemIndicator />
					</Combobox.Item>
				{/each}
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</div>
