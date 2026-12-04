<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="px-page pt-page pb-page mx-auto w-full max-w-[1140px]">
	{@render children()}
</div>
