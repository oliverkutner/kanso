<script module lang="ts">
	export const meta = {
		title: 'Input with Action Button',
		description: 'Borders harmonize automatically with the adjacent input outline.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import SearchIcon from '@lucide/svelte/icons/search';
</script>

<ButtonGroup.Root aria-label="Search documentation" class="w-full max-w-sm">
	<Input.Root placeholder="Search orders, customers..." aria-label="Search query" />
	<Button data-variant="outline" data-size="icon" aria-label="Search">
		<SearchIcon aria-hidden="true" />
	</Button>
</ButtonGroup.Root>
