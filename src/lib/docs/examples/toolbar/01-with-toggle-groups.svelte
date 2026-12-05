<script module lang="ts">
	export const meta = {
		title: 'With Toggle Groups',
		description: 'Toggle groups sit in the toolbar and share its arrow-key navigation.'
	};
</script>

<script lang="ts">
	import * as Toggle from '#lib/components/ui/toggle/index.js';
	import * as Toolbar from '#lib/components/ui/toolbar/index.js';
	import AlignCenterIcon from '@lucide/svelte/icons/align-center';
	import AlignLeftIcon from '@lucide/svelte/icons/align-left';
	import AlignRightIcon from '@lucide/svelte/icons/align-right';
	import BoldIcon from '@lucide/svelte/icons/bold';
	import ItalicIcon from '@lucide/svelte/icons/italic';
</script>

<Toolbar.Root aria-label="Formatting">
	<Toggle.Group multiple aria-label="Text style">
		<Toggle.Root value="bold" aria-label="Bold" data-size="sm">
			<BoldIcon aria-hidden="true" />
		</Toggle.Root>
		<Toggle.Root value="italic" aria-label="Italic" data-size="sm">
			<ItalicIcon aria-hidden="true" />
		</Toggle.Root>
	</Toggle.Group>
	<Toolbar.Separator />
	<Toggle.Group defaultValue={['left']} deselectable={false} aria-label="Alignment">
		<Toggle.Root value="left" aria-label="Align left" data-size="sm">
			<AlignLeftIcon aria-hidden="true" />
		</Toggle.Root>
		<Toggle.Root value="center" aria-label="Align center" data-size="sm">
			<AlignCenterIcon aria-hidden="true" />
		</Toggle.Root>
		<Toggle.Root value="right" aria-label="Align right" data-size="sm">
			<AlignRightIcon aria-hidden="true" />
		</Toggle.Root>
	</Toggle.Group>
	<Toolbar.Separator />
	<Toolbar.Button>Share</Toolbar.Button>
</Toolbar.Root>
