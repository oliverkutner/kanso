<script module lang="ts">
	export const meta = {
		title: 'Sizes',
		description: 'Give every child the same data-size; the group only joins edges.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import PlusIcon from '@lucide/svelte/icons/plus';
</script>

<div class="flex flex-col items-start gap-3">
	{#each ['sm', 'default', 'lg'] as const as size (size)}
		<ButtonGroup.Root aria-label="{size} actions">
			<Button data-variant="outline" data-size={size}>Small</Button>
			<Button data-variant="outline" data-size={size}>Button</Button>
			<Button data-variant="outline" data-size={size}>Group</Button>
			<Button
				data-variant="outline"
				data-size={size === 'default' ? 'icon' : `icon-${size}`}
				aria-label="Add"
			>
				<PlusIcon aria-hidden="true" />
			</Button>
		</ButtonGroup.Root>
	{/each}
</div>
