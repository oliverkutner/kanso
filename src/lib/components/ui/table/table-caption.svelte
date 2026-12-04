<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLElement>, HTMLTableCaptionElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<caption bind:this={ref} data-slot="table-caption" {...rest}>
	{@render children?.()}
</caption>
