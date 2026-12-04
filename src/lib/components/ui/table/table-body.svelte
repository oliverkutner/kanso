<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<tbody bind:this={ref} data-slot="table-body" {...rest}>
	{@render children?.()}
</tbody>
