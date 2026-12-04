<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	export type AlertVariant = 'default' | 'destructive';

	interface Props extends Omit<
		WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement>,
		'data-variant'
	> {
		'data-variant'?: AlertVariant;
	}

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<div bind:this={ref} role="alert" data-slot="alert" {...rest}>
	{@render children?.()}
</div>
