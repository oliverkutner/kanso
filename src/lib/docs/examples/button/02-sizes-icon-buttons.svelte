<script module lang="ts">
	export const meta = {
		title: 'Sizes & Icon Buttons',
		description: 'Compact, default, large, and square icon sizes.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
</script>

<Button data-variant="outline" data-size="sm">Small</Button>
<Button data-variant="outline">Default</Button>
<Button data-variant="outline" data-size="lg">Large</Button>
<Button data-variant="outline" data-size="icon-sm" aria-label="Small icon">
	<ArrowUpIcon aria-hidden="true" />
</Button>
<Button data-variant="outline" data-size="icon" aria-label="Default icon">
	<ArrowUpIcon aria-hidden="true" />
</Button>
<Button data-variant="outline" data-size="icon-lg" aria-label="Large icon">
	<ArrowUpIcon aria-hidden="true" />
</Button>
