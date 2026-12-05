<script module lang="ts">
	export const meta = {
		title: 'Groups',
		description: 'Group long lists under labels; empty groups hide while you type.'
	};
</script>

<script lang="ts">
	import * as Autocomplete from '#lib/components/ui/autocomplete/index.js';

	const groups = [
		{ label: 'Europe', items: ['Amsterdam', 'Berlin', 'Lisbon', 'Zurich'] },
		{ label: 'Asia', items: ['Kyoto', 'Seoul', 'Singapore', 'Tokyo'] },
		{ label: 'Americas', items: ['Austin', 'Montreal', 'San Francisco'] }
	];
</script>

<div class="w-full max-w-xs">
	<Autocomplete.Root>
		<Autocomplete.Label>Office</Autocomplete.Label>
		<Autocomplete.Input placeholder="Type a city..." />
		<Autocomplete.Content>
			<Autocomplete.Empty>No offices found.</Autocomplete.Empty>
			<Autocomplete.List>
				{#each groups as group, i (group.label)}
					{#if i > 0}<Autocomplete.Separator />{/if}
					<Autocomplete.Group>
						<Autocomplete.GroupLabel>{group.label}</Autocomplete.GroupLabel>
						{#each group.items as city (city)}
							<Autocomplete.Item value={city}>{city}</Autocomplete.Item>
						{/each}
					</Autocomplete.Group>
				{/each}
			</Autocomplete.List>
		</Autocomplete.Content>
	</Autocomplete.Root>
</div>
