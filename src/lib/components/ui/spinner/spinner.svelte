<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import type { SizeOf } from '../contract.js';

	export type SpinnerSize = SizeOf<'spinner'>;

	interface Props extends Omit<
		WithElementRef<SVGAttributes<SVGSVGElement>, SVGSVGElement>,
		'data-size'
	> {
		'data-size'?: SpinnerSize;
		label?: string;
	}

	let { ref = $bindable(null), label = 'Loading', ...rest }: Props = $props();
</script>

<svg
	bind:this={ref}
	role="status"
	aria-label={label}
	data-slot="spinner"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	{...rest}
>
	<circle cx="12" cy="12" r="9" stroke-opacity="0.2" />
	<path d="M21 12a9 9 0 0 0-9-9" />
</svg>
