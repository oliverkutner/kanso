<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	export type CardVariant = 'default' | 'muted' | 'dash';
	export type CardSize = 'sm' | 'md' | 'lg';

	interface Props extends WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement> {
		variant?: CardVariant;
		size?: CardSize;
	}

	let {
		ref = $bindable(null),
		variant = 'default',
		size = 'md',
		children,
		...rest
	}: Props = $props();
</script>

<article
	bind:this={ref}
	data-slot="card"
	data-variant={variant === 'default' ? undefined : variant}
	data-size={size === 'md' ? undefined : size}
	{...rest}
>
	{@render children?.()}
</article>
