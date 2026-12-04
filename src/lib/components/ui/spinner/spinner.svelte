<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	interface Props extends SVGAttributes<SVGSVGElement> {
		size?: 'sm' | 'md' | 'lg';
		label?: string;
	}

	let { size = 'md', label = 'Loading', ...rest }: Props = $props();
</script>

<svg
	role="status"
	aria-label={label}
	data-slot="spinner"
	data-size={size === 'md' ? undefined : size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	{...rest}
>
	<circle cx="12" cy="12" r="9" stroke-opacity="0.2" />
	<path d="M21 12a9 9 0 0 0-9-9" />
</svg>
