<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/* The width the block is designed at; it is scaled down to fit the frame. */
		width: number;
		inset?: number;
		/* Taller content is cropped at this height. */
		maxHeight?: number;
		children: Snippet;
	}

	let { width, inset = 24, maxHeight = Infinity, children }: Props = $props();

	let frame = $state(0);
	/* clientHeight ignores the scale transform, so this is the block's natural height. */
	let content = $state(0);
	const scale = $derived(frame ? Math.min(1, (frame - inset * 2) / width) : 0);
	const height = $derived(
		scale && content ? Math.min(maxHeight, Math.ceil(content * scale + inset * 2)) : 0
	);
</script>

<div
	bind:clientWidth={frame}
	class="relative overflow-hidden"
	style:height={height ? `${height}px` : undefined}
	style:aspect-ratio={height ? undefined : '16 / 10'}
>
	<div
		bind:clientHeight={content}
		inert
		aria-hidden="true"
		class="pointer-events-none absolute origin-top-left select-none"
		style:top="{inset}px"
		style:left="{inset}px"
		style:width="{width}px"
		style:scale
		style:visibility={scale ? 'visible' : 'hidden'}
	>
		{@render children()}
	</div>
</div>
