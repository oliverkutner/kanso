<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	export type CardSize = 'default' | 'sm';

	interface Props extends Omit<
		WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement>,
		'data-size'
	> {
		'data-size'?: CardSize;
	}

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<article bind:this={ref} data-slot="card" {...rest}>
	{@render children?.()}
</article>
