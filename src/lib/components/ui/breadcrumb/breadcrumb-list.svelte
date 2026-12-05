<script lang="ts">
	import type { HTMLOlAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		children,
		...rest
	}: WithElementRef<HTMLOlAttributes, HTMLOListElement> = $props();
</script>

<ol bind:this={ref} data-slot="breadcrumb-list" {...rest}>
	{@render children?.()}
</ol>
