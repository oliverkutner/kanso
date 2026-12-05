<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		children,
		...rest
	}: WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement> = $props();
</script>

<nav bind:this={ref} aria-label="Breadcrumb" data-slot="breadcrumb" {...rest}>
	{@render children?.()}
</nav>
