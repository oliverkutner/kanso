<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import type { VariantOf } from '../contract.js';

	interface Props extends Omit<
		WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement>,
		'data-variant'
	> {
		'data-variant'?: VariantOf<'empty-media'>;
	}

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<div bind:this={ref} data-slot="empty-media" {...rest}>
	{@render children?.()}
</div>
