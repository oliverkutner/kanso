<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		...rest
	}: WithElementRef<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> = $props();
</script>

<span
	bind:this={ref}
	role="presentation"
	aria-hidden="true"
	data-slot="breadcrumb-ellipsis"
	{...rest}
>
	&hellip;
	<span class="sr-only">More</span>
</span>
