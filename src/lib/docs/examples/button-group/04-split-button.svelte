<script module lang="ts">
	export const meta = {
		title: 'Split Button',
		description: 'Primary action paired with secondary deployment targets.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
</script>

<ButtonGroup.Root aria-label="Publish options">
	<Button data-variant="outline">Publish release</Button>
	<DropdownMenu.Root>
		<DropdownMenu.Trigger aria-label="Choose publish target">
			<ChevronDownIcon aria-hidden="true" />
		</DropdownMenu.Trigger>
		<DropdownMenu.Content align="end">
			<DropdownMenu.Item value="prod">Deploy to production</DropdownMenu.Item>
			<DropdownMenu.Item value="preview">Create preview build</DropdownMenu.Item>
			<DropdownMenu.Item value="draft">Save as draft</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</ButtonGroup.Root>
