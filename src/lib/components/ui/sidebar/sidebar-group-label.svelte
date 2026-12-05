<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<div bind:this={ref} data-slot="sidebar-group-label" {...rest}>
	{@render children?.()}
</div>
