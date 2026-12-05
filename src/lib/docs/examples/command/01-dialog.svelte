<script module lang="ts">
	export const meta = {
		title: 'Command palette',
		description:
			'Put Command inside a Dialog for a \u2318K palette. shortcut="mod+k" on the Trigger opens it; close the dialog when a command runs.'
	};
</script>

<script lang="ts">
	import * as Command from '#lib/components/ui/command/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import SearchIcon from '@lucide/svelte/icons/search';
	import CalendarIcon from '@lucide/svelte/icons/calendar';
	import UserIcon from '@lucide/svelte/icons/user';
	import SettingsIcon from '@lucide/svelte/icons/settings';

	const commands = [
		{ value: 'calendar', label: 'Calendar', icon: CalendarIcon },
		{ value: 'profile', label: 'Profile', icon: UserIcon },
		{ value: 'settings', label: 'Settings', icon: SettingsIcon }
	];

	let open = $state(false);
</script>

<Dialog.Root bind:open>
	<Dialog.Trigger data-variant="outline" shortcut="mod+k">
		Search…
		<Dialog.Shortcut />
	</Dialog.Trigger>
	<Dialog.Backdrop />
	<Dialog.Content class="p-0">
		<Dialog.Title class="sr-only">Command palette</Dialog.Title>
		<Command.Root onAction={() => (open = false)}>
			<div>
				<SearchIcon aria-hidden="true" />
				<Command.Input aria-label="Search commands" placeholder="Type a command or search..." />
			</div>
			<Command.Empty>No results found.</Command.Empty>
			<Command.List>
				<Command.Group>
					<Command.GroupLabel>Suggestions</Command.GroupLabel>
					{#each commands as item (item.value)}
						<Command.Item value={item.value}>
							<Command.ItemIcon><item.icon /></Command.ItemIcon>
							{item.label}
						</Command.Item>
					{/each}
				</Command.Group>
			</Command.List>
		</Command.Root>
	</Dialog.Content>
</Dialog.Root>
