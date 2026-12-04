<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<header bind:this={ref} data-slot="card-header" {...rest}>
	{@render children?.()}
</header>
