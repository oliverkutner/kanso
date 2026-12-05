<script module lang="ts">
	export const meta = {
		title: 'Inline Confirmation Popover',
		description: 'Lightweight anchored confirmation without a full modal backdrop.'
	};
</script>

<script lang="ts">
	import * as Popover from '#lib/components/ui/popover/index.js';
	import Trash2Icon from '@lucide/svelte/icons/trash-2';
</script>

<Popover.Root>
	<Popover.Trigger data-variant="destructive">
		<Trash2Icon aria-hidden="true" />
		Revoke key
	</Popover.Trigger>
	<Popover.Content>
		<Popover.Title>Revoke API key?</Popover.Title>
		<Popover.Description>
			Any service using this key will immediately stop authenticating.
		</Popover.Description>
		<div class="flex justify-end gap-2">
			<Popover.Close data-variant="outline" data-size="sm">Cancel</Popover.Close>
			<Popover.Close data-variant="destructive" data-size="sm">Revoke</Popover.Close>
		</div>
	</Popover.Content>
</Popover.Root>
