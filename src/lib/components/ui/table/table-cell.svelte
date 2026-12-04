<script lang="ts">
	import type { HTMLTdAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLTdAttributes, HTMLTableCellElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<td bind:this={ref} data-slot="table-cell" {...rest}>
	{@render children?.()}
</td>
