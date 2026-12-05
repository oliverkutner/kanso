<script module lang="ts">
	export const meta = {
		title: 'Popover',
		description: 'A Popover.Trigger with data-variant takes the button recipe and joins the group.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import * as Popover from '#lib/components/ui/popover/index.js';
	import { Textarea } from '#lib/components/ui/textarea/index.js';
	import BotIcon from '@lucide/svelte/icons/bot';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
</script>

<ButtonGroup.Root aria-label="Ask the agent">
	<Button data-variant="outline">
		<BotIcon aria-hidden="true" />
		Ask agent
	</Button>
	<Popover.Root>
		<Popover.Trigger data-variant="outline" data-size="icon" aria-label="Agent instructions">
			<ChevronDownIcon aria-hidden="true" />
		</Popover.Trigger>
		<Popover.Content align="end" class="w-72">
			<Popover.Title>Instructions</Popover.Title>
			<Popover.Description>Added to every request this agent makes.</Popover.Description>
			<Textarea placeholder="Answer in two sentences..." aria-label="Agent instructions" />
		</Popover.Content>
	</Popover.Root>
</ButtonGroup.Root>
