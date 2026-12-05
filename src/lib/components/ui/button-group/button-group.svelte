<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	interface Props extends WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
		orientation?: 'horizontal' | 'vertical';
	}

	let { ref = $bindable(null), orientation = 'horizontal', children, ...rest }: Props = $props();
</script>

<div bind:this={ref} role="group" data-slot="button-group" data-orientation={orientation} {...rest}>
	{@render children?.()}
</div>
