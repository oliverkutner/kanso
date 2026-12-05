<script module lang="ts">
	export const meta = {
		title: 'Checkbox and radio items',
		description:
			'CheckboxItem toggles on its own and keeps the menu open. RadioItem picks one value inside a RadioGroup. ItemIndicator draws the check or dot.'
	};
</script>

<script lang="ts">
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';

	let statusBar = $state(true);
	let panel = $state('bottom');
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger data-variant="outline">View</DropdownMenu.Trigger>
	<DropdownMenu.Content align="start">
		<DropdownMenu.Group>
			<DropdownMenu.GroupLabel>Appearance</DropdownMenu.GroupLabel>
			<DropdownMenu.CheckboxItem value="status-bar" bind:checked={statusBar}>
				Status bar
				<DropdownMenu.ItemIndicator keepMounted />
			</DropdownMenu.CheckboxItem>
			<DropdownMenu.CheckboxItem value="activity-bar" disabled>
				Activity bar
				<DropdownMenu.ItemIndicator keepMounted />
			</DropdownMenu.CheckboxItem>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.RadioGroup bind:value={panel}>
			<DropdownMenu.GroupLabel>Panel position</DropdownMenu.GroupLabel>
			{#each ['Top', 'Bottom', 'Right'] as option (option)}
				<DropdownMenu.RadioItem value={option.toLowerCase()}>
					{option}
					<DropdownMenu.ItemIndicator />
				</DropdownMenu.RadioItem>
			{/each}
		</DropdownMenu.RadioGroup>
	</DropdownMenu.Content>
</DropdownMenu.Root>
