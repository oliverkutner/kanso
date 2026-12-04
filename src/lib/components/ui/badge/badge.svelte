<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'soft' | 'dash' | 'destructive';
	export type BadgeSize = 'sm' | 'md' | 'lg';

	interface Props extends WithElementRef<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> {
		variant?: BadgeVariant;
		size?: BadgeSize;
	}

	let {
		ref = $bindable(null),
		variant = 'default',
		size = 'md',
		children,
		...rest
	}: Props = $props();
</script>

<span
	bind:this={ref}
	data-slot="badge"
	data-variant={variant === 'default' ? undefined : variant}
	data-size={size === 'md' ? undefined : size}
	{...rest}
>
	{@render children?.()}
</span>
