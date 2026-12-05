<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<span {...rest} bind:this={ref} data-slot="sidebar-menu-badge">
	{@render children?.()}
</span>
