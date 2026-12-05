<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import { Skeleton } from '../skeleton/index.js';

	interface Props extends WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
		showIcon?: boolean;
	}

	let { ref = $bindable(null), showIcon = false, ...rest }: Props = $props();

	/* Varied widths read as text; fixed per instance so it doesn't jitter on rerender. */
	const width = `${50 + Math.floor(Math.random() * 40)}%`;
</script>

<div {...rest} bind:this={ref} data-slot="sidebar-menu-skeleton">
	{#if showIcon}
		<Skeleton data-sidebar="menu-skeleton-icon" />
	{/if}
	<Skeleton data-sidebar="menu-skeleton-text" style="--skeleton-width: {width}" />
</div>
