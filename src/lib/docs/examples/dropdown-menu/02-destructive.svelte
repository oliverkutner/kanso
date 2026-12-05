<script module lang="ts">
	export const meta = {
		title: 'Destructive item',
		description:
			'Put data-variant="destructive" on an item that deletes or revokes something. Keep it last, after a separator.'
	};
</script>

<script lang="ts">
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import PencilIcon from '@lucide/svelte/icons/pencil';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import TrashIcon from '@lucide/svelte/icons/trash-2';
	import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger data-variant="ghost" data-size="icon" aria-label="Project actions">
		<EllipsisIcon aria-hidden="true" />
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end">
		<DropdownMenu.Item value="rename">
			<PencilIcon aria-hidden="true" />
			Rename
		</DropdownMenu.Item>
		<DropdownMenu.Item value="duplicate">
			<CopyIcon aria-hidden="true" />
			Duplicate
		</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.Item value="delete" data-variant="destructive">
			<TrashIcon aria-hidden="true" />
			Delete project
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
