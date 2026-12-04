<script lang="ts">
	import type { HTMLThAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLThAttributes, HTMLTableCellElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<th bind:this={ref} data-slot="table-head" {...rest}>
	{@render children?.()}
</th>
