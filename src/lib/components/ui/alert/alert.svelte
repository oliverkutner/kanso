<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import type { VariantOf } from '../contract.js';

	export type AlertVariant = VariantOf<'alert'>;

	interface Props extends Omit<
		WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement>,
		'data-variant'
	> {
		'data-variant'?: AlertVariant;
	}

	let { ref = $bindable(null), children, ...rest }: Props = $props();

	/* Only urgent alerts interrupt a screen reader; the rest are announced politely.
	   A role you pass yourself still wins, since it comes later in the spread. */
	const role = $derived(
		rest['data-variant'] === 'destructive' || rest['data-variant'] === 'warning'
			? 'alert'
			: 'status'
	);
</script>

<div bind:this={ref} {role} data-slot="alert" {...rest}>
	{@render children?.()}
</div>
