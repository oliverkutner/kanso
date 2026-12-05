<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import { useSidebar } from './context.svelte.js';

	type Props = WithElementRef<HTMLButtonAttributes, HTMLButtonElement>;

	let { ref = $bindable(null), onclick, ...rest }: Props = $props();

	const sidebar = useSidebar();
</script>

<!-- A pointer shortcut along the edge; keyboard users have the Trigger and Cmd/Ctrl+B, so it skips the Tab order. -->
{#if !sidebar.isMobile}
	<button
		{...rest}
		bind:this={ref}
		type="button"
		tabindex={-1}
		aria-label="Toggle sidebar"
		title="Toggle sidebar"
		data-slot="sidebar-rail"
		onclick={(event) => {
			onclick?.(event);
			if (!event.defaultPrevented) sidebar.toggle();
		}}
	></button>
{/if}
