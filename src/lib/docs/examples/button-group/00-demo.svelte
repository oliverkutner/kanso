<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
	import SearchIcon from '@lucide/svelte/icons/search';
</script>

<div class="flex flex-col items-center gap-3">
	<ButtonGroup.Root aria-label="Message actions">
		<Button data-variant="outline" data-size="icon" aria-label="Back to inbox">
			<ArrowLeftIcon aria-hidden="true" />
		</Button>
		<Button data-variant="outline">Archive</Button>
		<Button data-variant="outline">Report</Button>
		<Button data-variant="outline">Snooze</Button>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger aria-label="More options">
				<EllipsisIcon aria-hidden="true" />
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end">
				<DropdownMenu.Item value="unread">Mark as unread</DropdownMenu.Item>
				<DropdownMenu.Item value="calendar">Add to calendar</DropdownMenu.Item>
				<DropdownMenu.Separator />
				<DropdownMenu.Item value="delete" data-destructive>Trash</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label="Search workspace" class="w-full max-w-xs">
		<Input.Root placeholder="Search invoices..." aria-label="Search invoices" />
		<Button data-variant="outline" data-size="icon" aria-label="Search">
			<SearchIcon aria-hidden="true" />
		</Button>
	</ButtonGroup.Root>
</div>
