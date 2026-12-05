<script module lang="ts">
	export const meta = {
		title: 'Nested',
		description: 'Groups inside a group keep their joined edges and get a gap between them.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<ButtonGroup.Root aria-label="Pagination">
	<ButtonGroup.Root>
		<Button data-variant="outline" data-size="icon-sm" aria-label="Previous page">
			<ChevronLeftIcon aria-hidden="true" />
		</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root>
		<Button data-variant="outline" data-size="sm">1</Button>
		<Button data-variant="outline" data-size="sm" aria-current="page">2</Button>
		<Button data-variant="outline" data-size="sm">3</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root>
		<Button data-variant="outline" data-size="icon-sm" aria-label="Next page">
			<ChevronRightIcon aria-hidden="true" />
		</Button>
	</ButtonGroup.Root>
</ButtonGroup.Root>
