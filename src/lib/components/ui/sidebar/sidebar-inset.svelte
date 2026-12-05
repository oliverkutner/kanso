<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	interface Props extends WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement> {
		/** `main` for the app shell; `div` when the page already has a <main>. */
		as?: 'main' | 'div';
	}

	let { ref = $bindable(null), as = 'main', children, ...rest }: Props = $props();
</script>

<svelte:element this={as} bind:this={ref} data-slot="sidebar-inset" {...rest}>
	{@render children?.()}
</svelte:element>
