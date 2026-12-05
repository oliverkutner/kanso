<script module lang="ts">
	export const meta = {
		title: 'Inbox Action Bar with Dropdown',
		description: 'Join icon buttons, text actions, and a DropdownMenu.Trigger in one bar.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
</script>

<ButtonGroup.Root aria-label="Email triage">
	<Button data-variant="outline" data-size="icon" aria-label="Back to inbox">
		<ArrowLeftIcon aria-hidden="true" />
	</Button>
	<Button data-variant="outline">Archive</Button>
	<Button data-variant="outline">Report</Button>
	<Button data-variant="outline">Snooze</Button>
	<DropdownMenu.Root>
		<DropdownMenu.Trigger aria-label="More message actions">
			<EllipsisIcon aria-hidden="true" />
		</DropdownMenu.Trigger>
		<DropdownMenu.Content align="end">
			<DropdownMenu.Item value="unread">Mark as unread</DropdownMenu.Item>
			<DropdownMenu.Item value="calendar">Add to calendar</DropdownMenu.Item>
			<DropdownMenu.Separator />
			<DropdownMenu.Item value="trash" data-destructive>Delete message</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</ButtonGroup.Root>
