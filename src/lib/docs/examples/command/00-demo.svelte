<script lang="ts">
	import * as Command from '#lib/components/ui/command/index.js';
	import SearchIcon from '@lucide/svelte/icons/search';
</script>

<Command.Root class="w-full max-w-md">
	<div>
		<SearchIcon aria-hidden="true" />
		<Command.Input aria-label="Search commands" placeholder="Type a command or search..." />
	</div>
	<Command.Empty>No commands found.</Command.Empty>
	<Command.List>
		<Command.Group>
			<Command.GroupLabel>Workspace</Command.GroupLabel>
			<Command.Item value="new-project">
				New project
				<Command.Shortcut>⌘N</Command.Shortcut>
			</Command.Item>
			<Command.Item value="deploy">
				Deploy production
				<Command.Shortcut>⌘D</Command.Shortcut>
			</Command.Item>
			<Command.Item value="logs">
				View runtime logs
				<Command.Shortcut>⌘L</Command.Shortcut>
			</Command.Item>
		</Command.Group>
	</Command.List>
</Command.Root>
