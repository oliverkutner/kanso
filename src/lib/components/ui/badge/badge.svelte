<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import type { VariantOf } from '../contract.js';

	export type BadgeVariant = VariantOf<'badge'>;

	interface Props extends Omit<
		WithElementRef<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>,
		'data-variant'
	> {
		'data-variant'?: BadgeVariant;
	}

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<span bind:this={ref} data-slot="badge" {...rest}>
	{@render children?.()}
</span>
