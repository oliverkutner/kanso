<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement>;

	let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<p bind:this={ref} data-slot="alert-description" {...rest}>
	{@render children?.()}
</p>
