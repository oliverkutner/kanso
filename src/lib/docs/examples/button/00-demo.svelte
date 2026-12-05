<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
</script>

<div class="flex items-center gap-2">
	<Button data-variant="outline">Button</Button>
	<Button data-variant="outline" data-size="icon" aria-label="Submit">
		<ArrowUpIcon aria-hidden="true" />
	</Button>
</div>
