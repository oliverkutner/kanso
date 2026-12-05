<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<div {...rest} bind:this={ref} data-slot="sidebar-group-content">
	{@render children?.()}
</div>
