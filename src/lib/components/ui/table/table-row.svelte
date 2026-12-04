<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLTableRowElement>, HTMLTableRowElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<tr bind:this={ref} data-slot="table-row" {...rest}>
	{@render children?.()}
</tr>
