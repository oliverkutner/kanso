<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<thead bind:this={ref} data-slot="table-header" {...rest}>
	{@render children?.()}
</thead>
