<script module lang="ts">
	export const meta = {
		title: 'Slash Commands',
		description: 'The same menu with a / trigger, for commands in a chat box.'
	};
</script>

<script lang="ts">
	import * as TriggerMenu from '#lib/components/ui/trigger-menu/index.js';

	const commands = [
		{ value: 'summarize', label: '/summarize', hint: 'Summarize this thread' },
		{ value: 'translate', label: '/translate', hint: 'Translate the last message' },
		{ value: 'todo', label: '/todo', hint: 'Turn this into a task' }
	];
</script>

<div class="w-full max-w-md">
	<TriggerMenu.Root triggers={[{ char: '/' }]}>
		<TriggerMenu.Input aria-label="Message" placeholder="Type / for commands..." />
		<TriggerMenu.Content>
			<TriggerMenu.Empty>No commands.</TriggerMenu.Empty>
			<TriggerMenu.List>
				{#each commands as command (command.value)}
					<TriggerMenu.Item value={command.value} label={command.label}>
						<span class="font-mono">{command.label}</span>
						<span class="ms-auto text-xs text-muted-foreground">{command.hint}</span>
					</TriggerMenu.Item>
				{/each}
			</TriggerMenu.List>
		</TriggerMenu.Content>
	</TriggerMenu.Root>
</div>
