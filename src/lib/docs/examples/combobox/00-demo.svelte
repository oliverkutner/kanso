<script lang="ts">
	import * as Combobox from '#lib/components/ui/combobox/index.js';

	const frameworkItems = [
		{ value: 'sveltekit', label: 'SvelteKit' },
		{ value: 'astro', label: 'Astro' },
		{ value: 'nuxt', label: 'Nuxt' },
		{ value: 'solidstart', label: 'SolidStart' }
	];
</script>

<div class="w-full max-w-xs">
	<Combobox.Root items={frameworkItems}>
		<Combobox.Label>Framework</Combobox.Label>
		<div>
			<Combobox.Input placeholder="Search frameworks..." />
			<Combobox.Trigger aria-label="Toggle options" />
		</div>
		<Combobox.Content>
			<Combobox.Empty>No matching framework.</Combobox.Empty>
			<Combobox.List>
				{#each frameworkItems as item (item.value)}
					<Combobox.Item value={item.value}>
						{item.label}
						<Combobox.ItemIndicator />
					</Combobox.Item>
				{/each}
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</div>
