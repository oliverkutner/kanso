<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

	let { ref = $bindable(null), ...rest }: Props = $props();
</script>

<div bind:this={ref} data-slot="skeleton" aria-hidden="true" {...rest}></div>
