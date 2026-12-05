<script lang="ts">
	import type { HTMLLiAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		children,
		...rest
	}: WithElementRef<HTMLLiAttributes, HTMLLIElement> = $props();
</script>

<li
	bind:this={ref}
	role="presentation"
	aria-hidden="true"
	data-slot="breadcrumb-separator"
	{...rest}
>
	{#if children}
		{@render children()}
	{:else}
		/
	{/if}
</li>
