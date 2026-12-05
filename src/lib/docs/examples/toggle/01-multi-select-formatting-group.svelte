<script module lang="ts">
	export const meta = {
		title: 'Multi-Select Formatting Group',
		description:
			'Pass multiple on Toggle.Group for independent bold, italic, and underline toggles.'
	};
</script>

<script lang="ts">
	import * as Toggle from '#lib/components/ui/toggle/index.js';
	import BoldIcon from '@lucide/svelte/icons/bold';
	import ItalicIcon from '@lucide/svelte/icons/italic';
	import UnderlineIcon from '@lucide/svelte/icons/underline';
</script>

<Toggle.Group multiple defaultValue={['bold']} aria-label="Text formatting">
	<Toggle.Root value="bold" data-variant="outline" aria-label="Bold">
		<BoldIcon aria-hidden="true" />
	</Toggle.Root>
	<Toggle.Root value="italic" data-variant="outline" aria-label="Italic">
		<ItalicIcon aria-hidden="true" />
	</Toggle.Root>
	<Toggle.Root value="underline" data-variant="outline" aria-label="Underline">
		<UnderlineIcon aria-hidden="true" />
	</Toggle.Root>
</Toggle.Group>
