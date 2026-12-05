<script module lang="ts">
	export const meta = {
		title: 'Sides and icon buttons',
		description:
			'Every icon-only button needs a tooltip; side sets the preferred edge and flips when there is no room. The trigger takes Button’s data-variant and data-size, so no wrapper is needed.'
	};
</script>

<script lang="ts">
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import BoldIcon from '@lucide/svelte/icons/bold';
	import ItalicIcon from '@lucide/svelte/icons/italic';
	import UnderlineIcon from '@lucide/svelte/icons/underline';

	const tools = [
		{ label: 'Bold', side: 'top', icon: BoldIcon },
		{ label: 'Italic', side: 'bottom', icon: ItalicIcon },
		{ label: 'Underline', side: 'right', icon: UnderlineIcon }
	] as const;
</script>

<div class="flex items-center gap-2">
	{#each tools as tool (tool.label)}
		<Tooltip.Root>
			<Tooltip.Trigger data-variant="outline" data-size="icon" aria-label={tool.label}>
				<tool.icon aria-hidden="true" />
			</Tooltip.Trigger>
			<Tooltip.Content side={tool.side}>{tool.label}</Tooltip.Content>
		</Tooltip.Root>
	{/each}
</div>
