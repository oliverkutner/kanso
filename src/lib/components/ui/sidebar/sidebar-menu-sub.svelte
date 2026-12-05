<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLUListElement>, HTMLUListElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<ul {...rest} bind:this={ref} data-slot="sidebar-menu-sub">
	{@render children?.()}
</ul>
