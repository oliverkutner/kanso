<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	export type AlertVariant = 'default' | 'muted' | 'dash' | 'destructive';

	interface Props extends WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
		variant?: AlertVariant;
	}

	let { ref = $bindable(null), variant = 'default', children, ...rest }: Props = $props();
</script>

<div
	bind:this={ref}
	role="alert"
	data-slot="alert"
	data-variant={variant === 'default' ? undefined : variant}
	{...rest}
>
	{@render children?.()}
</div>
