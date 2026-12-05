<script module lang="ts">
	export const meta = {
		title: 'Vertical Orientation',
		description: 'Stack zoom, stepper, or canvas controls vertically with orientation="vertical".'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import MinusIcon from '@lucide/svelte/icons/minus';
	import PlusIcon from '@lucide/svelte/icons/plus';
</script>

<ButtonGroup.Root orientation="vertical" aria-label="Map zoom controls">
	<Button data-variant="outline" data-size="icon" aria-label="Zoom in">
		<PlusIcon aria-hidden="true" />
	</Button>
	<Button data-variant="outline" data-size="icon" aria-label="Zoom out">
		<MinusIcon aria-hidden="true" />
	</Button>
</ButtonGroup.Root>
