<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<h5 bind:this={ref} data-slot="alert-title" {...rest}>
	{@render children?.()}
</h5>
