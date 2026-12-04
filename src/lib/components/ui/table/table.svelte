<script lang="ts">
	import type { HTMLTableAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLTableAttributes, HTMLTableElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<div data-slot="table-container">
	<table bind:this={ref} data-slot="table" {...rest}>
		{@render children?.()}
	</table>
</div>
