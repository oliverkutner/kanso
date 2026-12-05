<script module lang="ts">
	export const meta = {
		title: 'Command Arguments',
		description:
			'A command asks for its arguments in turn. The hint shows what is left at the caret; Tab accepts a suggestion and moves on.'
	};
</script>

<script lang="ts">
	import * as TriggerMenu from '#lib/components/ui/trigger-menu/index.js';

	const commands = [
		{
			value: 'status',
			label: 'status',
			arguments: [
				{ name: 'status', hint: '<status>', required: true, items: ['available', 'busy', 'away'] },
				{
					name: 'until',
					hint: '[until]',
					items: ['30m', '1h', '4h', 'today'],
					allowCustomValue: false
				}
			]
		},
		{
			value: 'search',
			label: 'search',
			arguments: [{ name: 'query', hint: '<query>', required: true }]
		},
		{ value: 'clear', label: 'clear' }
	];
</script>

<div class="w-full max-w-md">
	<TriggerMenu.Root triggers={[{ char: '/', boundary: 'start', type: 'command', items: commands }]}>
		<TriggerMenu.Input aria-label="Message" placeholder="Type /status..." />
		<TriggerMenu.Hint />
	</TriggerMenu.Root>
</div>
