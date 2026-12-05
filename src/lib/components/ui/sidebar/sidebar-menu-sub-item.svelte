<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLLIElement>, HTMLLIElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<li {...rest} bind:this={ref} data-slot="sidebar-menu-sub-item">
	{@render children?.()}
</li>
